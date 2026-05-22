# build.ps1 — package the extension into a Chrome Web Store zip.
# Produces dist/hexly-v<version>.zip with manifest.json at the archive root and
# forward-slash entry paths (ZIP-spec compliant, unlike Compress-Archive on
# Windows PowerShell which writes backslashes and can break _locales/icons).
#
# Usage from the project root:
#   powershell -File scripts/build.ps1

$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$extDir = Join-Path $root 'extension'
$distDir = Join-Path $root 'dist'
$manifestPath = Join-Path $extDir 'manifest.json'

if (-not (Test-Path $manifestPath)) {
    throw "manifest.json not found at $manifestPath"
}

$manifest = Get-Content $manifestPath -Raw | ConvertFrom-Json
$version = $manifest.version
$zipPath = Join-Path $distDir "hexly-v$version.zip"

if (-not (Test-Path $distDir)) {
    New-Item -ItemType Directory -Path $distDir | Out-Null
}
if (Test-Path $zipPath) {
    Remove-Item $zipPath -Force
}

Add-Type -AssemblyName System.IO.Compression | Out-Null
Add-Type -AssemblyName System.IO.Compression.FileSystem | Out-Null

$base = (Resolve-Path $extDir).Path.TrimEnd('\') + '\'
$archive = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    Get-ChildItem -Path $extDir -Recurse -File | ForEach-Object {
        $rel = $_.FullName.Substring($base.Length) -replace '\\', '/'
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive, $_.FullName, $rel) | Out-Null
    }
}
finally {
    $archive.Dispose()
}

$sizeKB = [math]::Round((Get-Item $zipPath).Length / 1KB, 1)
Write-Host "Packaged hexly-v$version.zip ($sizeKB KB) -> $zipPath"
Write-Host "Upload this zip at https://chrome.google.com/webstore/devconsole"
