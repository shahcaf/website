# Setup.ps1 - Complete project setup script
Write-Host "🚀 Setting up Website Testing Simulator..." -ForegroundColor Cyan

# Check for Node.js and npm
$nodeVersion = (node -v) -replace '^v',''
$npmVersion = npm -v

if (-not $nodeVersion) {
    Write-Host "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Using Node.js v$nodeVersion and npm v$npmVersion" -ForegroundColor Green

# Clean up any previous installations
Write-Host "🧹 Cleaning up previous installations..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Remove-Item -Recurse -Force node_modules
}
if (Test-Path "package-lock.json") {
    Remove-Item package-lock.json
}

# Install all dependencies
Write-Host "📦 Installing project dependencies..." -ForegroundColor Cyan
npm install --legacy-peer-deps

# Install TypeScript and related types
Write-Host "🔧 Setting up TypeScript..." -ForegroundColor Cyan
npm install --save-dev typescript @types/node @types/react @types/react-dom @typescript-eslint/parser @typescript-eslint/eslint-plugin

# Install Vite and React dependencies
Write-Host "⚡ Installing Vite and React..." -ForegroundColor Cyan
npm install --save-dev vite @vitejs/plugin-react vite-tsconfig-paths

# Install Tailwind CSS and related dependencies
Write-Host "🎨 Setting up Tailwind CSS..." -ForegroundColor Cyan
npm install --save-dev tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install additional React dependencies
Write-Host "⚛️  Installing React dependencies..." -ForegroundColor Cyan
npm install react react-dom react-icons react-json-view
npm install --save-dev @emotion/react @emotion/babel-plugin

# Fix any permission issues
Write-Host "🔒 Fixing permissions..." -ForegroundColor Cyan
if ($IsWindows) {
    icacls . /grant "%USERNAME%:(OI)(CI)F" /T
}

Write-Host ""
Write-Host "✨ Setup complete! ✨" -ForegroundColor Green
Write-Host ""
Write-Host "To start the development server, run:" -ForegroundColor Cyan
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Then open http://localhost:3000 in your browser" -ForegroundColor Cyan
Write-Host ""

# Start the development server
$startDev = Read-Host "Would you like to start the development server now? (y/n)"
if ($startDev -eq 'y') {
    npm run dev
}
