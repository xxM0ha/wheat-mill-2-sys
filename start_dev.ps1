# Wheat-Mill Development Server Startup Script
# This script starts both backend (Django) and frontend (Vite) servers

Write-Host "Starting Wheat-Mill Development Servers..." -ForegroundColor Green

# Check if ports are available
$backendPort = 8888
$frontendPort = 5173

$backendInUse = Get-NetTCPConnection -LocalPort $backendPort -ErrorAction SilentlyContinue
$frontendInUse = Get-NetTCPConnection -LocalPort $frontendPort -ErrorAction SilentlyContinue

if ($backendInUse) {
    Write-Host "WARNING: Port $backendPort is already in use!" -ForegroundColor Yellow
    Write-Host "Backend may already be running or another service is using this port." -ForegroundColor Yellow
}

if ($frontendInUse) {
    Write-Host "WARNING: Port $frontendPort is already in use!" -ForegroundColor Yellow
    Write-Host "Frontend may already be running or another service is using this port." -ForegroundColor Yellow
}

# Start Backend (Django)
Write-Host "`nStarting Django backend on port $backendPort..." -ForegroundColor Cyan
$backendPath = Join-Path $PSScriptRoot "backend"
$venvActivate = Join-Path $backendPath "venv\Scripts\Activate.ps1"

if (Test-Path $venvActivate) {
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; & '$venvActivate'; python manage.py runserver $backendPort" -WindowStyle Normal
    Write-Host "Backend started in new window" -ForegroundColor Green
} else {
    Write-Host "ERROR: Virtual environment not found! Please run setup first." -ForegroundColor Red
    Write-Host "Run: cd backend; python -m venv venv; .\venv\Scripts\activate; pip install -r requirements.txt" -ForegroundColor Yellow
    exit 1
}

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start Frontend (Vite)
Write-Host "`nStarting Vite frontend on port $frontendPort..." -ForegroundColor Cyan
$frontendPath = Join-Path $PSScriptRoot "frontend"

if (Test-Path (Join-Path $frontendPath "node_modules")) {
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; npm run dev" -WindowStyle Normal
    Write-Host "Frontend started in new window" -ForegroundColor Green
} else {
    Write-Host "ERROR: Node modules not found! Please run setup first." -ForegroundColor Red
    Write-Host "Run: cd frontend; npm install" -ForegroundColor Yellow
    exit 1
}

# Wait for servers to be ready
Write-Host "`nWaiting for servers to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Open browser
Write-Host "`nOpening browser..." -ForegroundColor Cyan
Start-Process "http://localhost:$frontendPort"

Write-Host "`nWheat-Mill is now running!" -ForegroundColor Green
Write-Host "   Backend:  http://127.0.0.1:$backendPort" -ForegroundColor White
Write-Host "   Frontend: http://localhost:$frontendPort" -ForegroundColor White
Write-Host "`nTo stop the servers, close the PowerShell windows or use Task Manager" -ForegroundColor Yellow
