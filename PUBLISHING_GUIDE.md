# 🚀 Publishing Setup Guide

Your `animated-icons` package is ready to publish to npm with automatic GitHub Actions integration!

## ✅ What's Already Done:

1. ✅ Package.json configured with v1.0.0
2. ✅ GitHub Actions workflow created (.github/workflows/publish.yml)
3. ✅ Git repository initialized locally
4. ✅ Code committed to main branch
5. ✅ LICENSE file added (MIT)

## 📋 Next Steps (Manual - One Time Setup):

### 1️⃣ Create GitHub Repository
```bash
# Go to https://github.com/new
# Create repository: "animated-icons"
# Make it PUBLIC
# Don't initialize with README (we have one)
```

### 2️⃣ Push Code to GitHub
```bash
cd /Users/monis/Desktop/animated-icons
git push -u origin main
```

### 3️⃣ Get NPM Auth Token
```bash
# 1. Go to https://www.npmjs.com
# 2. Sign in to your account
# 3. Click your profile icon → Access Tokens
# 4. Click "Generate New Token" → "Granular Access Token"
# 5. Settings:
#    - Token name: "github-automated-publishing"
#    - Permissions: Check "Publish packages"
#    - Expiration: 90 days or more
# 6. Click "Generate token"
# 7. COPY THE TOKEN (you'll only see it once!)
```

### 4️⃣ Add NPM Token to GitHub Secrets
```bash
# 1. Go to GitHub: https://github.com/Monis-Azeem/animated-icons
# 2. Settings → Secrets and Variables → Actions
# 3. Click "New repository secret"
# 4. Name: NPM_TOKEN
# 5. Value: Paste your token from step 3
# 6. Click "Add secret"
```

### 5️⃣ Publish First Release (Manual)
```bash
# Make sure you're logged into npm locally
npm login
# Enter your npm username and password

# Then publish
npm publish
```

## 🔄 After Initial Setup - Automatic Publishing!

Now whenever you:
1. Update code in `src/` folder
2. Update `package.json`
3. Push to `main` branch

GitHub Actions will **automatically**:
✅ Download dependencies
✅ Build the package
✅ Run tests (if added)
✅ Publish to npm

Your package will update on npm without any manual work!

## 📚 File Locations

```
animated-icons/
├── .github/workflows/publish.yml  ← GitHub Actions workflow
├── package.json                   ← Version controlled here
├── src/                           ← Your source code
├── dist/                          ← Built files (ignored in git)
└── README.md                      ← Package documentation
```

## 🎯 To Update Version in Future

When you want to release a new version:

```bash
# Update version in package.json
# e.g., change "1.0.0" to "1.1.0"

git add package.json
git commit -m "Bump version to 1.1.0"
git push origin main
# GitHub Actions automatically publishes!
```

## ✨ You're All Set!

Your package is production-ready with:
- ✅ 10 animation effects
- ✅ TypeScript support
- ✅ ESM + UMD builds
- ✅ Type definitions
- ✅ Automatic npm publishing via GitHub Actions
- ✅ MIT License
