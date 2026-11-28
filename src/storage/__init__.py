"""SentinelGraph storage abstraction package (local filesystem and Hadoop HDFS)."""

from src.storage.storage_backend import (
    HDFSStorageBackend,
    LocalStorageBackend,
    StorageBackend,
    StorageConfig,
    StorageConnectionError,
    StorageError,
    StoragePathNotFoundError,
    StorageWriteError,
    get_storage_backend,
)

__all__ = [
    "StorageBackend",
    "LocalStorageBackend",
    "HDFSStorageBackend",
    "StorageConfig",
    "StorageError",
    "StorageConnectionError",
    "StoragePathNotFoundError",
    "StorageWriteError",
    "get_storage_backend",
]
