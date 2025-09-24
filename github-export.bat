@echo off
echo GitHub Export Script for Chaac Snacks
echo ===================================

REM Change to the project directory
cd /d "c:\Users\globe\OneDrive\Desktop\ChaacSnacks\ChaacSnacks"

echo Checking if Git is installed...
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo Git not found in PATH. Checking common installation directories...
    
    if exist "C:\Program Files\Git\bin\git.exe" (
        echo Git found in Program Files. Adding to PATH...
        set PATH=%PATH%;"C:\Program Files\Git\bin"
    ) else if exist "C:\Program Files (x86)\Git\bin\git.exe" (
        echo Git found in Program Files (x86). Adding to PATH...
        set PATH=%PATH%;"C:\Program Files (x86)\Git\bin"
    ) else (
        echo Error: Git is not installed.
        echo Please install Git from https://git-scm.com/ and run this script again.
        pause
        exit /b 1
    )
)

echo Git is installed. Checking repository status...

REM Check if .git directory exists
if exist ".git" (
    echo .git directory found. Removing existing Git repository...
    rd /s /q ".git"
)

echo Initializing new Git repository...
git init

echo Configuring Git user (using default placeholder - change if needed)...
git config --local user.email "chaac-snacks@example.com"
git config --local user.name "Chaac Snacks Export"

echo Adding all files to Git...
git add .

echo Checking if there are files to commit...
git status --porcelain > temp_status.txt
set /p status_check=<temp_status.txt
del temp_status.txt

if "%status_check%"=="" (
    echo No files to commit. This is unexpected. Please check your directory.
    pause
    exit /b 1
)

echo Committing changes...
git commit -m "Initial commit: Complete project export of Chaac Snacks e-commerce application"

echo Creating main branch...
git branch -M main

echo Current repository status:
git status

echo.
echo Instructions:
echo 1. Create a new repository on GitHub at https://github.com/new
echo 2. Do NOT initialize with a README, .gitignore, or license
echo 3. Copy the repository URL
echo 4. Add the remote origin with: git remote add origin ^<repository-url^>
echo 5. Push to GitHub with: git push -u origin main
echo.

echo When you're ready to push to GitHub, run these commands:
echo git remote add origin ^<your-github-repository-url^>
echo git push -u origin main

echo.
echo Export preparation complete!
pause