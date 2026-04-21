# Wheat-Mill Development Server Stop Script
# This script stops both backend and frontend servers

Write-Host "Stopping Wheat-Mill Development Servers..." -ForegroundColor Red

# Find and kill Django process (port 8888)
$backendProcesses = Get-NetTCPConnection -LocalPort 8888 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($backendProcesses) {
    foreach ($pid in $backendProcesses) {
        $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
        if ($process) {
            Write-Host "Stopping backend process: $($process.Name) (PID: $pid)" -ForegroundColor Yellow
            Stop-Process -Id $pid -Force
        }
    }
    Write-Host "Backend stopped" -ForegroundColor Green
} else {
    Write-Host "No backend process found on port 8888" -ForegroundColor Gray
}

# Find and kill Vite process (port 5173)
$frontendProcesses = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($frontendProcesses) {
    foreach ($pid in $frontendProcesses) {
        $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
        if ($process) {
            Write-Host "Stopping frontend process: $($process.Name) (PID: $pid)" -ForegroundColor Yellow
            Stop-Process -Id $pid -Force
        }
    }
    Write-Host "Frontend stopped" -ForegroundColor Green
} else {
    Write-Host "No frontend process found on port 5173" -ForegroundColor Gray
}

Write-Host "`nAll servers stopped!" -ForegroundColor Green
