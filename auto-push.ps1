# Auto-push script for Afritress (single store)
# Watches for file changes and pushes to GitHub automatically

$repoRoot = "c:\Users\ilyas\Desktop\SITE GENERAL"

Write-Host "Afritress auto-push started. Watching $repoRoot ..." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop." -ForegroundColor Yellow
Write-Host ""

while ($true) {
    Set-Location $repoRoot
    $status = git status --porcelain
    if ($status) {
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Afritress changes detected..." -ForegroundColor Cyan
        git add -A
        git commit -m "update: auto-save changes"
        git push origin main
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Afritress pushed!" -ForegroundColor Green
    }

    Start-Sleep -Seconds 30
}
