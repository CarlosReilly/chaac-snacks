@echo off
setlocal enabledelayedexpansion

echo FULL GIT RESET AND GITHUB EXPORT
echo ================================
echo This script will completely reset the Git repository and export to GitHub
echo.

REM Change to the project directory
cd /d "c:\Users\globe\OneDrive\Desktop\ChaacSnacks\ChaacSnacks"

echo Current directory: %cd%
echo.

echo 1. FORCING COMPLETE GIT REPOSITORY RESET
echo    ====================================

echo    a. Removing ALL Git-related files and directories...
if exist ".git" (
    echo       Removing .git directory...
    rd /s /q ".git" 2>nul
    timeout /t 2 /nobreak >nul
)

echo    b. Removing any Git configuration files...
del /f /q ".git*" 2>nul

echo    c. Waiting for file system to settle...
timeout /t 3 /nobreak >nul

echo.
echo 2. VERIFYING GIT INSTALLATION
echo    =========================

echo    Looking for Git in common installation directories...

REM Try to find and use Git
set GIT_FOUND=0

if exist "C:\Program Files\Git\bin\git.exe" (
    echo    Git found in Program Files
    set "GIT_PATH=C:\Program Files\Git\bin\git.exe"
    set GIT_FOUND=1
    set "PATH=%PATH%;C:\Program Files\Git\bin"
) else if exist "C:\Program Files (x86)\Git\bin\git.exe" (
    echo    Git found in Program Files (x86)
    set "GIT_PATH=C:\Program Files (x86)\Git\bin\git.exe"
    set GIT_FOUND=1
    set "PATH=%PATH%;C:\Program Files (x86)\Git\bin"
)

if !GIT_FOUND! equ 0 (
    where git >nul 2>&1
    if !errorlevel! equ 0 (
        echo    Git found in PATH
        set GIT_FOUND=1
    )
)

if !GIT_FOUND! equ 0 (
    echo.
    echo    ERROR: Git is NOT installed on this system
    echo    ======================================
    echo    Please install Git from https://git-scm.com/
    echo    Then run this script again
    echo.
    pause
    exit /b 1
)

echo.
echo    Git installation verified
"C:\Program Files\Git\bin\git.exe" --version 2>nul || git --version

echo.
echo 3. CREATING FRESH GIT REPOSITORY
echo    =============================

echo    Initializing new Git repository...
git init

echo    Configuring Git user...
git config --local user.email "chaac-snacks@example.com"
git config --local user.name "Chaac Snacks Export"

echo    Adding ALL files to Git (this may take a moment)...
git add .

echo    Verifying files were added...
git status --porcelain > temp_status.txt
set /p status_check=<temp_status.txt
del temp_status.txt

if "%status_check%"=="" (
    echo.
    echo    CRITICAL ERROR: No files detected for commit
    echo    =========================================
    echo    Current directory contents:
    dir
    echo.
    pause
    exit /b 1
)

echo.
echo 4. CREATING INITIAL COMMIT
echo    ======================

echo    Creating initial commit...
git commit -m "Initial commit: Complete export of Chaac Snacks e-commerce application"

echo    Creating and switching to main branch...
git branch -M main

echo.
echo 5. VERIFYING REPOSITORY STATUS
echo    ==========================

echo    Current branch:
git branch

echo.
echo    Latest commit:
git log --oneline -1

echo.
echo    Repository status:
git status

echo.
echo 6. EXPORTING TO GITHUB
echo    ==================

echo    To export to GitHub, you need to:
echo    1. Create a new repository at https://github.com/new
echo    2. Do NOT initialize with README, .gitignore, or license
echo    3. Copy the repository URL
echo.
echo    When ready, enter your GitHub repository URL below:
echo    (Format: https://github.com/username/repository.git)
echo    Or leave blank to finish setup and push manually later
echo.

set /p github_url="GitHub Repository URL (or press Enter to skip): "

if NOT "%github_url%"=="" (
    echo.
    echo    Adding remote origin...
    git remote add origin %github_url%
    
    echo    Pushing to GitHub (you may need to authenticate)...
    git push -u origin main
    
    if !errorlevel! neq 0 (
        echo.
        echo    WARNING: Could not push to GitHub
        echo    You may need to authenticate or check your URL
        echo    To push manually later, run:
        echo    git push -u origin main
    ) else (
        echo.
        echo    SUCCESS: Repository pushed to GitHub!
    )
)

echo.
echo ================================================
echo FULL GIT RESET AND EXPORT COMPLETED SUCCESSFULLY
echo ================================================
echo.
echo The Git repository has been completely reset and initialized.
echo.
echo To make future updates to GitHub:
echo 1. Make your changes to files
echo 2. Run these commands:
echo    git add .
echo    git commit -m "Description of your changes"
echo    git push
echo.
echo Your repository is now ready for use!
echo.
pause