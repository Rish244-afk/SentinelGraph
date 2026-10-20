"""
Authentic npm Registry API client for SentinelGraph.
Implements bounded exponential backoff with jitter, Retry-After header handling,
polite request pacing, atomic raw JSON persistence, and detailed error handling.
Does not convert network or HTTP failures into empty successful records.
"""
import os
import json
import time
import random
import urllib.request
import urllib.error
from urllib.parse import quote
from pathlib import Path
from typing import Optional, Dict, Any, Tuple, Set
from enum import Enum
from dataclasses import dataclass, field, asdict
from datetime import datetime, timezone

from src.schemas.common import PackageMetadataRecord, DependencyType
from src.utils.logger import get_logger, redact_text


# Sensitive header keys to completely strip from provenance logs and metadata
SENSITIVE_HEADER_KEYS: Set[str] = {
    "set-cookie",
    "cookie",
    "authorization",
    "proxy-authorization",
    "x-api-key",
    "x-auth-token",
    "x-access-token",
    "authentication",
    "session",
    "x-csrf-token",
}


def sanitize_headers(headers: Optional[Dict[str, Any]]) -> Dict[str, str]:
    """
    Sanitizes HTTP headers before logging or storing in provenance records.
    Strips sensitive header keys (e.g. Set-Cookie, Cookie, Authorization)
    and redacts known secret patterns from retained header values.
    """
    if not headers:
        return {}

    sanitized: Dict[str, str] = {}
    for k, v in headers.items():
        k_str = str(k).strip()
        if k_str.lower() in SENSITIVE_HEADER_KEYS:
            continue
        v_str = str(v)
        sanitized[k_str] = redact_text(v_str)
    return sanitized


class NpmFetchStatus(str, Enum):
    """Explicit outcome status for an npm registry fetch attempt."""
    SUCCESS = "SUCCESS"                    # HTTP 200, valid manifest, metadata extracted
    NOT_FOUND = "NOT_FOUND"                # HTTP 404: package not in registry or unpublished
    RATE_LIMITED = "RATE_LIMITED"          # HTTP 429: rate limit exceeded (after retries exhausted)
    SERVER_ERROR = "SERVER_ERROR"          # HTTP 5xx: registry internal or gateway errors
    CLIENT_ERROR = "CLIENT_ERROR"          # HTTP 4xx (non-404, non-429): bad request, forbidden
    TIMEOUT = "TIMEOUT"                    # Socket or connection timeout
    NETWORK_ERROR = "NETWORK_ERROR"        # Connection refused, DNS failure, reset
    MALFORMED_JSON = "MALFORMED_JSON"      # HTTP 200 returned invalid/unparseable JSON
    INVALID_MANIFEST = "INVALID_MANIFEST"  # JSON parsed but missing mandatory npm fields
    ALREADY_INGESTED = "ALREADY_INGESTED"  # Found in local raw store; skipped network fetch
    RESPONSE_TOO_LARGE = "RESPONSE_TOO_LARGE"  # Response size exceeded max_single_response_bytes


@dataclass
class NpmFetchResult:
    """Encapsulates the complete outcome and provenance of an npm package fetch."""
    package_name: str
    status: NpmFetchStatus
    http_status_code: Optional[int] = None
    metadata: Optional[PackageMetadataRecord] = None
    raw_data: Optional[Dict[str, Any]] = None
    error_message: Optional[str] = None
    retry_count: int = 0
    attempts_made: int = 1
    bytes_downloaded: int = 0
    duration_seconds: float = 0.0
    timestamp: str = field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )
    headers: Dict[str, str] = field(default_factory=dict)
    raw_file_path: Optional[str] = None

    def to_dict(self) -> Dict[str, Any]:
        d = asdict(self)
        d["status"] = self.status.value
        if self.metadata:
            d["metadata"] = self.metadata.to_dict()
        # Omit massive raw_data payload from summary dictionary to keep logs concise
        if "raw_data" in d and d["raw_data"]:
            d["raw_data_size_bytes"] = len(json.dumps(d["raw_data"]))
            del d["raw_data"]
        return d


