param(
  [string[]]$Names = @()
)

$root = Split-Path -Parent $PSScriptRoot
$art = Join-Path $root "assets\cards"
New-Item -ItemType Directory -Force -Path $art | Out-Null

if (-not $Names -or $Names.Count -eq 0) {
  Write-Host "Usage: .\fetch-art.ps1 -Names 'Baron','The Fool','Jupiter'"
  Write-Host "Or edit the default list below."
  $Names = @(
    "Joker", "Baron", "Blueprint", "Brainstorm", "Mime",
    "The Fool", "Death", "Jupiter", "Mars"
  )
}

$ok = 0
$failed = @()
foreach ($name in $Names) {
  $file = ($name -replace " ", "_") + ".png"
  $url = "https://balatrowiki.org/images/" + $file
  $dest = Join-Path $art $file
  try {
    Invoke-WebRequest -Uri $url -OutFile $dest -UserAgent "Mozilla/5.0" -UseBasicParsing -ErrorAction Stop
    $ok++
    Write-Host "ok   $file"
  } catch {
    $failed += $name
    Write-Host "fail $file"
  }
}

Write-Host ""
Write-Host "Downloaded $ok file(s) to $art"
if ($failed.Count -gt 0) {
  Write-Host ("Missing: " + ($failed -join ", "))
  exit 1
}
