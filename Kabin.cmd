@echo off
cd /d "%~dp0"
if exist ".vton\Scripts\python.exe" (
    ".vton\Scripts\python.exe" kabin.py pc
) else (
    py -3.12 kabin.py pc
)
if errorlevel 1 pause
