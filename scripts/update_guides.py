from pathlib import Path

guide_paths = [
    Path(r"E:\SentinelGraph\submission\Rishhav_T\RISHHAV_T_PRESENTATION_AND_VIVA_GUIDE.md"),
    Path(r"E:\SentinelGraph\submission\member3\MEMBER3_PRESENTATION_AND_VIVA_GUIDE.md"),
]

for p in guide_paths:
    text = p.read_text(encoding="utf-8")
    
    # Update headers and student metadata
    text = text.replace(
        "**Author / Presenter:** Rishhav T — Team 21 (Neural Networks & Advanced Gradient Boosting Specialist)",
        "**Student Name:** **THOLETI RISHHAV SAYYI**  \n**Roll Number:** **BL.AI.U4AID24070**  \n**Team Allocation:** **Team 21** (Neural Networks & Advanced Gradient Boosting Specialist)"
    )
    text = text.replace(
        "### Slide 1: Title & Rishhav T (Team 21) Attribution\n- **Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Supply Chain Risk Detection\n- **Course:** Big Data Analytics (BDA LA2)\n- **Role:** Team 21 — Neural Networks & Advanced Boosting Classifiers",
        "### Slide 1: Title & Student Attribution\n- **Title:** SentinelGraph: Large-Scale Dependency Graph Analytics for Supply Chain Risk Detection\n- **Student Name:** THOLETI RISHHAV SAYYI (Roll No: BL.AI.U4AID24070)\n- **Team:** Team 21\n- **Course:** Big Data Analytics (BDA LA2)\n- **Specialization:** Neural Networks & Advanced Boosting Classifiers"
    )
    
    # Update notebook cell count and report page count in pitch
    text = text.replace("35-cell PySpark Jupyter notebook", "31-cell PySpark Jupyter notebook")
    text = text.replace("10-page academic report", "13-page academic report")
    
    # Remove any 15 Marks
    text = text.replace("(15 Marks)", "").replace("15 Marks", "").replace("for 15 marks", "")
    
    p.write_text(text, encoding="utf-8")
    print(f"Updated {p}")
