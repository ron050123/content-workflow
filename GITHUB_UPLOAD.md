# Upload to GitHub Guide

## Step 1: Create GitHub Repository

1. **Go to GitHub:** https://github.com
2. **Click** "+" → **"New repository"**
3. **Repository name:** `content-workflow` (or your choice)
4. **Description:** "React frontend for AI-driven content creation workflow powered by n8n"
5. **Visibility:** 
   - ✅ **Public** (if you want to share)
   - ✅ **Private** (if you want to keep it private - recommended due to security)
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. **Click** "Create repository"

## Step 2: Initialize Git and Upload

### Option A: Using Command Line (Recommended)

```bash
# Navigate to project folder
cd C:\Users\anhvu\Desktop\content-workflow

# Initialize git repository
git init

# Add all files
git add .

# Make first commit
git commit -m "Initial commit: Content Workflow Manager frontend"

# Add GitHub remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/content-workflow.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Option B: Using GitHub Desktop

1. **Download GitHub Desktop:** https://desktop.github.com
2. **File** → **Add Local Repository**
3. **Browse** to `C:\Users\anhvu\Desktop\content-workflow`
4. **Click** "Create a Repository"
5. **Commit** all files with message "Initial commit"
6. **Publish** to GitHub

### Option C: Using VS Code

1. **Open** project in VS Code
2. **Click** Source Control icon (left sidebar)
3. **Click** "Initialize Repository"
4. **Stage** all files (click + next to files)
5. **Commit** with message "Initial commit"
6. **Click** "..." → **"Publish to GitHub"**
7. **Choose** repository name and visibility
8. **Click** "Publish"

## Step 3: Verify Upload

1. **Go to your GitHub repository**
2. **Check** files are uploaded
3. **Verify** `.env` file is NOT there (should be ignored)
4. **Check** `node_modules` is NOT there (should be ignored)

## Important: Security Checklist

### ✅ Before Uploading:

- [ ] **No `.env` file** - Should be in .gitignore
- [ ] **No credentials** in code - Check for hardcoded passwords
- [ ] **No WordPress credentials** - Should only be in .env
- [ ] **No API keys** - Should only be in .env
- [ ] **Review** all files for sensitive data

### ⚠️ Files That Should NOT Be Uploaded:

- `.env` - Contains WordPress credentials
- `node_modules/` - Dependencies (can be reinstalled)
- `dist/` - Build output
- Any files with credentials or API keys

### ✅ Safe to Upload:

- Source code (`src/`)
- Configuration files (`package.json`, `vite.config.js`, etc.)
- Documentation (`*.md` files)
- n8n workflow JSON files (no credentials in them)
- `.gitignore` (important!)

## Step 4: Create .env.example

Create a template file for others:

```bash
# Create .env.example (safe to commit)
echo "VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook" > .env.example
```

This shows what environment variables are needed without exposing real values.

## Step 5: Update README

Make sure README.md includes:
- Setup instructions
- How to configure `.env`
- Security warnings
- That `.env` should not be committed

## Quick Commands Summary

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Content Workflow Manager"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/content-workflow.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Troubleshooting

### "Repository not found"
- Check repository name matches
- Check you have access to the repository
- Verify remote URL is correct

### "Permission denied"
- Use HTTPS with personal access token
- Or use SSH keys
- Or use GitHub Desktop

### "Large files" error
- Check `node_modules` is in .gitignore
- Remove large files if needed
- Use Git LFS for large files if necessary

## Security Reminder

⚠️ **NEVER commit:**
- `.env` files
- WordPress credentials
- API keys
- Passwords
- Any sensitive data

✅ **Always commit:**
- `.env.example` (template without real values)
- `.gitignore` (to prevent accidental commits)
- Source code
- Documentation

Your project is ready to upload!
