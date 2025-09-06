# Install-Dependencies.ps1
# This script installs all required dependencies for the project

Write-Host "Installing Node.js dependencies..." -ForegroundColor Cyan

# Check if npm is available
try {
    $npmVersion = npm --version
    Write-Host "Using npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "npm is not installed. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "Installing project dependencies..." -ForegroundColor Cyan
npm install

# Check if installation was successful
if ($LASTEXITCODE -eq 0) {
    Write-Host "Dependencies installed successfully!" -ForegroundColor Green
} else {
    Write-Host "Failed to install dependencies. Please check the error messages above." -ForegroundColor Red
    exit 1
}

Write-Host "`nSetup complete. You can now start the development server with: npm run dev" -ForegroundColor Green
