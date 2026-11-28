"""Tests for SentinelGraph local/HDFS storage abstraction and Spark integration."""

from __future__ import annotations

import os
import socket
import tempfile
import unittest
from pathlib import Path
from unittest.mock import MagicMock, patch

from src.storage import (
    HDFSStorageBackend,
    LocalStorageBackend,
    StorageConfig,
    StorageConnectionError,
    StoragePathNotFoundError,
    StorageWriteError,
    get_storage_backend,
)

try:
    from src.pyspark_pipeline.session import _ensure_pyspark_imported, get_spark_session, stop_spark_session
    _ensure_pyspark_imported()
    PYSPARK_AVAILABLE = True
except Exception:
    PYSPARK_AVAILABLE = False


def _is_hdfs_reachable(host: str = "localhost", port: int = 9000) -> bool:
    try:
        with socket.create_connection((host, port), timeout=1.0):
            return True
    except OSError:
        return False


HDFS_LIVE = _is_hdfs_reachable("127.0.0.1", 9000)


class TestStorageConfigAndAbstraction(unittest.TestCase):
    """Unit tests for StorageConfig, LocalStorageBackend, and HDFSStorageBackend."""

    def test_default_backend_is_local(self):
        with patch.dict(os.environ, {}, clear=True):
            cfg = StorageConfig.from_env_and_dict({"storage": {"local_base_dir": "dataset_bundle"}})
            self.assertEqual(cfg.backend, "local")
            backend = get_storage_backend(cfg)
            self.assertIsInstance(backend, LocalStorageBackend)

    def test_hdfs_config_from_env_vars(self):
        env = {
            "SENTINELGRAPH_STORAGE_BACKEND": "hdfs",
            "SENTINELGRAPH_HDFS_URI": "hdfs://namenode:9000/",
            "SENTINELGRAPH_HDFS_BASE_PATH": "sentinelgraph_data/",
        }
        with patch.dict(os.environ, env, clear=True):
            cfg = StorageConfig.from_env_and_dict()
            backend = get_storage_backend(cfg)
            self.assertIsInstance(backend, HDFSStorageBackend)
            self.assertEqual(
                backend.resolve_uri("processed/packages.parquet"),
                "hdfs://namenode:9000/sentinelgraph_data/processed/packages.parquet",
            )
            self.assertEqual(
                backend.resolve_uri("hdfs://other:9000/x.parquet"),
                "hdfs://other:9000/x.parquet",
            )

    def test_hdfs_requires_valid_uri(self):
        with self.assertRaises(ValueError):
            HDFSStorageBackend(hdfs_uri="/local/path")
        with self.assertRaises(ValueError):
            get_storage_backend(StorageConfig(backend="hdfs", hdfs_uri=""))

    def test_mocked_hdfs_read_write_and_errors(self):
        backend = HDFSStorageBackend(hdfs_uri="hdfs://namenode:9000", base_path="/sg")
        mock_spark = MagicMock()
        mock_df = MagicMock()

        # Verify write uses resolved hdfs:// URI
        out_uri = backend.write_dataframe(mock_df, "out/metrics.parquet", fmt="parquet")
        self.assertEqual(out_uri, "hdfs://namenode:9000/sg/out/metrics.parquet")
        mock_df.write.mode.assert_called_with("overwrite")
        mock_df.write.mode.return_value.parquet.assert_called_with(out_uri)

        # Verify read uses resolved hdfs:// URI
        backend.read_dataframe(mock_spark, "in/edges.parquet", fmt="parquet")
        mock_spark.read.parquet.assert_called_with("hdfs://namenode:9000/sg/in/edges.parquet")

        # Connection refused -> StorageConnectionError
        mock_spark.read.parquet.side_effect = RuntimeError("java.net.ConnectException: Connection refused")
        with self.assertRaises(StorageConnectionError):
            backend.read_dataframe(mock_spark, "in/edges.parquet", fmt="parquet")

        # Missing path -> StoragePathNotFoundError
        mock_spark.read.parquet.side_effect = RuntimeError("Path does not exist: hdfs://namenode:9000/sg/missing")
        with self.assertRaises(StoragePathNotFoundError):
            backend.read_dataframe(mock_spark, "missing", fmt="parquet")

        # Write failure -> StorageWriteError
        mock_df.write.mode.return_value.parquet.side_effect = RuntimeError("SafeModeException: cannot write")
        with self.assertRaises(StorageWriteError):
            backend.write_dataframe(mock_df, "out/fail.parquet", fmt="parquet")


@unittest.skipUnless(PYSPARK_AVAILABLE, "PySpark not available")
class TestLocalSparkStorageRoundTrip(unittest.TestCase):
    """Verify real Spark Parquet read/write round-trip using LocalStorageBackend."""

    @classmethod
    def setUpClass(cls):
        cls.spark = get_spark_session(
            app_name="SentinelGraph-Test-Storage",
            master="local[2]",
            driver_memory="512m",
            extra_configs={"spark.sql.shuffle.partitions": "2"},
            log_level="ERROR",
        )

    @classmethod
    def tearDownClass(cls):
        stop_spark_session(cls.spark)

    def test_local_parquet_roundtrip(self):
        with tempfile.TemporaryDirectory() as tmp:
            backend = LocalStorageBackend(Path(tmp))
            df = self.spark.createDataFrame([("a", 1), ("b", 2)], ["package_name", "in_degree"])
            backend.write_dataframe(df, "metrics/in_degree.parquet", fmt="parquet")
            self.assertTrue(backend.exists(self.spark, "metrics/in_degree.parquet"))
            loaded = backend.read_dataframe(self.spark, "metrics/in_degree.parquet", fmt="parquet")
            self.assertEqual(loaded.count(), 2)


@unittest.skipUnless(PYSPARK_AVAILABLE and HDFS_LIVE, "Live HDFS NameNode not running on localhost:9000")
class TestLiveHDFSIntegration(unittest.TestCase):
    """Real HDFS integration test (runs only when live HDFS NameNode is reachable)."""

    def test_live_hdfs_parquet_roundtrip(self):
        hdfs_uri = os.environ.get("SENTINELGRAPH_HDFS_URI", "hdfs://127.0.0.1:9000")
        backend = HDFSStorageBackend(hdfs_uri=hdfs_uri, base_path="/sentinelgraph_test")
        spark = get_spark_session(
            app_name="SentinelGraph-Live-HDFS-Test",
            master="local[2]",
            driver_memory="512m",
            log_level="ERROR",
        )
        try:
            dir_uri = backend.mkdirs(spark, "ci")
            self.assertTrue(dir_uri.startswith("hdfs://"))
            df = spark.createDataFrame([("pkg1", 5), ("pkg2", 0)], ["package_name", "in_degree"])
            written_uri = backend.write_dataframe(df, "ci/in_degree.parquet", fmt="parquet")
            self.assertTrue(written_uri.startswith("hdfs://"))
            self.assertTrue(backend.exists(spark, "ci/in_degree.parquet"))
            loaded = backend.read_dataframe(spark, "ci/in_degree.parquet", fmt="parquet")
            self.assertEqual(loaded.count(), 2)
            self.assertEqual(loaded.columns, ["package_name", "in_degree"])
            rows = {(r["package_name"], r["in_degree"]) for r in loaded.collect()}
            self.assertEqual(rows, {("pkg1", 5), ("pkg2", 0)})
        finally:
            stop_spark_session(spark)


if __name__ == "__main__":
    unittest.main()
