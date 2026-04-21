# Wheat-Mill Project Setup Script
# Run this script once to set up the development environment

Write-Host "🌾 Wheat-Mill Project Setup" -ForegroundColor Green
Write-Host "============================`n" -ForegroundColor Green

# Check Python installation
Write-Host "🐍 Checking Python installation..." -ForegroundColor Cyan
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✅ Found: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python not found! Please install Python 3.8+ from python.org" -ForegroundColor Red
    exit 1
}

# Check Node.js installation
Write-Host "`n📦 Checking Node.js installation..." -ForegroundColor Cyan
try {
    $nodeVersion = node --version 2>&1
    Write-Host "✅ Found Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js not found! Please install Node.js 16+ from nodejs.org" -ForegroundColor Red
    exit 1
}

# Setup Backend
Write-Host "`n📦 Setting up Django Backend..." -ForegroundColor Cyan
$backendPath = Join-Path $PSScriptRoot "backend"
Set-Location $backendPath

# Create virtual environment
if (!(Test-Path "venv")) {
    Write-Host "Creating Python virtual environment..." -ForegroundColor Yellow
    python -m venv venv
    Write-Host "✅ Virtual environment created" -ForegroundColor Green
} else {
    Write-Host "✅ Virtual environment already exists" -ForegroundColor Green
}

# Activate and install dependencies
Write-Host "Installing Python dependencies..." -ForegroundColor Yellow
& ".\venv\Scripts\Activate.ps1"
pip install -r requirements.txt
Write-Host "✅ Python dependencies installed" -ForegroundColor Green

# Run migrations
Write-Host "Running database migrations..." -ForegroundColor Yellow
python manage.py migrate
Write-Host "✅ Database migrations completed" -ForegroundColor Green

# Setup Frontend
Write-Host "`n⚛️  Setting up React Frontend..." -ForegroundColor Cyan
$frontendPath = Join-Path $PSScriptRoot "frontend"
Set-Location $frontendPath

# Install npm dependencies
Write-Host "Installing npm dependencies (this may take a few minutes)..." -ForegroundColor Yellow
npm install
Write-Host "✅ npm dependencies installed" -ForegroundColor Green

# Return to root
Set-Location $PSScriptRoot

Write-Host "`n✨ Setup Complete!" -ForegroundColor Green
Write-Host "============================`n" -ForegroundColor Green
Write-Host "To start the development servers, run:" -ForegroundColor White
Write-Host "  .\start_dev.ps1" -ForegroundColor Cyan
Write-Host "`nTo stop the servers, run:" -ForegroundColor White
Write-Host "  .\stop_dev.ps1" -ForegroundColor Cyan
Write-Host "`nThe application will be available at:" -ForegroundColor White
Write-Host "  http://localhost:5173" -ForegroundColor Cyan