class NpmRegistryClient:
    """Client for querying the official npm Registry API with reliability and provenance."""

    def __init__(
        self,
        base_url: str = "https://registry.npmjs.org",
        raw_storage_dir: Optional[str] = None,
        timeout_seconds: float = 15.0,
        max_retries: int = 3,
        retry_backoff_factor: float = 2.0,
        max_backoff_seconds: float = 60.0,
        polite_delay_seconds: float = 0.1,
        max_single_response_bytes: int = 50 * 1024 * 1024,
        user_agent: str = "SentinelGraph/0.1.0 (Software Supply Chain Security Research; Python urllib)",
        accept_header: str = "application/vnd.npm.install-v1+json, application/json;q=0.8"
    ):
        self.base_url = base_url.rstrip("/")
        self.timeout_seconds = timeout_seconds
        self.max_retries = max_retries
        self.retry_backoff_factor = retry_backoff_factor
        self.max_backoff_seconds = max_backoff_seconds
        self.polite_delay_seconds = polite_delay_seconds
        self.max_single_response_bytes = max_single_response_bytes
        self.user_agent = user_agent
        self.accept_header = accept_header

        self.logger = get_logger("sentinelgraph.ingestion")
        self.total_bytes_downloaded = 0
        self.total_application_attempts = 0

        # Set default raw storage directory relative to project root if not supplied
        if raw_storage_dir:
            self.raw_storage_dir = Path(raw_storage_dir)
        else:
            self.raw_storage_dir = Path("data/raw/npm").resolve()

        self.packages_dir = self.raw_storage_dir / "packages"
        self.packages_dir.mkdir(parents=True, exist_ok=True)
        self.collection_log_file = self.raw_storage_dir / "collection_log.jsonl"

    def _sanitize_filename(self, package_name: str) -> str:
        """Sanitizes scoped npm package names for filesystem storage (e.g. @babel/core -> @babel__core.json)."""
        return package_name.replace("/", "__").replace("\\", "__") + ".json"

    def _get_raw_file_path(self, package_name: str) -> Path:
        """Returns the canonical path for storing a package's raw manifest."""
        return self.packages_dir / self._sanitize_filename(package_name)

    def is_package_cached(self, package_name: str) -> bool:
        """Checks if a valid raw manifest already exists locally."""
        target_file = self._get_raw_file_path(package_name)
        return target_file.exists() and target_file.stat().st_size > 0

    def load_cached_package(self, package_name: str) -> Optional[NpmFetchResult]:
        """
        Loads an already-ingested raw manifest from the local store.
        Defensively validates JSON structure, package identity, and metadata extractability.
        If corrupted, truncated, or mismatched, logs a warning and returns None.
        """
        target_file = self._get_raw_file_path(package_name)
        if not target_file.exists() or target_file.stat().st_size == 0:
            return None

        try:
            with open(target_file, "r", encoding="utf-8") as f:
                raw_data = json.load(f)
            if not isinstance(raw_data, dict):
                self.logger.warning(
                    f"Cached file for '{package_name}' is not a valid JSON dictionary. Will re-fetch."
                )
                return None
            cached_name = raw_data.get("name")
            if cached_name != package_name:
                self.logger.warning(
                    f"Cached file '{target_file.name}' package identity mismatch: "
                    f"expected '{package_name}', found '{cached_name}'. Will re-fetch."
                )
                return None
            metadata = self.extract_metadata(package_name, raw_data)
            return NpmFetchResult(
                package_name=package_name,
                status=NpmFetchStatus.ALREADY_INGESTED,
                http_status_code=200,
                metadata=metadata,
                raw_data=raw_data,
                raw_file_path=str(target_file),
                attempts_made=0,
                bytes_downloaded=0
            )
        except Exception as e:
            self.logger.warning(
                f"Failed to read cached raw manifest for '{package_name}': {e}. Will re-fetch."
            )
            return None

    def _save_raw_manifest_atomic(self, package_name: str, raw_data: Dict[str, Any]) -> Path:
        """Atomically saves raw manifest to disk using a temporary file and rename."""
        target_path = self._get_raw_file_path(package_name)
        temp_path = target_path.with_suffix(f".tmp.{os.getpid()}_{random.randint(1000, 9999)}")

        try:
            with open(temp_path, "w", encoding="utf-8") as f:
                json.dump(raw_data, f, ensure_ascii=False, indent=2)
                f.flush()
                os.fsync(f.fileno())
            os.replace(temp_path, target_path)
            return target_path
        finally:
            if temp_path.exists():
                try:
                    temp_path.unlink()
                except OSError:
                    pass

    def _append_provenance_log(self, result: NpmFetchResult) -> None:
        """Appends structured query provenance to collection_log.jsonl."""
        try:
            with open(self.collection_log_file, "a", encoding="utf-8") as f:
                f.write(json.dumps(result.to_dict()) + "\n")
        except Exception as e:
            self.logger.error(f"Failed to write to collection provenance log: {e}")

    def extract_metadata(
        self,
        package_name: str,
        raw_manifest: Dict[str, Any],
        target_version: Optional[str] = None
    ) -> PackageMetadataRecord:
        """
        Extracts strongly-typed PackageMetadataRecord from npm package document.
        Preserves dependency separation and publication timestamps.
        Does NOT claim declared ranges are resolved installed versions.
        """
        if not isinstance(raw_manifest, dict):
            raise ValueError(f"Raw manifest for '{package_name}' must be a dictionary.")

        # Determine target version: explicit > 'dist-tags.latest' > last available version
        versions_dict = raw_manifest.get("versions", {})
        if target_version and target_version in versions_dict:
            resolved_version = target_version
        elif "dist-tags" in raw_manifest and "latest" in raw_manifest["dist-tags"]:
            resolved_version = raw_manifest["dist-tags"]["latest"]
        elif versions_dict:
            resolved_version = list(versions_dict.keys())[-1]
        else:
            resolved_version = raw_manifest.get("version", "0.0.0")

        # Version manifest sub-document
        ver_doc = versions_dict.get(resolved_version, raw_manifest)

        # Extract dependency dictionaries (distinct categories)
        dependencies = dict(ver_doc.get("dependencies", {}))
        dev_dependencies = dict(ver_doc.get("devDependencies", {}))
        peer_dependencies = dict(ver_doc.get("peerDependencies", {}))
        optional_dependencies = dict(ver_doc.get("optionalDependencies", {}))

        # License extraction (can be string or dict in npm)
        license_field = ver_doc.get("license")
        if isinstance(license_field, dict):
            license_val = license_field.get("type", "UNKNOWN")
        elif isinstance(license_field, str):
            license_val = license_field
        else:
            license_val = None

        # Repository URL extraction
        repo_field = ver_doc.get("repository") or raw_manifest.get("repository")
        if isinstance(repo_field, dict):
            repo_url = repo_field.get("url")
        elif isinstance(repo_field, str):
            repo_url = repo_field
        else:
            repo_url = None

        # Publication timestamp
        time_dict = raw_manifest.get("time", {})
        published_at = time_dict.get(resolved_version)

        return PackageMetadataRecord(
            name=package_name,
            version=resolved_version,
            description=ver_doc.get("description") or raw_manifest.get("description"),
            license=license_val,
            repository_url=repo_url,
            direct_dependencies=dependencies,
            dev_dependencies=dev_dependencies,
            peer_dependencies=peer_dependencies,
            optional_dependencies=optional_dependencies,
            published_at=published_at,
            data_source="npm_registry"
        )

    def fetch_package(
        self,
        package_name: str,
        allow_cached: bool = True,
        target_version: Optional[str] = None
    ) -> NpmFetchResult:
        """
        Fetches an authentic package document from the npm Registry.
        Handles rate limits, HTTP status codes, retries, pacing, and atomic storage.
        """
        # Validate package name
        if not package_name or not package_name.strip():
            return NpmFetchResult(
                package_name=package_name or "",
                status=NpmFetchStatus.INVALID_MANIFEST,
                error_message="Package name must be a non-empty string"
            )

        pkg_clean = package_name.strip()

        # Check local cache first if resumption/caching enabled
        if allow_cached and self.is_package_cached(pkg_clean):
            cached = self.load_cached_package(pkg_clean)
            if cached:
                self.logger.debug(f"Package '{pkg_clean}' loaded from local raw store.")
                return cached

        # Prepare request URL: scoped packages require URL encoding of '@' and '/'
        # e.g. @babel/core -> https://registry.npmjs.org/@babel%2Fcore
        encoded_name = quote(pkg_clean, safe="@")
        url = f"{self.base_url}/{encoded_name}"

        req = urllib.request.Request(
            url,
            headers={
                "User-Agent": self.user_agent,
                "Accept": self.accept_header
            }
        )

        attempt = 0
        last_error: Optional[str] = None
        last_status_code: Optional[int] = None
        last_headers: Dict[str, str] = {}
        start_time = time.time()

        # Polite request pacing
        if self.polite_delay_seconds > 0:
            time.sleep(self.polite_delay_seconds)

        while attempt <= self.max_retries:
            attempt += 1
            self.total_application_attempts += 1
            try:
                self.logger.debug(f"Fetching '{pkg_clean}' from {url} (attempt {attempt}/{self.max_retries + 1})")
                with urllib.request.urlopen(req, timeout=self.timeout_seconds) as response:
                    last_status_code = response.getcode()
                    last_headers = sanitize_headers(dict(response.headers))

                    # 1. Content-Length pre-check
                    cl_header = response.headers.get("Content-Length")
                    if cl_header:
                        try:
                            declared_size = int(cl_header)
                            if declared_size > self.max_single_response_bytes:
                                duration = time.time() - start_time
                                result = NpmFetchResult(
                                    package_name=pkg_clean,
                                    status=NpmFetchStatus.RESPONSE_TOO_LARGE,
                                    http_status_code=last_status_code,
                                    error_message=(
                                        f"Response Content-Length {declared_size} bytes exceeds "
                                        f"max_single_response_bytes ({self.max_single_response_bytes})"
                                    ),
                                    retry_count=attempt - 1,
                                    attempts_made=attempt,
                                    bytes_downloaded=0,
                                    duration_seconds=duration,
                                    headers=last_headers
                                )
                                self._append_provenance_log(result)
                                self.logger.warning(
                                    f"Package '{pkg_clean}' aborted: declared size {declared_size} exceeds {self.max_single_response_bytes}"
                                )
                                return result
                        except ValueError:
                            pass

                    # 2. Bounded read
                    raw_bytes = response.read(self.max_single_response_bytes + 1)
                    if len(raw_bytes) > self.max_single_response_bytes:
                        duration = time.time() - start_time
                        result = NpmFetchResult(
                            package_name=pkg_clean,
                            status=NpmFetchStatus.RESPONSE_TOO_LARGE,
                            http_status_code=last_status_code,
                            error_message=(
                                f"Response body exceeded max_single_response_bytes ({self.max_single_response_bytes})"
                            ),
                            retry_count=attempt - 1,
                            attempts_made=attempt,
                            bytes_downloaded=len(raw_bytes),
                            duration_seconds=duration,
                            headers=last_headers
                        )
                        self._append_provenance_log(result)
                        self.logger.warning(
                            f"Package '{pkg_clean}' aborted: response exceeded {self.max_single_response_bytes} bytes"
                        )
                        return result

                    self.total_bytes_downloaded += len(raw_bytes)

                # Parse JSON
                try:
                    raw_json = json.loads(raw_bytes.decode("utf-8"))
                except (json.JSONDecodeError, UnicodeDecodeError) as json_err:
                    duration = time.time() - start_time
                    result = NpmFetchResult(
                        package_name=pkg_clean,
                        status=NpmFetchStatus.MALFORMED_JSON,
                        http_status_code=last_status_code,
                        error_message=f"JSON decode failure: {str(json_err)}",
                        retry_count=attempt - 1,
                        attempts_made=attempt,
                        bytes_downloaded=len(raw_bytes),
                        duration_seconds=duration,
                        headers=last_headers
                    )
                    self._append_provenance_log(result)
                    return result

                # Extract PackageMetadataRecord
                try:
                    metadata = self.extract_metadata(pkg_clean, raw_json, target_version=target_version)
                except Exception as meta_err:
                    duration = time.time() - start_time
                    result = NpmFetchResult(
                        package_name=pkg_clean,
                        status=NpmFetchStatus.INVALID_MANIFEST,
                        http_status_code=last_status_code,
                        raw_data=raw_json,
                        error_message=f"Metadata extraction failure: {str(meta_err)}",
                        retry_count=attempt - 1,
                        attempts_made=attempt,
                        bytes_downloaded=len(raw_bytes),
                        duration_seconds=duration,
                        headers=last_headers
                    )
                    self._append_provenance_log(result)
                    return result

                # Save raw manifest atomically
                raw_path = self._save_raw_manifest_atomic(pkg_clean, raw_json)
                duration = time.time() - start_time

                result = NpmFetchResult(
                    package_name=pkg_clean,
                    status=NpmFetchStatus.SUCCESS,
                    http_status_code=200,
                    metadata=metadata,
                    raw_data=raw_json,
                    retry_count=attempt - 1,
                    attempts_made=attempt,
                    bytes_downloaded=len(raw_bytes),
                    duration_seconds=duration,
                    headers=last_headers,
                    raw_file_path=str(raw_path)
                )
                self._append_provenance_log(result)
                self.logger.info(
                    f"Successfully ingested '{pkg_clean}@{metadata.version}' ({len(metadata.direct_dependencies)} dependencies)"
                )
                return result

            except urllib.error.HTTPError as http_err:
                last_status_code = http_err.code
                last_headers = sanitize_headers(dict(http_err.headers))
                last_error = f"HTTP {http_err.code}: {http_err.reason}"

                # 1. Permanent Not Found: Never retry 404
                if http_err.code == 404:
                    duration = time.time() - start_time
                    result = NpmFetchResult(
                        package_name=pkg_clean,
                        status=NpmFetchStatus.NOT_FOUND,
                        http_status_code=404,
                        error_message=last_error,
                        retry_count=attempt - 1,
                        attempts_made=attempt,
                        bytes_downloaded=0,
                        duration_seconds=duration,
                        headers=last_headers
                    )
                    self._append_provenance_log(result)
                    self.logger.warning(f"Package '{pkg_clean}' not found on npm Registry (404 Not Found).")
                    return result

                # 2. Permanent Client Errors: 400, 401, 403, 410, 451
                if http_err.code in (400, 401, 403, 410, 451):
                    duration = time.time() - start_time
                    result = NpmFetchResult(
                        package_name=pkg_clean,
                        status=NpmFetchStatus.CLIENT_ERROR,
                        http_status_code=http_err.code,
                        error_message=last_error,
                        retry_count=attempt - 1,
                        attempts_made=attempt,
                        bytes_downloaded=0,
                        duration_seconds=duration,
                        headers=last_headers
                    )
                    self._append_provenance_log(result)
                    self.logger.error(f"Client error fetching '{pkg_clean}': {last_error}")
                    return result

                # 3. Rate Limited: 429 - respect Retry-After header if provided
                if http_err.code == 429:
                    retry_after_str = http_err.headers.get("Retry-After")
                    sleep_time = self._calculate_backoff(attempt, retry_after_str)
                    self.logger.warning(
                        f"Rate limited (429) on '{pkg_clean}'. Backing off for {sleep_time:.2f}s (attempt {attempt}/{self.max_retries})"
                    )
                    if attempt <= self.max_retries:
                        time.sleep(sleep_time)
                        continue
                    else:
                        duration = time.time() - start_time
                        result = NpmFetchResult(
                            package_name=pkg_clean,
                            status=NpmFetchStatus.RATE_LIMITED,
                            http_status_code=429,
                            error_message="Rate limit exceeded; max retries exhausted",
                            retry_count=attempt - 1,
                            attempts_made=attempt,
                            bytes_downloaded=0,
                            duration_seconds=duration,
                            headers=last_headers
                        )
                        self._append_provenance_log(result)
                        return result

                # 4. Server Errors: 500, 502, 503, 504 - transient; retry with backoff
                if http_err.code in (500, 502, 503, 504):
                    sleep_time = self._calculate_backoff(attempt, http_err.headers.get("Retry-After"))
                    self.logger.warning(
                        f"Server error {http_err.code} on '{pkg_clean}'. Retrying in {sleep_time:.2f}s..."
                    )
                    if attempt <= self.max_retries:
                        time.sleep(sleep_time)
                        continue
                    else:
                        duration = time.time() - start_time
                        result = NpmFetchResult(
                            package_name=pkg_clean,
                            status=NpmFetchStatus.SERVER_ERROR,
                            http_status_code=http_err.code,
                            error_message=last_error,
                            retry_count=attempt - 1,
                            attempts_made=attempt,
                            bytes_downloaded=0,
                            duration_seconds=duration,
                            headers=last_headers
                        )
                        self._append_provenance_log(result)
                        return result

            except (urllib.error.URLError, TimeoutError) as net_err:
                is_timeout = isinstance(net_err, TimeoutError) or "timed out" in str(net_err).lower()
                last_error = f"Network error: {str(net_err)}"
                sleep_time = self._calculate_backoff(attempt)
                self.logger.warning(
                    f"{'Timeout' if is_timeout else 'Network error'} fetching '{pkg_clean}': {last_error}. Retrying in {sleep_time:.2f}s..."
                )
                if attempt <= self.max_retries:
                    time.sleep(sleep_time)
                    continue
                else:
                    duration = time.time() - start_time
                    result = NpmFetchResult(
                        package_name=pkg_clean,
                        status=NpmFetchStatus.TIMEOUT if is_timeout else NpmFetchStatus.NETWORK_ERROR,
                        error_message=last_error,
                        retry_count=attempt - 1,
                        attempts_made=attempt,
                        bytes_downloaded=0,
                        duration_seconds=duration,
                        headers=last_headers
                    )
                    self._append_provenance_log(result)
                    return result

        # Fallback if loop ends unexpectedly
        duration = time.time() - start_time
        fallback_result = NpmFetchResult(
            package_name=pkg_clean,
            status=NpmFetchStatus.NETWORK_ERROR,
            http_status_code=last_status_code,
            error_message=last_error or "Unknown failure after retry loop",
            retry_count=attempt - 1,
            attempts_made=attempt,
            bytes_downloaded=0,
            duration_seconds=duration,
            headers=last_headers
        )
        self._append_provenance_log(fallback_result)
        return fallback_result

    def _calculate_backoff(self, attempt: int, retry_after: Optional[str] = None) -> float:
        """Computes bounded exponential backoff with jitter or parses Retry-After header."""
        if retry_after:
            try:
                val = float(retry_after)
                if val > 0:
                    return min(self.max_backoff_seconds, val)
            except ValueError:
                pass

        # Exponential backoff: factor ** attempt + jitter (0.1 to 0.5s)
        backoff = (self.retry_backoff_factor ** attempt) + random.uniform(0.1, 0.5)
        return min(self.max_backoff_seconds, backoff)
