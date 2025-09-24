@echo off
echo Checking Git Installation
echo ========================

echo Looking for Git in common installation paths...

if exist "C:\Program Files\Git\bin\git.exe" (
    echo Git found in Program Files
    set GIT_PATH="C:\Program Files\Git\bin\git.exe"
    goto :found
)

if exist "C:\Program Files (x86)\Git\bin\git.exe" (
    echo Git found in Program Files (x86)
    set GIT_PATH="C:\Program Files (x86)\Git\bin\git.exe"
    goto :found
)

where git >nul 2>&1
if %errorlevel% equ 0 (
    echo Git found in PATH
    goto :found
)

echo.
echo Git not found. Please install Git from https://git-scm.com/
echo After installation, run github-export.bat again
echo.
pause
exit /b 1

:found
echo.
echo Git is installed and ready to use!
echo You can now run github-export.bat to export your project to GitHub
echo.
pause