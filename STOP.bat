@echo off
echo Stopping Wheat-Mill Development Servers...
powershell -ExecutionPolicy Bypass -File "%~dp0stop_dev.ps1"
pause
