from pathlib import Path

reports = [
    Path(r"E:\SentinelGraph\submission\Rishhav_T\Rishhav_T_LA2_Report.md"),
    Path(r"E:\SentinelGraph\submission\member3\Member3_LA2_Report.md"),
    Path(r"E:\SentinelGraph\submission\Rishhav_T\Member3_LA2_Report.md"),
]

for rep_path in reports:
    if not rep_path.exists():
        continue
    text = rep_path.read_text(encoding="utf-8")
    
    # 1. Update Student details at the top
    top_old = """# SentinelGraph: Deep Neural Networks and Advanced Gradient Boosting for Software Supply Chain Risk Prioritization

**Student Name / Specialization:** **Rishhav T — Team 21 (Neural Networks & Advanced Gradient Boosting)**  
**Student Allocated Models:**  
- **Model 7:** Multilayer Perceptron Classifier (MLP / Deep Feedforward Neural Network via PySpark MLlib)  
- **Model 8:** XGBoost Classifier (Extreme Gradient Tree Boosting via `xgboost`)  
- **Model 9:** LightGBM Classifier (Light Gradient Boosting Machine via `lightgbm`)  
**Department:** Department of Computer Science & Engineering, Big Data Analytics Laboratory  
**Execution Runtime:** Apache Spark / PySpark 3.5.9 on Python 3.11.9 / Java 17 LTS  
**Target Environments:** Google Colab (Ubuntu 22.04 LTS) & Local High-Performance Workstation  
**Academic Year:** 2026–2027  

---

## Executive Summary & Individual Attribution

This laboratory submission report represents the independent implementation, empirical benchmarking, and scientific evaluation for **Rishhav T (Team 21)** under the college Big Data Analytics project:"""

    top_new = """# SentinelGraph: Deep Neural Networks and Advanced Gradient Boosting for Software Supply Chain Risk Prioritization

**Student Name:** **THOLETI RISHHAV SAYYI**  
**Roll Number:** **BL.AI.U4AID24070**  
**Team Allocation:** **Team 21**  
**Specialization:** **Neural Networks & Advanced Gradient Boosting**  
**Allocated Machine Learning Models:**  
- **Model 7:** Multilayer Perceptron Classifier (MLP / Deep Feedforward Neural Network via PySpark MLlib)  
- **Model 8:** XGBoost Classifier (Extreme Gradient Tree Boosting via `xgboost`)  
- **Model 9:** LightGBM Classifier (Light Gradient Boosting Machine via `lightgbm`)  
**Department:** Department of Computer Science & Engineering (AI & Data Science), Big Data Analytics Laboratory  
**Execution Runtime:** Apache Spark / PySpark 3.5.9 on Python 3.11.9 / Java 17 LTS  
**Target Environments:** Google Colab (Ubuntu 22.04 LTS) & Local High-Performance Workstation  
**Academic Year:** 2026–2027  

---

# Abstract

Open-source package ecosystems, exemplified by **npm**, power modern software infrastructure through extreme modularity and transitive dependency reuse. However, declaring a small number of direct dependencies routinely imports hundreds of unvetted transitive packages, creating systemic software supply-chain vulnerabilities. Traditional vulnerability management workflows rely on isolated Common Vulnerability Scoring System (CVSS) metrics. This practice exhibits three fundamental flaws: pervasive triage ties across hundreds of packages, topology blindness ignoring package centrality, and the open-world incompleteness dilemma where unflagged packages are assumed safe.

**SentinelGraph** introduces an end-to-end Big Data Analytics framework on **Apache Spark (PySpark 3.5.9)** that couples large-scale directed graph analytics with supervised machine learning. Analyzing a canonical ecosystem of **1,000 packages** and **14,733 dependency declarations**, we construct directional runtime citation networks, compute topological prestige metrics (In-Degree, PageRank, and iterative Downstream BFS blast radius), enforce strict Open Source Vulnerabilities (OSV) Semantic Versioning (SemVer) matching, and benchmark predictive machine-learning classifiers.

Under **Team 21**, student **THOLETI RISHHAV SAYYI (Roll No: BL.AI.U4AID24070)** implements, optimizes, and evaluates **Model 7 (Multilayer Perceptron Classifier)**, **Model 8 (XGBoost Classifier)**, and **Model 9 (LightGBM Classifier)**. To resolve severe class-imbalance collapse (19.6% positive exposure prior), a dual-view evaluation protocol (Default $\\tau=0.50$ vs. Validation-Tuned $\\tau^*$) is implemented, demonstrating that non-linear boosting (XGBoost/LightGBM) and deep neural representations (MLP PR-AUC $=0.3931$) achieve superior operational risk detection, with Model 7 winning the highest ranking discriminative power across the entire project.

---

## 1. Executive Summary & Individual Attribution

This laboratory submission report represents the independent implementation, empirical benchmarking, and scientific evaluation for **THOLETI RISHHAV SAYYI (Roll No: BL.AI.U4AID24070 — Team 21)** under the college Big Data Analytics project:"""

    if top_old in text:
        text = text.replace(top_old, top_new)
        rep_path.write_text(text, encoding="utf-8")
        print(f"Updated top of {rep_path.name}")
    else:
        print(f"top_old not found in {rep_path.name}, checking lines...")
        # fallback replace
        text = text.replace("Rishhav T — Team 21", "THOLETI RISHHAV SAYYI (Roll No: BL.AI.U4AID24070) — Team 21")
        text = text.replace("Rishhav T (Team 21)", "THOLETI RISHHAV SAYYI (Roll No: BL.AI.U4AID24070 — Team 21)")
        rep_path.write_text(text, encoding="utf-8")
        print(f"Fallback updated {rep_path.name}")
