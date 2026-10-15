"""
Logging infrastructure for SentinelGraph with console, text file, and structured JSON output.
Includes automated secret redaction across messages, exceptions, and structured fields,
safe non-primitive JSON serialization, and strict child-logger propagation management.
"""
import json
import logging
from logging.handlers import RotatingFileHandler
from pathlib import Path
from typing import Optional, Dict, Any, Union
from datetime import datetime, timezone
import re


# --- Secret Redaction Engine ---

REDACTION_PATTERNS = [
    # Bearer authorization tokens (e.g., Bearer eyJ..., Bearer ghp_...)
    (re.compile(r'(?i)\b(bearer\s+)[A-Za-z0-9_\-\.~+/]+=*'), r'\1[REDACTED]'),
    # GitHub personal access tokens: classic ghp_ / fine-grained github_pat_
    (re.compile(r'\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{30,255}\b'), r'[REDACTED_GH_TOKEN]'),
    (re.compile(r'\bgithub_pat_[A-Za-z0-9_]{60,255}\b'), r'[REDACTED_GH_TOKEN]'),
    # URL query parameters containing credentials (e.g. ?token=..., &api_key=...)
    (re.compile(r'([?&](?:token|access_token|key|api_key|secret|password)=)[^&\s]+'), r'\1[REDACTED]'),
    # Key-value patterns in strings (e.g. "token": "xyz", 'apiKey': 'xyz')
    (re.compile(r'''(?i)(['"]?(?:authorization|token|api[_-]?key|secret|password)['"]?\s*[:=]\s*['"]?)[^'",\s}]+'''), r'\1[REDACTED]'),
]


def redact_text(text: str) -> str:
    """Applies all credential redaction regexes to a string."""
    if not isinstance(text, str):
        return text
    sanitized = text
    for pattern, replacement in REDACTION_PATTERNS:
        sanitized = pattern.sub(replacement, sanitized)
    return sanitized


def redact_data(val: Any) -> Any:
    """Recursively redacts strings in dictionaries, lists, or scalar values."""
    if isinstance(val, str):
        return redact_text(val)
    elif isinstance(val, dict):
        return {k: redact_data(v) for k, v in val.items()}
    elif isinstance(val, (list, tuple)):
        return [redact_data(v) for v in val]
    return val


class SensitiveDataFilter(logging.Filter):
    """Logging filter that scrubs sensitive tokens from messages and extra_data."""

    def filter(self, record: logging.LogRecord) -> bool:
        if isinstance(record.msg, str):
            record.msg = redact_text(record.msg)
        if record.args:
            if isinstance(record.args, dict):
                record.args = redact_data(record.args)
            elif isinstance(record.args, tuple):
                record.args = tuple(redact_data(a) for a in record.args)
        if hasattr(record, "extra_data"):
            record.extra_data = redact_data(record.extra_data)
        if record.exc_text:
            record.exc_text = redact_text(record.exc_text)
        return True


class RedactingTextFormatter(logging.Formatter):
    """Text formatter that redacts credentials from messages, formatted strings, and tracebacks."""

    def format(self, record: logging.LogRecord) -> str:
        formatted = super().format(record)
        return redact_text(formatted)


class JSONFormatter(logging.Formatter):
    """Formats log records as JSON lines with safe serialization and redaction."""

    def format(self, record: logging.LogRecord) -> str:
        created_dt = datetime.fromtimestamp(record.created, tz=timezone.utc)
        message = redact_text(record.getMessage())

        log_entry: Dict[str, Any] = {
            "timestamp": created_dt.isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "module": record.module,
            "line": record.lineno,
            "message": message
        }

        if hasattr(record, "extra_data") and isinstance(record.extra_data, dict):
            log_entry["data"] = redact_data(record.extra_data)

        if record.exc_info:
            formatted_exc = self.formatException(record.exc_info)
            log_entry["exception"] = redact_text(formatted_exc)
        elif record.exc_text:
            log_entry["exception"] = redact_text(record.exc_text)

        # default=str safely serializes Path, datetime, set, Enum, etc.
        return json.dumps(log_entry, default=str)


def setup_logger(
    name: str = "sentinelgraph",
    level: str = "INFO",
    log_file: Optional[str] = None,
    json_log_file: Optional[str] = None,
    console_output: bool = True,
    max_bytes: int = 10_485_760,
    backup_count: int = 5
) -> logging.Logger:
    """
    Configures and returns a multi-handler logger with complete credential redaction.
    Guarantees no duplicate handlers and sets propagate=False.
    """
    logger = logging.getLogger(name)
    logger.setLevel(getattr(logging, level.upper(), logging.INFO))
    logger.propagate = False

    if logger.handlers:
        return logger

    redaction_filter = SensitiveDataFilter()

    # 1. Console Handler (human-readable, redacted)
    if console_output:
        console_handler = logging.StreamHandler()
        console_handler.setLevel(getattr(logging, level.upper(), logging.INFO))
        console_fmt = RedactingTextFormatter(
            fmt="[%(asctime)s] [%(levelname)s] [%(name)s:%(module)s]: %(message)s",
            datefmt="%Y-%m-%d %H:%M:%S"
        )
        console_handler.setFormatter(console_fmt)
        console_handler.addFilter(redaction_filter)
        logger.addHandler(console_handler)

    # 2. Text File Handler (rotating, redacted)
    if log_file:
        log_path = Path(log_file)
        log_path.parent.mkdir(parents=True, exist_ok=True)
        file_handler = RotatingFileHandler(
            str(log_path),
            maxBytes=max_bytes,
            backupCount=backup_count,
            encoding="utf-8"
        )
        file_handler.setLevel(getattr(logging, level.upper(), logging.INFO))
        file_fmt = RedactingTextFormatter(
            fmt="%(asctime)s\t%(levelname)s\t%(name)s\t%(module)s:%(lineno)d\t%(message)s",
            datefmt="%Y-%m-%dT%H:%M:%S%z"
        )
        file_handler.setFormatter(file_fmt)
        file_handler.addFilter(redaction_filter)
        logger.addHandler(file_handler)

    # 3. Structured JSON Log File Handler (rotating, redacted)
    if json_log_file:
        json_path = Path(json_log_file)
        json_path.parent.mkdir(parents=True, exist_ok=True)
        json_handler = RotatingFileHandler(
            str(json_path),
            maxBytes=max_bytes,
            backupCount=backup_count,
            encoding="utf-8"
        )
        json_handler.setLevel(getattr(logging, level.upper(), logging.INFO))
        json_handler.setFormatter(JSONFormatter())
        json_handler.addFilter(redaction_filter)
        logger.addHandler(json_handler)

    return logger


def get_logger(name: str = "sentinelgraph") -> logging.Logger:
    """
    Retrieves or initializes a logger.
    Child loggers (e.g. 'sentinelgraph.ingestion' or 'custom_root.submodule')
    propagate to their root ancestor without attaching duplicate handlers.
    """
    if "." in name:
        root_name = name.split(".")[0]
        root_logger = logging.getLogger(root_name)
        if not root_logger.handlers:
            setup_logger(root_name)
        child_logger = logging.getLogger(name)
        child_logger.propagate = True
        return child_logger

    logger = logging.getLogger(name)
    if not logger.handlers:
        return setup_logger(name)
    return logger
