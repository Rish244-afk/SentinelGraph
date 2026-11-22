import sys
sys.path.insert(0, ".")
from src.pyspark_pipeline.session import get_spark_session, stop_spark_session
from pyspark.sql import functions as F
from pyspark.sql.window import Window

spark = get_spark_session("Test-Split2", master="local[2]", extra_configs={"spark.sql.shuffle.partitions": "4"})

pkgs = [(f"pkg_{i}", 1 if i < 196 else 0) for i in range(1000)]
df = spark.createDataFrame(pkgs, ["package_name", "label"]).cache()

# Window partitioned by label
win = Window.partitionBy("label").orderBy(F.rand(seed=42), F.col("package_name").asc())
ranked = df.withColumn("rn", F.row_number().over(win)).cache()

tr = ranked.filter("((label == 1 AND rn <= 137) OR (label == 0 AND rn <= 563))").drop("rn").cache()
va = ranked.filter("((label == 1 AND rn > 137 AND rn <= 166) OR (label == 0 AND rn > 563 AND rn <= 684))").drop("rn").cache()
te = ranked.filter("((label == 1 AND rn > 166) OR (label == 0 AND rn > 684))").drop("rn").cache()

print(f"Train: {tr.count()} (positives: {tr.filter('label == 1').count()})")
print(f"Val:   {va.count()} (positives: {va.filter('label == 1').count()})")
print(f"Test:  {te.count()} (positives: {te.filter('label == 1').count()})")

stop_spark_session(spark)
