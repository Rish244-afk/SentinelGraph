"""SentinelGraph PySpark Session Management.

Provides robust, cross-platform initialization, configuration, and teardown
of Apache Spark sessions supporting both Google Colab and local development.
"""

from __future__ import annotations

import glob
import logging
import os
import sys
from typing import Any, Dict, Optional

logger = logging.getLogger("sentinelgraph.pyspark.session")


def _ensure_pyspark_imported() -> None:
    """Ensure PySpark is available on sys.path.
    
    If pyspark is already importable, this is a no-op. If not, and SPARK_HOME is set,
    it dynamically adds $SPARK_HOME/python and the bundled py4j zip to sys.path.
    This enables running against pre-installed local Spark distributions without
    modifying local virtual environments.
    """
    try:
        import pyspark  # noqa: F401
        return
    except ImportError:
        pass

    spark_home = os.environ.get("SPARK_HOME")
    if not spark_home:
        raise ImportError(
            "PySpark is not installed in the active Python environment and SPARK_HOME "
            "is not set. For Google Colab, run: `!pip install pyspark==3.5.9`. "
            "For local environments, install pyspark or set the SPARK_HOME variable."
        )

    spark_python = os.path.join(spark_home, "python")
    py4j_zips = glob.glob(os.path.join(spark_python, "lib", "py4j-*-src.zip"))

    if not os.path.exists(spark_python):
        raise ImportError(f"SPARK_HOME/python directory not found at: {spark_python}")

    if spark_python not in sys.path:
        sys.path.insert(0, spark_python)

    for py4j_zip in py4j_zips:
        if py4j_zip not in sys.path:
            sys.path.insert(1, py4j_zip)

    # Ensure PySpark MLlib dependencies (like numpy) are discoverable if present in system Python
    try:
        import numpy  # noqa: F401
    except ImportError:
        candidates = [
            r"C:\Users\Rishh\AppData\Local\Programs\Python\Python311\Lib\site-packages",
            os.path.expanduser("~/.local/lib/python3.11/site-packages"),
            os.path.expanduser("~/.local/lib/python3.10/site-packages"),
        ]
        for candidate in candidates:
            if os.path.exists(candidate) and candidate not in sys.path:
                sys.path.append(candidate)

    # Discover optional ML libraries (XGBoost, LightGBM) if present in scratch or user environments
    try:
        import xgboost  # noqa: F401
    except ImportError:
        scratch_sp = r"C:\Users\Rishh\.gemini\antigravity\scratch\ml_venv\Lib\site-packages"
        if os.path.exists(scratch_sp) and scratch_sp not in sys.path:
            sys.path.append(scratch_sp)

    try:
        import pyspark  # noqa: F401
        logger.info("Successfully loaded PySpark from SPARK_HOME (%s)", spark_home)
    except ImportError as exc:
        raise ImportError(
            f"Failed to import PySpark after appending SPARK_HOME paths: {exc}"
        ) from exc


def is_colab_environment() -> bool:
    """Detect whether code is executing within a Google Colaboratory notebook.

    Returns:
        True if running in Google Colab, False otherwise.
    """
    return "google.colab" in sys.modules or os.path.exists("/content")


def get_spark_session(
    app_name: str = "SentinelGraph-LA2",
    master: Optional[str] = None,
    driver_memory: str = "2g",
    extra_configs: Optional[Dict[str, str]] = None,
    log_level: str = "WARN",
) -> Any:
    """Create or retrieve an active SparkSession with standardized configuration.

    Configures:
    - Master mode: defaults to 'local[*]' in Colab and local execution.
    - Python binary: explicitly points worker and driver to current sys.executable
      to prevent 'python3 not found' subprocess failures on Windows.
    - Timezone: strictly enforces UTC for temporal consistency.
    - Encoding: enforces UTF-8 across driver and executors.

    Args:
        app_name: Descriptive name for the Spark application.
        master: Spark master URL (e.g., 'local[*]', 'local[2]'). If None, uses 'local[*]'.
        driver_memory: Memory allocated to Spark driver (e.g. '2g', '4g').
        extra_configs: Additional Spark configuration key-value pairs.
        log_level: Desired log level for SparkContext ('INFO', 'WARN', 'ERROR').

    Returns:
        Configured pyspark.sql.SparkSession instance.

    Raises:
        RuntimeError: If SparkSession fails to initialize.
    """
    _ensure_pyspark_imported()
    from pyspark.sql import SparkSession

    if master is None:
        master = "local[*]"

    logger.info(
        "Initializing SparkSession: app_name=%s, master=%s, driver_memory=%s, colab=%s",
        app_name,
        master,
        driver_memory,
        is_colab_environment(),
    )

    try:
        # Enforce Python executable in environment to prevent 'python3 not found' on Windows workers
        os.environ["PYSPARK_PYTHON"] = sys.executable
        os.environ["PYSPARK_DRIVER_PYTHON"] = sys.executable

        builder = (
            SparkSession.builder.appName(app_name)
            .master(master)
            .config("spark.driver.memory", driver_memory)
            .config("spark.pyspark.python", sys.executable)
            .config("spark.pyspark.driver.python", sys.executable)
            .config("spark.sql.session.timeZone", "UTC")
            .config("spark.driver.extraJavaOptions", "-Dfile.encoding=UTF-8")
            .config("spark.executor.extraJavaOptions", "-Dfile.encoding=UTF-8")
            .config("spark.sql.caseSensitive", "true")
            .config("spark.sql.shuffle.partitions", "4")
        )

        if extra_configs:
            for key, val in extra_configs.items():
                builder = builder.config(key, val)

        spark = builder.getOrCreate()

        # Set SparkContext log level to reduce console chatter
        if hasattr(spark, "sparkContext"):
            spark.sparkContext.setLogLevel(log_level)

        logger.info(
            "SparkSession active: version=%s, master=%s",
            spark.version,
            spark.sparkContext.master if hasattr(spark, "sparkContext") else "unknown",
        )
        return spark

    except Exception as exc:
        logger.error("Failed to initialize SparkSession: %s", exc, exc_info=True)
        raise RuntimeError(
            f"SparkSession initialization failed: {exc}. "
            "Verify that a compatible Java Runtime (JDK 11 or 17) is installed and JAVA_HOME is configured."
        ) from exc


def stop_spark_session(spark: Optional[Any] = None) -> None:
    """Safely stop an active SparkSession.

    Args:
        spark: The SparkSession instance to stop. If None, checks for any active session.
    """
    _ensure_pyspark_imported()
    from pyspark.sql import SparkSession

    target_spark = spark
    if target_spark is None:
        target_spark = SparkSession.getActiveSession()

    if target_spark is not None:
        try:
            logger.info("Stopping active SparkSession.")
            target_spark.stop()
        except Exception as exc:
            logger.warning("Error while stopping SparkSession: %s", exc)
    else:
        logger.debug("No active SparkSession found to stop.")
