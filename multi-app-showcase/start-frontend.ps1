# Start Frontend Script
Write-Host "Setting up and starting the React frontend..."

# Check if Node.js is installed
try {
    $nodeVersion = node -v
    Write-Host "Node.js version: $nodeVersion"
} catch {
    Write-Host "Error: Node.js is not installed or not in the PATH." -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Navigate to frontend directory
Set-Location frontend

# Install dependencies if node_modules doesn't exist
if (-not (Test-Path -Path ".\node_modules")) {
    Write-Host "Installing NPM dependencies (this may take a few minutes)..." -ForegroundColor Yellow
    try {
        npm install
    } catch {
        Write-Host "Error installing dependencies. Please try again or run 'npm install' manually." -ForegroundColor Red
        exit 1
    }
}

# Start the React development server
Write-Host "Starting React development server on http://localhost:3000" -ForegroundColor Green
npm start
