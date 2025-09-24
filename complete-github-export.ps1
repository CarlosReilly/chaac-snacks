# Complete GitHub Export Script for Chaac Snacks
Write-Host "Complete GitHub Export Script for Chaac Snacks" -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green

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
Write-Host "2. Setting up Git repository..." -ForegroundColor Yellow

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
Write-Host "3. Repository setup complete!" -ForegroundColor Green
Write-Host "   Current branch:" -ForegroundColor White
git branch
Write-Host ""
Write-Host "   Current commit:" -ForegroundColor White
git log --oneline -1
Write-Host ""

Write-Host "4. Adding remote origin and pushing to GitHub..." -ForegroundColor Yellow
Write-Host "   Please enter your GitHub repository URL:" -ForegroundColor Cyan
Write-Host "   (Format: https://github.com/yourusername/your-repo-name.git)" -ForegroundColor White
$githubUrl = Read-Host "GitHub URL"

if ([string]::IsNullOrWhiteSpace($githubUrl)) {
    Write-Host "   ERROR: No GitHub URL provided" -ForegroundColor Red
    Write-Host "   You can manually add the remote later with:" -ForegroundColor Yellow
    Write-Host "   git remote add origin <your-github-repository-url>" -ForegroundColor White
    Write-Host "   git push -u origin main" -ForegroundColor White
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

Write-Host "   Adding remote origin..." -ForegroundColor Yellow
git remote add origin $githubUrl

Write-Host "   Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -ne 0) {
    Write-Host "   ERROR: Failed to push to GitHub" -ForegroundColor Red
    Write-Host "   You may need to authenticate with GitHub" -ForegroundColor Yellow
    Write-Host "   Try running:" -ForegroundColor White
    Write-Host "   git push -u origin main" -ForegroundColor White
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
} else {
    Write-Host "   SUCCESS: Repository pushed to GitHub!" -ForegroundColor Green
}

Write-Host ""
Write-Host "COMPLETE GITHUB EXPORT SUCCESSFUL!" -ForegroundColor Green
Write-Host "=================================" -ForegroundColor Green
Write-Host "Your Chaac Snacks project has been successfully exported to GitHub." -ForegroundColor White
Write-Host "Repository URL: $githubUrl" -ForegroundColor White
Write-Host ""
Write-Host "To make future updates:" -ForegroundColor Cyan
Write-Host "1. Make your changes" -ForegroundColor White
Write-Host "2. git add ." -ForegroundColor White
Write-Host "3. git commit -m `"Description of changes`"" -ForegroundColor White
Write-Host "4. git push" -ForegroundColor White
Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")