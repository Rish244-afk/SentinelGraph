"""
Reproducible Stratified Seed Package Selector for SentinelGraph.
Selects up to 1,000 seed packages across key functional pillars from the npm Registry:
- Web frameworks & HTTP servers
- Core utilities & collections
- Build pipelines, bundlers & transpilers
- Authentication, cryptography & security
- Database drivers & HTTP clients
- CLI tools & developer utilities
- Testing frameworks & quality tools
- State management & UI component libraries
"""
import os
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[2]
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import json
import time
import urllib.request
from typing import List, Dict, Any, Set
from datetime import datetime, timezone

from src.utils.logger import get_logger

DEFAULT_SEED_MANIFEST_PATH: Path = Path(__file__).resolve().parents[2] / "dataset_bundle" / "manifests" / "seed_packages.json"

logger = get_logger("sentinelgraph.ingestion.seeds")

CATEGORIES = {
    "frameworks_and_servers": [
        "express", "koa", "fastify", "next", "nuxt", "hono", "connect", "hapi",
        "@nestjs/core", "restify", "polka", "meteor", "sails", "feathers", "micro",
        "keywords:framework", "keywords:server", "keywords:http"
    ],
    "utilities_and_collections": [
        "lodash", "underscore", "ramda", "rxjs", "chalk", "debug", "semver", "uuid",
        "ms", "minimist", "glob", "mime", "rimraf", "mkdirp", "dotenv", "yargs",
        "commander", "nanoid", "dayjs", "moment", "date-fns", "validator",
        "keywords:utility", "keywords:helpers"
    ],
    "build_and_compilers": [
        "webpack", "vite", "esbuild", "rollup", "@babel/core", "typescript", "tslib",
        "swc", "postcss", "terser", "babel-loader", "sass", "less", "turbopack",
        "keywords:bundler", "keywords:compiler"
    ],
    "security_and_auth": [
        "jsonwebtoken", "bcrypt", "bcryptjs", "crypto-js", "helmet", "cors",
        "passport", "oauth", "argon2", "jose", "safe-buffer", "validator",
        "@noble/hashes", "dompurify", "sanitize-html", "csurf",
        "keywords:security", "keywords:crypto", "keywords:auth"
    ],
    "database_and_clients": [
        "axios", "got", "node-fetch", "superagent", "urllib", "mongoose", "pg",
        "mysql2", "sqlite3", "redis", "ioredis", "prisma", "@prisma/client",
        "typeorm", "sequelize", "knex", "mongodb", "tedious",
        "keywords:database", "keywords:client"
    ],
    "testing_and_quality": [
        "jest", "mocha", "chai", "vitest", "cypress", "playwright", "supertest",
        "sinon", "eslint", "prettier", "nyc", "istanbul",
        "keywords:testing", "keywords:linter"
    ],
    "cli_and_tooling": [
        "inquirer", "ora", "cli-table3", "boxen", "figlet", "prompts", "enquirer",
        "chokidar", "execa", "cross-spawn", "which",
        "keywords:cli", "keywords:terminal"
    ]
}


class SeedSelector:
    def __init__(
        self,
        target_seed_count: int = 1000,
        manifest_path: str = str(DEFAULT_SEED_MANIFEST_PATH)
    ):
        self.target_seed_count = target_seed_count
        self.manifest_path = Path(manifest_path)
        self.manifest_path.parent.mkdir(parents=True, exist_ok=True)

    def fetch_from_npm_search(self, query: str, size: int = 100) -> List[str]:
        """Queries official npm search API for packages matching query sorted by popularity."""
        url = f"https://registry.npmjs.org/-/v1/search?text={query}&size={size}&popularity=1.0"
        req = urllib.request.Request(
            url,
            headers={"User-Agent": "SentinelGraph/0.1.0 (Stratified Seed Selector)"}
        )
        try:
            with urllib.request.urlopen(req, timeout=15.0) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                objects = data.get("objects", [])
                names = [o["package"]["name"] for o in objects if "package" in o and "name" in o["package"]]
                return names
        except Exception as e:
            logger.warning(f"Failed to query npm search for '{query}': {e}")
            return []

    def select_seeds(self) -> List[str]:
        """Executes reproducible stratified selection up to target_seed_count."""
        logger.info(f"Generating stratified seed list (target={self.target_seed_count})...")
        selected_seeds: Set[str] = set()
        pillar_distribution: Dict[str, int] = {}
        pillar_packages: Dict[str, List[str]] = {}

        for category, items in CATEGORIES.items():
            pillar_distribution[category] = 0
            pillar_packages[category] = []
            logger.info(f"Processing pillar '{category}'...")

            for item in items:
                if len(selected_seeds) >= self.target_seed_count:
                    break

                if item.startswith("keywords:"):
                    # Query search API
                    kw_pkgs = self.fetch_from_npm_search(item, size=80)
                    for pkg in kw_pkgs:
                        pkg_clean = pkg.strip()
                        if pkg_clean and pkg_clean not in selected_seeds:
                            selected_seeds.add(pkg_clean)
                            pillar_distribution[category] += 1
                            pillar_packages[category].append(pkg_clean)
                            if len(selected_seeds) >= self.target_seed_count:
                                break
                    time.sleep(0.05)  # polite pacing
                else:
                    pkg_clean = item.strip()
                    if pkg_clean and pkg_clean not in selected_seeds:
                        selected_seeds.add(pkg_clean)
                        pillar_distribution[category] += 1
                        pillar_packages[category].append(pkg_clean)

        seed_list = sorted(list(selected_seeds))
        logger.info(
            f"Selected {len(seed_list)} unique seeds across {len(CATEGORIES)} pillars: {pillar_distribution}"
        )

        manifest_data = {
            "dataset": "npm_seed_packages",
            "selection_strategy": "stratified_functional_pillars",
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "target_count": self.target_seed_count,
            "actual_count": len(seed_list),
            "pillar_distribution": pillar_distribution,
            "pillar_breakdown": pillar_packages,
            "seed_packages": seed_list
        }

        with open(self.manifest_path, "w", encoding="utf-8") as f:
            json.dump(manifest_data, f, indent=2)

        logger.info(f"Saved seed package manifest to {self.manifest_path}")
        return seed_list


if __name__ == "__main__":
    selector = SeedSelector(target_seed_count=1000)
    seeds = selector.select_seeds()
    print(f"Generated {len(seeds)} seed packages.")
