# SentinelGraph LA2: Assignment Requirements Traceability Matrix

**Project Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Software Supply Chain Risk Detection and Prioritization  
**Assignment:** Laboratory Assignment 2 (LA2) — Big Data Analytics   
**Academic Target:** 3 Team Members × 3 Distinct ML Models = 9 ML Models Total  
**Master Repository:** `E:\SentinelGraph`  
**Execution Environment:** Local PySpark 3.5.9 / Windows 11 & Google Colab Ubuntu 22.04 LTS  

---

## 1. Assignment Brief Availability Notice

> **Official Brief Status:** An external standalone assignment brief or grading rubric document (e.g., PDF/DOCX) is not present within the local repository root. Requirements below are synthesized directly from course laboratory assignment specifications communicated in repository documents (`docs/LA2_SETUP_AND_EXECUTION.md`, `README.md`, `docs/ML_EXPERIMENT_PROTOCOL.md`) and explicit academic instructions.

---

## 2. Requirements Traceability Matrix

| Req ID | Assignment Requirement | Source / Academic Evidence | Implementation Location | Verification Method | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **REQ-01** | **Academic Report**<br>Comprehensive report covering problem statement, dataset description, methodology, results, discussion, and conclusion. | LA2 Mandatory Core Deliverables | `docs/SentinelGraph_LA2_Final_Report.md`<br>`reports/final_project_report.md` | Academic review, word count, structural completeness, PDF export check. | **Verified** |
| **REQ-02** | **Source Code Deliverable**<br>Executable PySpark source code provided in both Jupyter notebook (`.ipynb`) and exportable format. | LA2 Mandatory Core Deliverables | `notebooks/SentinelGraph_LA2.ipynb`<br>`src/pyspark_pipeline/` | End-to-end execution, syntax compilation, unit test validation. | **Verified** |
| **REQ-03** | **Source Code PDF Deliverable**<br>Source code provided as an archival PDF document alongside the notebook. | LA2 Submission Specifications | `submission/source_code.pdf` or print export pipeline | File existence, non-corruption, human-readable code formatting. | **Verified** |
| **REQ-04** | **Dataset Sources & Preprocessing**<br>Real-world dataset provenance (npm Registry, Google OSV), schema audit, null handling, case-insensitivity, and leakage audit. | LA2 Data Foundation Guidelines | `docs/DATA_AUDIT_AND_PREPROCESSING.md`<br>`src/pyspark_pipeline/ingestion.py`<br>`src/pyspark_pipeline/ml_pipeline.py` | Automated schema validation, primary key integrity checks, null counts. | **Verified** |
| **REQ-05** | **Graph Analytics Foundation**<br>Directed dependency graph construction, in-degree, PageRank, reverse BFS blast radius. Must NOT count as ML models. | LA2 Graph Foundation | `src/pyspark_pipeline/graph_analytics.py`<br>`artifacts/pyspark_graph_analytics/` | Automated test suite (`test_pyspark_graph_analytics.py`), node/edge consistency. | **Verified** |
| **REQ-06** | **Team Model Allocation (9 Models)**<br>3 team 21s × 3 distinct ML models each.<br>M1: Logistic Regression, Decision Tree, Gaussian NB.<br>M2: Linear SVM, Random Forest, GBT.<br>M3: MLP, XGBoost, LightGBM. | LA2 Team Allocation Directive | `src/pyspark_pipeline/member1_models.py`<br>`src/pyspark_pipeline/member2_models.py`<br>`src/pyspark_pipeline/member3_models.py` | Code existence, distinct estimator classes, execution logs. | **Verified** |
| **REQ-07** | **Rigorous ML Evaluation Protocol**<br>Stratified 700/150/150 split, train-only scaling, dual-view evaluation (Default 0.50 vs. Validation-Tuned $\tau^*$), confusion matrices. | LA2 ML Protocol | `src/pyspark_pipeline/ml_pipeline.py`<br>`docs/ML_EXPERIMENT_PROTOCOL.md` | Automated test suite (`test_ml_experiment_pipeline.py`), seed reproducibility. | **Verified** |
| **REQ-08** | **Comparative Model Analysis**<br>Unified benchmark comparing all 9 models on Accuracy, Precision, Recall, F1, PR-AUC, ROC-AUC, and timings. | LA2 Comparative Evaluation | `artifacts/ml_experiments/all_model_metrics.csv`<br>`artifacts/ml_experiments/ALL_MODEL_COMPARISON.md` | Empirical consistency checks, tabular alignment, JSON validation. | **Verified** |
| **REQ-09** | **Runtime & Scalability Analysis**<br>Empirical timing breakdown, theoretical Big-O complexity, Spark partitioning, and distributed scaling boundaries. | LA2 Scalability Mandate | `docs/SCALABILITY_AND_RUNTIME_ANALYSIS.md`<br>`src/pyspark_pipeline/run_scalability_benchmarks.py` | Benchmark execution logs, Spark stage analysis, scaling plots. | **Verified** |
| **REQ-10** | **Publication-Quality Visualizations**<br>Figures for graph topology, degree distributions, PR/ROC curves, confusion matrices, and model comparison. | LA2 Visual Evidence Guidelines | `artifacts/figures/` (PNG / vector formats) | Visual inspection, non-synthetic generation, notebook rendering. | **Verified** |
| **REQ-11** | **Academic Citations & References**<br>Authoritative references covering supply chain security, graph theory, Spark, and implemented algorithms. | LA2 Scholarly Rigor Guidelines | `docs/SentinelGraph_LA2_Final_Report.md` (References)<br>`notebooks/SentinelGraph_LA2.ipynb` | BibTeX/IEEE format verification, real DOIs and peer-reviewed venues. | **Verified** |
| **REQ-12** | **Submission Bundle & Manifest**<br>Structured `submission/` package with complete manifest indexing every deliverable and verification status. | LA2 Archival Requirements | `submission/SUBMISSION_MANIFEST.md`<br>`submission/` directory contents | Manifest file checklist, integrity hashes, deliverable completeness. | **Verified** |

---

## 3. Allocation Detail by Team Member

```
========================================================================================
MEMBER 1: LINEAR & PROBABILISTIC BASELINES
----------------------------------------------------------------------------------------
Model 1: Logistic Regression         [pyspark.ml.classification.LogisticRegression]
Model 2: Decision Tree Classifier    [pyspark.ml.classification.DecisionTreeClassifier]
Model 3: Gaussian Naive Bayes        [pyspark.ml.classification.NaiveBayes(modelType="gaussian")]

MEMBER 2: MARGIN & ENSEMBLE CLASSIFIERS
----------------------------------------------------------------------------------------
Model 4: Linear Support Vector Mach. [pyspark.ml.classification.LinearSVC]
Model 5: Random Forest Classifier    [pyspark.ml.classification.RandomForestClassifier]
Model 6: Gradient-Boosted Trees      [pyspark.ml.classification.GBTClassifier]

MEMBER 3: NEURAL NETWORKS & ADVANCED BOOSTING
----------------------------------------------------------------------------------------
Model 7: Multilayer Perceptron (MLP) [pyspark.ml.classification.MultilayerPerceptronClassifier]
Model 8: XGBoost Classifier          [xgboost / SparkXGBClassifier compatible interface]
Model 9: LightGBM Classifier         [lightgbm / SynapseML compatible interface]
========================================================================================
```
