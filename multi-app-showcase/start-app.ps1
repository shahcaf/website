# Master startup script for Multi-App Showcase
Write-Host "Multi-App Showcase - Startup Helper" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Check if running as administrator (needed for some PowerShell operations)
$isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $isAdmin) {
    Write-Host "Note: For best results, consider running PowerShell as Administrator" -ForegroundColor Yellow
}

function Start-Backend {
    Write-Host "`nStarting backend server..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-File", "$PSScriptRoot\start-backend.ps1"
    Write-Host "Backend server starting in separate window." -ForegroundColor Green
}

function Start-Frontend {
    Write-Host "`nStarting frontend development server..." -ForegroundColor Green
    Start-Process powershell -ArgumentList "-NoExit", "-File", "$PSScriptRoot\start-frontend.ps1"
    Write-Host "Frontend server starting in separate window." -ForegroundColor Green
}

Write-Host "`nWhat would you like to start?" -ForegroundColor Cyan
Write-Host "1) Start Backend Server only" -ForegroundColor White
Write-Host "2) Start Frontend Server only" -ForegroundColor White
Write-Host "3) Start Both Backend and Frontend" -ForegroundColor White
Write-Host "4) Exit" -ForegroundColor White

$choice = Read-Host "`nEnter your choice (1-4)"

switch ($choice) {
    "1" { 
        Start-Backend
        Write-Host "`nBackend server started. Access API at: http://localhost:5000" -ForegroundColor Cyan
    }
    "2" { 
        Start-Frontend
        Write-Host "`nFrontend server started. Access web app at: http://localhost:3000" -ForegroundColor Cyan
        Write-Host "Note: The frontend requires the backend to be running for full functionality." -ForegroundColor Yellow
    }
    "3" { 
        Start-Backend
        Start-Sleep -Seconds 3  # Give a bit of time for backend to start
        Start-Frontend
        Write-Host "`nBoth servers have been started in separate windows." -ForegroundColor Cyan
        Write-Host "- Backend API: http://localhost:5000" -ForegroundColor Cyan
        Write-Host "- Frontend App: http://localhost:3000" -ForegroundColor Cyan
    }
    "4" { 
        Write-Host "Exiting..." -ForegroundColor Cyan
        Exit 
    }
    default {
        Write-Host "Invalid choice. Exiting..." -ForegroundColor Red
        Exit
    }
}

Write-Host "`nDon't forget to close the server windows when you're done!" -ForegroundColor Yellow
