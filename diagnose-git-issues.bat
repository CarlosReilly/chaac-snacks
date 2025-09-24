@echo off
setlocal enabledelayedexpansion

echo Git Repository Diagnostic Script for Chaac Snacks
echo ================================================

REM Change to the project directory
cd /d "c:\Users\globe\OneDrive\Desktop\ChaacSnacks\ChaacSnacks"

echo Current directory: %cd%
echo.

echo 1. Checking if Git is installed...
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo    ERROR: Git is not installed or not in PATH
    echo    Looking for Git in common installation directories...
    
    if exist "C:\Program Files\Git\bin\git.exe" (
        echo    Git found in Program Files. Adding to PATH...
        set "PATH=%PATH%;C:\Program Files\Git\bin"
        echo    PATH updated. Testing Git again...
        where git >nul 2>&1
        if !errorlevel! neq 0 (
            echo    ERROR: Still cannot find Git executable
            pause
            exit /b 1
        ) else (
            echo    SUCCESS: Git is now accessible
        )
    ) else if exist "C:\Program Files (x86)\Git\bin\git.exe" (
        echo    Git found in Program Files (x86). Adding to PATH...
        set "PATH=%PATH%;C:\Program Files (x86)\Git\bin"
        echo    PATH updated. Testing Git again...
        where git >nul 2>&1
        if !errorlevel! neq 0 (
            echo    ERROR: Still cannot find Git executable
            pause
            exit /b 1
        ) else (
            echo    SUCCESS: Git is now accessible
        )
    ) else (
        echo    ERROR: Git is not installed. Please install Git from https://git-scm.com/
        pause
        exit /b 1
    )
) else (
    echo    SUCCESS: Git is installed and accessible
    git --version
)

echo.
echo 2. Checking for .git directory...
if exist ".git" (
    echo    FOUND: .git directory exists
    echo    Contents of .git directory:
    dir .git
) else (
    echo    NOT FOUND: .git directory does not exist
)

echo.
echo 3. Checking Git status...
git status 2>nul
if %errorlevel% neq 0 (
    echo    ERROR: Not a Git repository
) else (
    echo    SUCCESS: This is a Git repository
)

echo.
echo 4. Creating a comprehensive fix...
echo.

REM Remove any existing Git repository
if exist ".git" (
    echo    Removing existing Git repository...
    rd /s /q ".git" 2>nul
    if exist ".git" (
        echo    WARNING: Could not fully remove .git directory
    ) else (
        echo    SUCCESS: .git directory removed
    )
)

echo    Initializing new Git repository...
git init

echo    Configuring Git user...
git config --local user.email "chaac-snacks@example.com"
git config --local user.name "Chaac Snacks Export"

echo    Adding all files to Git...
git add .

echo    Checking if there are files to commit...
git status --porcelain > temp_status.txt
set /p status_check=<temp_status.txt
del temp_status.txt

if "%status_check%"=="" (
    echo    ERROR: No files to commit. This is unexpected.
    echo    Listing current directory contents:
    dir
    pause
    exit /b 1
) else (
    echo    SUCCESS: Files found to commit
)

echo    Committing changes...
git commit -m "Initial commit: Complete project export of Chaac Snacks e-commerce application"

echo    Creating and switching to main branch...
git branch -M main

echo.
echo 5. Final verification...
echo    Current branch:
git branch

echo    Current commit:
git log --oneline -1

echo    Repository status:
git status

echo.
echo DIAGNOSTIC COMPLETE
echo ===================
echo The Git repository should now be properly initialized.
echo You can now run:
echo    git remote add origin ^<your-github-repository-url^>
echo    git push -u origin main
echo.
pause