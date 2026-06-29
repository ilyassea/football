# Auto-push script for Afritress
# Watches for file changes and pushes to GitHub automatically

Write-Host "Auto-push started. Watching for changes..." -ForegroundColor Green
Write-Host "Press Ctrl+C to stop." -ForegroundColor Yellow
Write-Host ""

while ($true) {
    # Frontend
    Set-Location "c:\Users\ilyas\Desktop\SITE GENERAL\frontend"
    $frontendStatus = git status --porcelain
    if ($frontendStatus) {
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Frontend changes detected..." -ForegroundColor Cyan
        git add -A
        git commit -m "update: auto-save changes"
        git push origin main
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Frontend pushed!" -ForegroundColor Green
    }

    # Backend
    Set-Location "c:\Users\ilyas\Desktop\SITE GENERAL\backend"
    $backendStatus = git status --porcelain
    if ($backendStatus) {
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Backend changes detected..." -ForegroundColor Cyan
        git add -A
        git commit -m "update: auto-save changes"
        git push origin main
        Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Backend pushed!" -ForegroundColor Green
    }

    Start-Sleep -Seconds 30
}
