# Run PowerShell as Administrator and execute this script
# This script will set the execution policy and install required tools

# Set execution policy to allow local scripts
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force

# Install Node.js if not already installed
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "Node.js not found. Installing Node.js..."
    winget install OpenJS.NodeJS.LTS
}

# Install Git if not already installed
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git not found. Installing Git..."
    winget install Git.Git
}

Write-Host "Setup complete! Please restart your terminal and run 'npm install' in both client and server directories."
