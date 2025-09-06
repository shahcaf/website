# Start Backend Script
Write-Host "Setting up Python virtual environment and starting backend server..."

# Create virtual environment if it doesn't exist
if (-not (Test-Path -Path ".\venv")) {
    Write-Host "Creating virtual environment..."
    python -m venv venv
}

# Activate virtual environment
Write-Host "Activating virtual environment..."
try {
    .\venv\Scripts\Activate.ps1
} catch {
    Write-Host "Note: If you get an execution policy error, run the following command as administrator:"
    Write-Host "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser"
    Write-Host "Then run this script again."
    exit
}

# Install dependencies
Write-Host "Installing dependencies..."
pip install -r .\backend\requirements.txt

# Start the backend server
Write-Host "Starting Flask server on http://localhost:5000"
Set-Location -Path backend
python app.py
