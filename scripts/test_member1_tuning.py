import sys
sys.path.insert(0, ".")

from src.pyspark_pipeline.session import get_spark_session, stop_spark_session
from src.pyspark_pipeline.ingestion import load_all_datasets
from src.pyspark_pipeline.ml_pipeline import (
    construct_systemic_exposure_target,
    extract_features,
    validate_feature_contract,
    PERMITTED_FEATURES,
)
from pyspark.ml.feature import VectorAssembler, MaxAbsScaler
from pyspark.ml.classification import LogisticRegression, DecisionTreeClassifier, NaiveBayes
from pyspark.ml.evaluation import BinaryClassificationEvaluator
from pyspark.sql import functions as F
from pyspark.sql.window import Window

spark = get_spark_session("Test-Tuning", master="local[2]", extra_configs={"spark.sql.shuffle.partitions": "4"})

bundle = load_all_datasets(spark, "dataset_bundle/processed", load_optional=True)
labeled_df, meta = construct_systemic_exposure_target(bundle.packages, bundle.graph_metrics, threshold_value=8)
features_df = extract_features(labeled_df).withColumn("label", F.col("high_systemic_exposure").cast("double"))

# Exact stratified split
win = Window.partitionBy("label").orderBy(F.rand(seed=42), F.col("package_name").asc())
ranked = features_df.withColumn("rn", F.row_number().over(win)).cache()

train_raw = ranked.filter("((label == 1 AND rn <= 137) OR (label == 0 AND rn <= 563))").drop("rn").cache()
val_raw = ranked.filter("((label == 1 AND rn > 137 AND rn <= 166) OR (label == 0 AND rn > 563 AND rn <= 684))").drop("rn").cache()
test_raw = ranked.filter("((label == 1 AND rn > 166) OR (label == 0 AND rn > 684))").drop("rn").cache()

print(f"Exact Split -> Train: {train_raw.count()}, Val: {val_raw.count()}, Test: {test_raw.count()}")

# Fit preprocessor on train only
assembler = VectorAssembler(inputCols=PERMITTED_FEATURES, outputCol="raw_features")
train_asm = assembler.transform(train_raw)
scaler = MaxAbsScaler(inputCol="raw_features", outputCol="features").fit(train_asm)

train_df = scaler.transform(train_asm).cache()
val_df = scaler.transform(assembler.transform(val_raw)).cache()
test_df = scaler.transform(assembler.transform(test_raw)).cache()

# 1. Logistic Regression
lr = LogisticRegression(regParam=0.05, maxIter=100, threshold=0.5).fit(train_df)
# 2. Decision Tree
dt = DecisionTreeClassifier(maxDepth=5, minInstancesPerNode=10, seed=42).fit(train_df)
# 3. Gaussian Naive Bayes
gnb = NaiveBayes(modelType="gaussian").fit(train_df)

models = [("Logistic Regression", lr), ("Decision Tree", dt), ("Gaussian Naive Bayes", gnb)]

def select_threshold_f1(val_preds):
    rows = val_preds.select("label", "probability").collect()
    best_f1 = -1.0
    best_thresh = 0.5
    for t_step in range(5, 95, 2):
        thresh = t_step / 100.0
        tp, fp, fn = 0, 0, 0
        for r in rows:
            prob_1 = float(r.probability[1])
            pred = 1.0 if prob_1 >= thresh else 0.0
            actual = float(r.label)
            if pred == 1.0 and actual == 1.0:
                tp += 1
            elif pred == 1.0 and actual == 0.0:
                fp += 1
            elif pred == 0.0 and actual == 1.0:
                fn += 1
        prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
        rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
        f1 = (2 * prec * rec) / (prec + rec) if (prec + rec) > 0 else 0.0
        if f1 > best_f1:
            best_f1 = f1
            best_thresh = thresh
    return best_thresh, best_f1

def eval_at_threshold(test_preds, thresh, name):
    rows = test_preds.select("label", "probability").collect()
    tp, fp, tn, fn = 0, 0, 0, 0
    for r in rows:
        prob_1 = float(r.probability[1])
        pred = 1.0 if prob_1 >= thresh else 0.0
        actual = float(r.label)
        if pred == 1.0 and actual == 1.0:
            tp += 1
        elif pred == 1.0 and actual == 0.0:
            fp += 1
        elif pred == 0.0 and actual == 0.0:
            tn += 1
        else:
            fn += 1
    total = tp + fp + tn + fn
    acc = (tp + tn) / total if total > 0 else 0.0
    prec = tp / (tp + fp) if (tp + fp) > 0 else 0.0
    rec = tp / (tp + fn) if (tp + fn) > 0 else 0.0
    f1 = (2 * prec * rec) / (prec + rec) if (prec + rec) > 0 else 0.0
    eval_pr = BinaryClassificationEvaluator(labelCol="label", rawPredictionCol="rawPrediction", metricName="areaUnderPR")
    eval_roc = BinaryClassificationEvaluator(labelCol="label", rawPredictionCol="rawPrediction", metricName="areaUnderROC")
    pr_auc = eval_pr.evaluate(test_preds)
    roc_auc = eval_roc.evaluate(test_preds)
    print(f"[{name}] Thresh: {thresh:.2f} | Acc: {acc:.4f} | Prec: {prec:.4f} | Rec: {rec:.4f} | F1: {f1:.4f} | PR-AUC: {pr_auc:.4f} | ROC-AUC: {roc_auc:.4f} | TP:{tp} FP:{fp} TN:{tn} FN:{fn}")

print("\n--- RESULTS UNDER DEFAULT THRESHOLD 0.50 ---")
for name, m in models:
    val_p = m.transform(val_df)
    test_p = m.transform(test_df)
    eval_at_threshold(test_p, 0.50, f"{name} (Default 0.50)")

print("\n--- RESULTS UNDER VALIDATION-SELECTED THRESHOLD (MAX F1) ---")
for name, m in models:
    val_p = m.transform(val_df)
    best_t, val_f1 = select_threshold_f1(val_p)
    print(f"Selected threshold for {name} on Validation: {best_t:.2f} (Val F1: {val_f1:.4f})")
    test_p = m.transform(test_df)
    eval_at_threshold(test_p, best_t, f"{name} (Tuned {best_t:.2f})")

stop_spark_session(spark)
