#!/bin/bash

# PitchForge — GitHub setup script
# Run this from inside the pitchforge/ folder

set -e

echo ""
echo "⚡ PitchForge GitHub Setup"
echo "--------------------------"

# Check git is installed
if ! command -v git &> /dev/null; then
  echo "❌ Git not found. Install it from https://git-scm.com"
  exit 1
fi

# Check GitHub CLI is installed
if ! command -v gh &> /dev/null; then
  echo ""
  echo "GitHub CLI (gh) is not installed."
  echo "Install it first:"
  echo ""
  echo "  Mac:     brew install gh"
  echo "  Windows: winget install GitHub.cli"
  echo "  Linux:   https://github.com/cli/cli#installation"
  echo ""
  echo "Then run this script again."
  exit 1
fi

# Auth check
if ! gh auth status &> /dev/null; then
  echo ""
  echo "You need to log in to GitHub first. Running: gh auth login"
  gh auth login
fi

# Init git if needed
if [ ! -d ".git" ]; then
  git init
  echo "✓ Git initialized"
fi

# Create .env.local reminder
if [ ! -f ".env.local" ]; then
  cp .env.example .env.local
  echo ""
  echo "⚠️  Created .env.local — open it and add your ANTHROPIC_API_KEY before running locally."
  echo ""
fi

# Stage all files
git add .
git commit -m "Initial commit — PitchForge AI cold email generator" 2>/dev/null || echo "✓ Nothing new to commit"

# Create GitHub repo and push
echo ""
echo "Creating GitHub repository..."
gh repo create pitchforge \
  --public \
  --source=. \
  --remote=origin \
  --push \
  --description "⚡ AI-powered cold email generator built with Next.js + Claude"

echo ""
echo "✅ Done! Your repo is live."
echo ""

# Print the repo URL
REPO_URL=$(gh repo view --json url -q .url 2>/dev/null || echo "https://github.com/YOUR_USERNAME/pitchforge")
echo "  GitHub:  $REPO_URL"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  Next: Deploy to Vercel"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "  1. Go to https://vercel.com/new"
echo "  2. Import your pitchforge repo from GitHub"
echo "  3. Add environment variable:"
echo "       ANTHROPIC_API_KEY = sk-ant-..."
echo "  4. Click Deploy"
echo ""
echo "  Your app will be live at https://pitchforge.vercel.app"
echo ""
