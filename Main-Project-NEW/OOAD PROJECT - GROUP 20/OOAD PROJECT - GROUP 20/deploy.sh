#!/bin/bash

echo "🚀 Starting Kodikara Enterprises Deployment..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit - Ready for deployment"
fi

# Check git status
echo "📊 Checking Git status..."
git status

# Add all changes
echo "➕ Adding all changes..."
git add .

# Commit changes
echo "💾 Committing changes..."
git commit -m "Deploy: Production ready version"

# Push to GitHub (if remote exists)
if git remote get-url origin > /dev/null 2>&1; then
    echo "📤 Pushing to GitHub..."
    git push origin main
else
    echo "⚠️  No GitHub remote found. Please add your GitHub repository:"
    echo "   git remote add origin https://github.com/yourusername/your-repo.git"
    echo "   git push -u origin main"
fi

echo "✅ Deployment preparation complete!"
echo ""
echo "🌐 Next steps:"
echo "1. Frontend: Deploy to Vercel or Netlify"
echo "2. Backend: Deploy to Railway or Heroku"
echo "3. See deploy.md for detailed instructions"
