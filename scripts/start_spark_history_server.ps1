<#
.SYNOPSIS
Launch the Apache Spark History Server for SentinelGraph on http://127.0.0.1:18080.
Reads persisted Spark event logs from E:\SentinelGraph\logs\spark-events.
#>
$ErrorActionPreference = "Stop"

$SparkHome = if ($env:SPARK_HOME) { $env:SPARK_HOME } else { "C:\Spark\spark-3.5.9-bin-hadoop3" }
$EventLogDir = "E:\SentinelGraph\logs\spark-events"
if (-not (Test-Path $EventLogDir)) {
    New-Item -ItemType Directory -Path $EventLogDir -Force | Out-Null
}

$WinFsJar = "E:\SentinelGraph\src\pyspark_pipeline\win_local_fs\win-local-fs.jar"
$Classpath = if (Test-Path $WinFsJar) {
    "$WinFsJar;$SparkHome\jars\*"
} else {
    "$SparkHome\jars\*"
}

$JavaArgs = @(
    "-cp", $Classpath,
    "-Dspark.history.fs.logDirectory=file:///E:/SentinelGraph/logs/spark-events",
    "-Dspark.history.ui.port=18080",
    "-Dspark.ui.enabled=true"
)
if (Test-Path $WinFsJar) {
    $JavaArgs += "-Dspark.hadoop.fs.file.impl=org.sentinelgraph.hadoop.WindowsNoWinutilsLocalFileSystem"
}
$JavaArgs += "org.apache.spark.deploy.history.HistoryServer"

Write-Host "Starting Apache Spark History Server on http://127.0.0.1:18080 ..."
Write-Host "Event Log Directory: $EventLogDir"
& java @JavaArgs
