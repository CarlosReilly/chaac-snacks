# Git Repository Diagnostic Script for Chaac Snacks
Write-Host "Git Repository Diagnostic Script for Chaac Snacks" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

# Change to the project directory
Set-Location -Path "c:\Users\globe\OneDrive\Desktop\ChaacSnacks\ChaacSnacks"

Write-Host "Current directory: $(Get-Location)" -ForegroundColor White
Write-Host ""

Write-Host "1. Checking if Git is installed..." -ForegroundColor Yellow

# Function to check if Git is available
function Test-GitInstalled {
    try {
        $gitVersion = git --version
        Write-Host "   SUCCESS: Git is installed and accessible" -ForegroundColor Green
        Write-Host "   $($gitVersion)" -ForegroundColor White
        return $true
    } catch {
        Write-Host "   ERROR: Git is not installed or not in PATH" -ForegroundColor Red
        Write-Host "   Looking for Git in common installation directories..." -ForegroundColor Yellow
        
        # Check common installation paths
        $commonPaths = @(
            "C:\Program Files\Git\bin\git.exe",
            "C:\Program Files (x86)\Git\bin\git.exe"
        )
        
        foreach ($path in $commonPaths) {
            if (Test-Path $path) {
                Write-Host "   Git found at $path" -ForegroundColor Green
                # Add to PATH for current session
                $env:PATH += ";$(Split-Path $path -Parent)"
                
                # Test again
                try {
                    $gitVersion = git --version
                    Write-Host "   SUCCESS: Git is now accessible" -ForegroundColor Green
                    Write-Host "   $($gitVersion)" -ForegroundColor White
                    return $true
                } catch {
                    Write-Host "   ERROR: Still cannot find Git executable" -ForegroundColor Red
                    return $false
                }
            }
        }
        
        Write-Host "   ERROR: Git is not installed. Please install Git from https://git-scm.com/" -ForegroundColor Red
        return $false
    }
}

if (-not (Test-GitInstalled)) {
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

Write-Host ""
Write-Host "2. Checking for .git directory..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Write-Host "   FOUND: .git directory exists" -ForegroundColor Green
    Write-Host "   Contents of .git directory:" -ForegroundColor White
    Get-ChildItem -Path ".git" -Force
} else {
    Write-Host "   NOT FOUND: .git directory does not exist" -ForegroundColor Red
}

Write-Host ""
Write-Host "3. Checking Git status..." -ForegroundColor Yellow
try {
    $status = git status
    Write-Host "   SUCCESS: This is a Git repository" -ForegroundColor Green
} catch {
    Write-Host "   ERROR: Not a Git repository" -ForegroundColor Red
}

Write-Host ""
Write-Host "4. Creating a comprehensive fix..." -ForegroundColor Yellow

# Remove any existing Git repository
if (Test-Path ".git") {
    Write-Host "   Removing existing Git repository..." -ForegroundColor Yellow
    Remove-Item -Path ".git" -Recurse -Force -ErrorAction SilentlyContinue
    if (Test-Path ".git") {
        Write-Host "   WARNING: Could not fully remove .git directory" -ForegroundColor Yellow
    } else {
        Write-Host "   SUCCESS: .git directory removed" -ForegroundColor Green
    }
}

Write-Host "   Initializing new Git repository..." -ForegroundColor Yellow
git init

Write-Host "   Configuring Git user..." -ForegroundColor Yellow
git config --local user.email "chaac-snacks@example.com"
git config --local user.name "Chaac Snacks Export"

Write-Host "   Adding all files to Git..." -ForegroundColor Yellow
git add .

Write-Host "   Checking if there are files to commit..." -ForegroundColor Yellow
$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "   ERROR: No files to commit. This is unexpected." -ForegroundColor Red
    Write-Host "   Listing current directory contents:" -ForegroundColor White
    Get-ChildItem
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
} else {
    Write-Host "   SUCCESS: Files found to commit" -ForegroundColor Green
}

Write-Host "   Committing changes..." -ForegroundColor Yellow
git commit -m "Initial commit: Complete project export of Chaac Snacks e-commerce application"

Write-Host "   Creating and switching to main branch..." -ForegroundColor Yellow
git branch -M main

Write-Host ""
Write-Host "5. Final verification..." -ForegroundColor Yellow
Write-Host "   Current branch:" -ForegroundColor White
git branch

Write-Host "   Current commit:" -ForegroundColor White
git log --oneline -1

Write-Host "   Repository status:" -ForegroundColor White
git status

Write-Host ""
Write-Host "DIAGNOSTIC COMPLETE" -ForegroundColor Green
Write-Host "===================" -ForegroundColor Green
Write-Host "The Git repository should now be properly initialized." -ForegroundColor White
Write-Host "You can now run:" -ForegroundColor Cyan
Write-Host "   git remote add origin <your-github-repository-url>" -ForegroundColor White
Write-Host "   git push -u origin main" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")