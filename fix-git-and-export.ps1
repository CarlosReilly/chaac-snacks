# GitHub Export Fix Script for Chaac Snacks
Write-Host "GitHub Export Fix Script for Chaac Snacks" -ForegroundColor Green
Write-Host "=======================================" -ForegroundColor Green

# Change to the project directory
Set-Location -Path "c:\Users\globe\OneDrive\Desktop\ChaacSnacks\ChaacSnacks"

Write-Host "Checking if Git is installed..." -ForegroundColor Yellow

# Function to check if Git is available
function Test-GitInstalled {
    try {
        $gitVersion = git --version
        Write-Host "Git is installed: $gitVersion" -ForegroundColor Green
        return $true
    } catch {
        # Check common installation paths
        $commonPaths = @(
            "C:\Program Files\Git\bin\git.exe",
            "C:\Program Files (x86)\Git\bin\git.exe"
        )
        
        foreach ($path in $commonPaths) {
            if (Test-Path $path) {
                Write-Host "Git found at $path" -ForegroundColor Green
                # Add to PATH for current session
                $env:PATH += ";$(Split-Path $path -Parent)"
                return $true
            }
        }
        
        Write-Host "Error: Git is not installed or not in PATH." -ForegroundColor Red
        Write-Host "Please install Git from https://git-scm.com/ and run this script again." -ForegroundColor Yellow
        return $false
    }
}

if (-not (Test-GitInstalled)) {
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

Write-Host "Checking repository status..." -ForegroundColor Yellow

# Remove any existing Git repository
if (Test-Path ".git") {
    Write-Host "Removing existing Git repository..." -ForegroundColor Yellow
    Remove-Item -Path ".git" -Recurse -Force -ErrorAction SilentlyContinue
}

Write-Host "Initializing new Git repository..." -ForegroundColor Yellow
git init

Write-Host "Configuring Git user (using default placeholder - change if needed)..." -ForegroundColor Yellow
git config --local user.email "chaac-snacks@example.com"
git config --local user.name "Chaac Snacks Export"

Write-Host "Adding all files to Git..." -ForegroundColor Yellow
git add .

Write-Host "Checking if there are files to commit..." -ForegroundColor Yellow
$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "No files to commit. This is unexpected. Please check your directory." -ForegroundColor Red
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit 1
}

Write-Host "Committing changes..." -ForegroundColor Yellow
git commit -m "Initial commit: Complete project export of Chaac Snacks e-commerce application"

Write-Host "Creating main branch..." -ForegroundColor Yellow
git branch -M main

Write-Host "Current repository status:" -ForegroundColor Yellow
git status

Write-Host ""
Write-Host "Repository has been initialized with a commit on the main branch." -ForegroundColor Green
Write-Host ""
Write-Host "To push to GitHub:" -ForegroundColor Cyan
Write-Host "1. Create a new repository on GitHub at https://github.com/new" -ForegroundColor White
Write-Host "2. Do NOT initialize with a README, .gitignore, or license" -ForegroundColor White
Write-Host "3. Copy the repository URL" -ForegroundColor White
Write-Host "4. Add the remote origin with: git remote add origin <repository-url>" -ForegroundColor White
Write-Host "5. Push to GitHub with: git push -u origin main" -ForegroundColor White
Write-Host ""
Write-Host "Example commands:" -ForegroundColor Cyan
Write-Host "git remote add origin https://github.com/yourusername/your-repo-name.git" -ForegroundColor White
Write-Host "git push -u origin main" -ForegroundColor White
Write-Host ""

Write-Host "Export preparation complete!" -ForegroundColor Green
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")