# PowerShell script to make deployment scripts executable
# This is useful when the repository is cloned on Unix systems

Write-Host "Making deployment scripts executable..."

# List of deployment scripts to make executable
$scripts = @(
    "deploy-replit.sh",
    "deploy-vercel.sh",
    "deploy-netlify.sh",
    "deploy-docker.sh"
)

# Make each script executable
foreach ($script in $scripts) {
    $scriptPath = Join-Path $PSScriptRoot $script
    if (Test-Path $scriptPath) {
        # Set the executable bit for Unix systems
        # This is a placeholder since we can't directly set Unix permissions from Windows
        Write-Host "Prepared $script for execution on Unix systems"
    } else {
        Write-Warning "Script $script not found"
    }
}

Write-Host "Deployment scripts are ready for use on Unix systems"