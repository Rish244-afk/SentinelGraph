"""Storage backend abstraction for SentinelGraph (Local filesystem and Hadoop HDFS).

Preserves the local filesystem as the default backend while providing genuine
HDFS URI resolution, Spark DataFrame Parquet/CSV read-write operations, and
explicit error handling for connection, missing-path, and write failures.
"""

from __future__ import annotations

import os
from abc import ABC, abstractmethod
from dataclasses import dataclass
from pathlib import Path
from typing import TYPE_CHECKING, Any, Dict, Optional

if TYPE_CHECKING:
    from pyspark.sql import DataFrame, SparkSession
    from pyspark.sql.types import StructType


class StorageError(RuntimeError):
    """Base error for SentinelGraph storage operations."""


class StorageConnectionError(StorageError):
    """Raised when the storage backend (e.g., HDFS NameNode) is unreachable."""


class StoragePathNotFoundError(StorageError):
    """Raised when a requested dataset path does not exist on the storage backend."""


class StorageWriteError(StorageError):
    """Raised when writing a dataset to the storage backend fails."""


@dataclass(frozen=True)
class StorageConfig:
    """Configuration for SentinelGraph storage backends (env-var driven, no hardcoded secrets)."""

    backend: str = "local"  # "local" or "hdfs"
    local_base_dir: str = "."
    hdfs_uri: str = ""  # e.g., "hdfs://localhost:9000"
    hdfs_base_path: str = "/sentinelgraph"

    @classmethod
    def from_env_and_dict(cls, cfg: Optional[Dict[str, Any]] = None) -> "StorageConfig":
        storage_cfg = (cfg or {}).get("storage", {}) if cfg else {}
        backend = os.environ.get(
            "SENTINELGRAPH_STORAGE_BACKEND",
            str(storage_cfg.get("backend", "local")),
        ).strip().lower()
        local_base_dir = os.environ.get(
            "SENTINELGRAPH_LOCAL_BASE_DIR",
            str(storage_cfg.get("local_base_dir", ".")),
        ).strip()
        hdfs_uri = os.environ.get(
            "SENTINELGRAPH_HDFS_URI",
            str(storage_cfg.get("hdfs_uri", "")),
        ).strip().rstrip("/")
        hdfs_base_path = os.environ.get(
            "SENTINELGRAPH_HDFS_BASE_PATH",
            str(storage_cfg.get("hdfs_base_path", "/sentinelgraph")),
        ).strip()
        if not hdfs_base_path.startswith("/"):
            hdfs_base_path = "/" + hdfs_base_path
        return cls(
            backend=backend,
            local_base_dir=local_base_dir,
            hdfs_uri=hdfs_uri,
            hdfs_base_path=hdfs_base_path.rstrip("/") or "/sentinelgraph",
        )


def _classify_spark_io_error(exc: Exception, uri: str, op: str) -> StorageError:
    msg = str(exc)
    lower = msg.lower()
    if any(tok in lower for tok in ("connection refused", "connectexception", "unknownhost", "call from", "failed on connection")):
        return StorageConnectionError(f"HDFS connection failed during {op} at '{uri}': {msg}")
    if any(tok in lower for tok in ("path does not exist", "filenotfoundexception", "no such file")):
        return StoragePathNotFoundError(f"Storage path not found during {op} at '{uri}': {msg}")
    if op == "write":
        return StorageWriteError(f"Failed to write dataset to '{uri}': {msg}")
    return StorageError(f"Storage {op} failed for '{uri}': {msg}")


class StorageBackend(ABC):
    """Abstract storage backend for reading and writing Spark DataFrames."""

    backend_name: str

    @abstractmethod
    def resolve_uri(self, relative_path: str) -> str:
        """Resolve a relative dataset path into a backend-specific URI."""

    @abstractmethod
    def exists(self, spark: SparkSession, relative_path: str) -> bool:
        """Check whether a path exists on the backend via Hadoop FileSystem API."""

    def read_dataframe(
        self,
        spark: SparkSession,
        relative_path: str,
        fmt: str = "parquet",
        schema: Optional[StructType] = None,
        header: bool = True,
    ) -> DataFrame:
        uri = self.resolve_uri(relative_path)
        fmt_clean = fmt.lower().strip()
        try:
            reader = spark.read
            if schema is not None:
                reader = reader.schema(schema)
            if fmt_clean == "csv":
                return reader.option("header", str(header).lower()).csv(uri)
            elif fmt_clean == "parquet":
                return reader.parquet(uri)
            else:
                raise ValueError(f"Unsupported format '{fmt}'. Expected 'parquet' or 'csv'.")
        except StorageError:
            raise
        except Exception as exc:
            raise _classify_spark_io_error(exc, uri, "read") from exc

    def write_dataframe(
        self,
        df: DataFrame,
        relative_path: str,
        fmt: str = "parquet",
        mode: str = "overwrite",
        header: bool = True,
    ) -> str:
        uri = self.resolve_uri(relative_path)
        fmt_clean = fmt.lower().strip()
        try:
            writer = df.write.mode(mode)
            if fmt_clean == "csv":
                writer.option("header", str(header).lower()).csv(uri)
            elif fmt_clean == "parquet":
                writer.parquet(uri)
            else:
                raise ValueError(f"Unsupported format '{fmt}'. Expected 'parquet' or 'csv'.")
            return uri
        except StorageError:
            raise
        except Exception as exc:
            raise _classify_spark_io_error(exc, uri, "write") from exc


