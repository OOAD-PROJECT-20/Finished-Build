@echo off
echo 🚀 Starting Kodikara Enterprises Deployment...

REM Check if git is initialized
if not exist ".git" (
    echo 📦 Initializing Git repository...
    git init
    git add .
    git commit -m "Initial commit - Ready for deployment"
)

REM Check git status
echo 📊 Checking Git status...
git status

REM Add all changes
echo ➕ Adding all changes...
git add .

REM Commit changes
echo 💾 Committing changes...
git commit -m "Deploy: Production ready version"

REM Push to GitHub (if remote exists)
git remote get-url origin >nul 2>&1
if %errorlevel% equ 0 (
    echo 📤 Pushing to GitHub...
    git push origin main
) else (
    echo ⚠️  No GitHub remote found. Please add your GitHub repository:
    echo    git remote add origin https://github.com/yourusername/your-repo.git
    echo    git push -u origin main
)

echo ✅ Deployment preparation complete!
echo.
echo 🌐 Next steps:
echo 1. Frontend: Deploy to Vercel or Netlify
echo 2. Backend: Deploy to Railway or Heroku
echo 3. See deploy.md for detailed instructions

pause
