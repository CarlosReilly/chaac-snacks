# GitHub Repository Setup Guide

This guide explains how to set up this project as a GitHub repository after cloning it.

## Prerequisites

1. Git installed on your system
2. A GitHub account
3. This project cloned to your local machine

## Automated Setup Scripts

This project includes automated scripts to help with the GitHub export process:

- `github-export.bat` - Windows batch script for automated Git operations
- `github-export.ps1` - PowerShell script for automated Git operations

## Steps to Set Up GitHub Repository

### Option 1: Using Automated Scripts (Recommended)

1. Create a new repository on GitHub:
   - Go to https://github.com/new
   - Name your repository (e.g., "chaac-snacks")
   - Choose public or private
   - Do NOT initialize with a README, .gitignore, or license

2. Run the automated script:
   - For Windows Command Prompt: Double-click `github-export.bat`
   - For PowerShell: Run `.\github-export.ps1` in PowerShell

3. Follow the on-screen instructions to complete the export

### Option 2: Manual Setup

1. Create a new repository on GitHub:
   - Go to https://github.com/new
   - Name your repository (e.g., "chaac-snacks")
   - Choose public or private
   - Do NOT initialize with a README, .gitignore, or license

2. If you haven't already, clone this project to your local machine:
   ```
   git clone <source-path>
   cd ChaacSnacks
   ```

3. Initialize Git (if not already done):
   ```
   git init
   ```

4. Add all files to Git:
   ```
   git add .
   ```

5. Make the deployment scripts executable (on Unix systems):
   ```
   chmod +x scripts/*.sh
   ```

6. Commit the files:
   ```
   git commit -m "Initial commit: Chaac Snacks e-commerce application"
   ```

7. Add the remote origin (replace with your repository URL):
   ```
   git remote add origin https://github.com/yourusername/your-repo-name.git
   ```

8. Push to GitHub:
   ```
   git branch -M main
   git push -u origin main
   ```

## What's Included in This Repository

- Full e-commerce application with React frontend and Node.js backend
- Product catalog with dehydrated chicken snacks
- Shopping cart functionality
- Admin panel for managing products and API keys
- Payment processing with Stripe and MercadoPago
- Responsive design for all device sizes
- Deployment scripts for various platforms
- Docker configuration for containerized deployment
- Comprehensive documentation

## Post-Push Checklist

After pushing to GitHub, verify:

1. All files are present in the repository
2. No sensitive information (like .env files) has been committed
3. The README.md file displays properly
4. Deployment scripts are included
5. GitHub Actions workflows are set up (if applicable)