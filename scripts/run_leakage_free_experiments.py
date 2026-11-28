"""Execute leakage-free exposure experiments and output clean summary."""
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT))

from src.ml.exposure_experiments import run_leakage_free_exposure_experiments

out_dir = REPO_ROOT / "artifacts" / "ml_models" / "leakage_free"
records, artifacts = run_leakage_free_exposure_experiments(artifacts_dir=out_dir)

print(f"Total evaluation records generated: {len(records)}")
exp_keys = list(artifacts["experiments"].keys())
print(f"Experiments evaluated: {exp_keys}")

print("\n--- LEAKAGE-FREE EXPOSURE MODEL RESULTS ---")
print(f"{'Exp':<10} {'Feats':<6} {'Best Model':<28} {'Val F1':<8} {'Val PR':<8} {'Test F1':<8} {'Test P':<8} {'Test R':<8} {'Test PR':<8}")
print("-" * 96)
for exp_id in exp_keys:
    exp_data = artifacts["experiments"][exp_id]
    bm = exp_data["best_model_name"]
    val = exp_data["validation_metrics"]
    test = exp_data["untouched_test_metrics"]
    fc = exp_data["feature_count"]
    print(
        f"{exp_id:<10} {fc:<6} {bm:<28} "
        f"{val['f1_score']:<8.4f} {val['pr_auc']:<8.4f} "
        f"{test['f1_score']:<8.4f} {test['precision']:<8.4f} "
        f"{test['recall']:<8.4f} {test['pr_auc']:<8.4f}"
    )
print("-" * 96)