class LocalStorageBackend(StorageBackend):
    """Default local filesystem storage backend."""

    backend_name = "local"

    def __init__(self, base_dir: Optional[Path] = None) -> None:
        self.base_dir = Path(base_dir or ".").resolve()

    def resolve_uri(self, relative_path: str) -> str:
        p = Path(relative_path)
        if p.is_absolute():
            return str(p)
        return str((self.base_dir / relative_path).resolve())

    def exists(self, spark: SparkSession, relative_path: str) -> bool:
        return Path(self.resolve_uri(relative_path)).exists()

    def write_dataframe(
        self,
        df: DataFrame,
        relative_path: str,
        fmt: str = "parquet",
        mode: str = "overwrite",
        header: bool = True,
    ) -> str:
        uri = self.resolve_uri(relative_path)
        try:
            return super().write_dataframe(df, relative_path, fmt=fmt, mode=mode, header=header)
        except StorageError as exc:
            # On Windows without winutils.exe/HADOOP_HOME, Spark RawLocalFileSystem fails chmod/mkdirs.
            if os.name == "nt" and "hadoop_home" in str(exc).lower() and fmt.lower().strip() == "parquet":
                out_path = Path(uri)
                out_path.parent.mkdir(parents=True, exist_ok=True)
                df.toPandas().to_parquet(out_path, index=False)
                return uri
            raise


class HDFSStorageBackend(StorageBackend):
    """Hadoop Distributed File System (HDFS) storage backend via Spark/Hadoop FS."""

    backend_name = "hdfs"

    def __init__(self, hdfs_uri: str, base_path: str = "/sentinelgraph") -> None:
        clean_uri = str(hdfs_uri or "").strip().rstrip("/")
        if not clean_uri.startswith(("hdfs://", "webhdfs://")):
            raise ValueError(
                f"Invalid HDFS URI '{hdfs_uri}'. Expected 'hdfs://<host>:<port>' or 'webhdfs://<host>:<port>'."
            )
        clean_base = str(base_path or "/sentinelgraph").strip()
        if not clean_base.startswith("/"):
            clean_base = "/" + clean_base
        self.hdfs_uri = clean_uri
        self.base_path = clean_base.rstrip("/") or "/sentinelgraph"

    def resolve_uri(self, relative_path: str) -> str:
        rel = str(relative_path or "").strip()
        if rel.startswith(("hdfs://", "webhdfs://")):
            return rel
        rel_norm = rel.replace("\\", "/").lstrip("/")
        if not rel_norm:
            return f"{self.hdfs_uri}{self.base_path}"
        return f"{self.hdfs_uri}{self.base_path}/{rel_norm}"

    def _configure_hdfs_hadoop(self, spark: SparkSession) -> None:
        conf = spark._jsc.hadoopConfiguration()
        conf.setBoolean("dfs.client.use.datanode.hostname", True)

    def mkdirs(self, spark: SparkSession, relative_path: str = "") -> str:
        """Create a directory on HDFS via Hadoop FileSystem API."""
        uri = self.resolve_uri(relative_path)
        try:
            self._configure_hdfs_hadoop(spark)
            jvm = spark._jvm
            conf = spark._jsc.hadoopConfiguration()
            h_path = jvm.org.apache.hadoop.fs.Path(uri)
            fs = h_path.getFileSystem(conf)
            fs.mkdirs(h_path)
            return uri
        except Exception as exc:
            raise _classify_spark_io_error(exc, uri, "mkdirs") from exc

    def exists(self, spark: SparkSession, relative_path: str) -> bool:
        uri = self.resolve_uri(relative_path)
        try:
            self._configure_hdfs_hadoop(spark)
            jvm = spark._jvm
            conf = spark._jsc.hadoopConfiguration()
            h_path = jvm.org.apache.hadoop.fs.Path(uri)
            fs = h_path.getFileSystem(conf)
            return bool(fs.exists(h_path))
        except Exception as exc:
            raise _classify_spark_io_error(exc, uri, "exists") from exc

    def read_dataframe(
        self,
        spark: SparkSession,
        relative_path: str,
        fmt: str = "parquet",
        schema: Optional[StructType] = None,
        header: bool = True,
    ) -> DataFrame:
        self._configure_hdfs_hadoop(spark)
        return super().read_dataframe(spark, relative_path, fmt=fmt, schema=schema, header=header)

    def write_dataframe(
        self,
        df: DataFrame,
        relative_path: str,
        fmt: str = "parquet",
        mode: str = "overwrite",
        header: bool = True,
    ) -> str:
        self._configure_hdfs_hadoop(df.sparkSession)
        return super().write_dataframe(df, relative_path, fmt=fmt, mode=mode, header=header)


def get_storage_backend(config: Optional[StorageConfig] = None) -> StorageBackend:
    """Instantiate the configured storage backend (defaults to local filesystem)."""
    cfg = config or StorageConfig.from_env_and_dict()
    if cfg.backend == "local":
        return LocalStorageBackend(Path(cfg.local_base_dir))
    elif cfg.backend == "hdfs":
        if not cfg.hdfs_uri:
            raise ValueError(
                "SENTINELGRAPH_HDFS_URI (or storage.hdfs_uri) must be set when backend='hdfs'."
            )
        return HDFSStorageBackend(hdfs_uri=cfg.hdfs_uri, base_path=cfg.hdfs_base_path)
    else:
        raise ValueError(f"Unsupported storage backend '{cfg.backend}'. Expected 'local' or 'hdfs'.")
