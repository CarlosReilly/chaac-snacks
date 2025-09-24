# FULL GIT RESET AND GITHUB EXPORT
Write-Host "FULL GIT RESET AND GITHUB EXPORT" -ForegroundColor Green
Write-Host "===============================" -ForegroundColor Green
Write-Host "This script will completely reset the Git repository and export to GitHub" -ForegroundColor White
Write-Host ""

# Change to the project directory
Set-Location -Path "c:\Users\globe\OneDrive\Desktop\ChaacSnacks\ChaacSnacks"

Write-Host "Current directory: $(Get-Location)" -ForegroundColor White
Write-Host ""

Write-Host "1. FORCING COMPLETE GIT REPOSITORY RESET" -ForegroundColor Yellow
Write-Host "   ====================================" -ForegroundColor Yellow

Write-Host "   a. Removing ALL Git-related files and directories..." -ForegroundColor White
if (Test-Path ".git") {
    Write-Host "      Removing .git directory..." -ForegroundColor White
    Remove-Item -Path ".git" -Recurse -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

Write-Host "   b. Removing any Git configuration files..." -ForegroundColor White
Get-ChildItem -Path "." -Filter ".git*" -Force | Remove-Item -Force -ErrorAction SilentlyContinue

Write-Host "   c. Waiting for file system to settle..." -ForegroundColor White
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "2. VERIFYING GIT INSTALLATION" -ForegroundColor Yellow
Write-Host "   =========================" -ForegroundColor Yellow

Write-Host "   Looking for Git in common installation directories..." -ForegroundColor White

# Try to find and use Git
$GitFound = $false
$GitPaths = @(
    "C:\Program Files\Git\bin\git.exe",
    "C:\Program Files (x86)\Git\bin\git.exe"
)

foreach ($path in $GitPaths) {
    if (Test-Path $path) {
        Write-Host "   Git found at $path" -ForegroundColor Green
        $env:PATH += ";$(Split-Path $path -Parent)"
        $GitFound = $true
        break
    }
}

if (-not $GitFound) {
    try {
        $gitVersion = git --version
        Write-Host "   Git found in PATH" -ForegroundColor Green
        $GitFound = $true
    } catch {
        $GitFound = $false
    }
}

if (-not $GitFound) {
    Write-Host ""
    Write-Host "   ERROR: Git is NOT installed on this system" -ForegroundColor Red
    Write-Host "   ======================================" -ForegroundColor Red
    Write-Host "   Please install Git from https://git-scm.com/" -ForegroundColor White
    Write-Host "   Then run this script again" -ForegroundColor White
    Write-Host ""
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

Write-Host ""
Write-Host "   Git installation verified" -ForegroundColor Green
try {
    & "C:\Program Files\Git\bin\git.exe" --version
} catch {
    git --version
}

Write-Host ""
Write-Host "3. CREATING FRESH GIT REPOSITORY" -ForegroundColor Yellow
Write-Host "   =============================" -ForegroundColor Yellow

Write-Host "   Initializing new Git repository..." -ForegroundColor White
git init

Write-Host "   Configuring Git user..." -ForegroundColor White
git config --local user.email "chaac-snacks@example.com"
git config --local user.name "Chaac Snacks Export"

Write-Host "   Adding ALL files to Git (this may take a moment)..." -ForegroundColor White
git add .

Write-Host "   Verifying files were added..." -ForegroundColor White
$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host ""
    Write-Host "   CRITICAL ERROR: No files detected for commit" -ForegroundColor Red
    Write-Host "   =========================================" -ForegroundColor Red
    Write-Host "   Current directory contents:" -ForegroundColor White
    Get-ChildItem
    Write-Host ""
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

Write-Host ""
Write-Host "4. CREATING INITIAL COMMIT" -ForegroundColor Yellow
Write-Host "   ======================" -ForegroundColor Yellow

Write-Host "   Creating initial commit..." -ForegroundColor White
git commit -m "Initial commit: Complete export of Chaac Snacks e-commerce application"

Write-Host "   Creating and switching to main branch..." -ForegroundColor White
git branch -M main

Write-Host ""
Write-Host "5. VERIFYING REPOSITORY STATUS" -ForegroundColor Yellow
Write-Host "   ==========================" -ForegroundColor Yellow

Write-Host "   Current branch:" -ForegroundColor White
git branch

Write-Host ""
Write-Host "   Latest commit:" -ForegroundColor White
git log --oneline -1

Write-Host ""
Write-Host "   Repository status:" -ForegroundColor White
git status

Write-Host ""
Write-Host "6. EXPORTING TO GITHUB" -ForegroundColor Yellow
Write-Host "   ==================" -ForegroundColor Yellow

Write-Host "   To export to GitHub, you need to:" -ForegroundColor White
Write-Host "   1. Create a new repository at https://github.com/new" -ForegroundColor White
Write-Host "   2. Do NOT initialize with README, .gitignore, or license" -ForegroundColor White
Write-Host "   3. Copy the repository URL" -ForegroundColor White
Write-Host ""
Write-Host "   When ready, enter your GitHub repository URL below:" -ForegroundColor Cyan
Write-Host "   (Format: https://github.com/username/repository.git)" -ForegroundColor White
Write-Host "   Or leave blank to finish setup and push manually later" -ForegroundColor White
Write-Host ""

$githubUrl = Read-Host "GitHub Repository URL (or press Enter to skip)"

if (-not [string]::IsNullOrWhiteSpace($githubUrl)) {
    Write-Host ""
    Write-Host "   Adding remote origin..." -ForegroundColor White
    git remote add origin $githubUrl
    
    Write-Host "   Pushing to GitHub (you may need to authenticate)..." -ForegroundColor White
    git push -u origin main
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "   WARNING: Could not push to GitHub" -ForegroundColor Yellow
        Write-Host "   You may need to authenticate or check your URL" -ForegroundColor White
        Write-Host "   To push manually later, run:" -ForegroundColor White
        Write-Host "   git push -u origin main" -ForegroundColor White
    } else {
        Write-Host ""
        Write-Host "   SUCCESS: Repository pushed to GitHub!" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "FULL GIT RESET AND EXPORT COMPLETED SUCCESSFULLY" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "The Git repository has been completely reset and initialized." -ForegroundColor White
Write-Host ""
Write-Host "To make future updates to GitHub:" -ForegroundColor Cyan
Write-Host "1. Make your changes to files" -ForegroundColor White
Write-Host "2. Run these commands:" -ForegroundColor White
Write-Host "   git add ." -ForegroundColor White
Write-Host "   git commit -m `"Description of your changes`"" -ForegroundColor White
Write-Host "   git push" -ForegroundColor White
Write-Host ""
Write-Host "Your repository is now ready for use!" -ForegroundColor Green
Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")