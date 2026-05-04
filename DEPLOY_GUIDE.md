# 🚀 IELTS Simulator — GitHub Pages Deployment Guide

## What you have (6 files inside `ielts-simulator/` folder)
```
ielts-simulator/
├── index.html          ← Entry HTML
├── package.json        ← Dependencies & scripts
├── vite.config.js      ← Build config (sets /ielts-simulator/ base path)
├── .gitignore          ← Ignores node_modules, dist
├── README.md           ← Project description
└── src/
    ├── main.jsx        ← React entry point
    └── App.jsx         ← Full IELTS app (1,499 lines)
```

---

## STEP 1 — Move files to your Mac Desktop

Download the `ielts-simulator` folder from Claude,
then open Terminal (Command + Space → type "Terminal"):

```bash
# Move to your Desktop (or wherever you like)
mv ~/Downloads/ielts-simulator ~/Desktop/ielts-simulator

# Go into the project folder
cd ~/Desktop/ielts-simulator

# Confirm files are there
ls -la
```

Expected output: index.html, package.json, vite.config.js, src/ etc.

---

## STEP 2 — Install dependencies

```bash
npm install
```

Wait ~30 seconds. You'll see node_modules/ created.

---

## STEP 3 — Run locally first (test it works)

```bash
npm run dev
```

Open your browser at: http://localhost:5173/ielts-simulator/

✅ You should see the IELTS Simulator home screen.
Press Ctrl+C to stop the local server when done.

---

## STEP 4 — Create a GitHub repo

Go to https://github.com/new and create a new repository:
- Repository name: `ielts-simulator`  ← must match exactly
- Visibility: Public  ← required for free GitHub Pages
- Do NOT add README, .gitignore, or license (we have them)
- Click "Create repository"

---

## STEP 5 — Connect your local folder to GitHub

In Terminal (inside your ielts-simulator folder):

```bash
# Check you're in the right folder
pwd
# Should show: /Users/YOUR_NAME/Desktop/ielts-simulator

# Initialize git
git init

# Stage all files
git add .

# First commit
git commit -m "feat: initial IELTS simulator"

# Add your GitHub repo as remote
# ⚠️  Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/ielts-simulator.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## STEP 6 — Deploy to GitHub Pages (one command!)

```bash
npm run deploy
```

This command:
1. Runs `npm run build` → creates the optimised dist/ folder
2. Runs `gh-pages -d dist` → pushes dist/ to the `gh-pages` branch

You'll see output ending with: "Published" ✅

---

## STEP 7 — Enable GitHub Pages in repo settings

1. Go to your repo on GitHub: https://github.com/YOUR_USERNAME/ielts-simulator
2. Click **Settings** tab
3. Click **Pages** in the left sidebar
4. Under "Source" → select **Deploy from a branch**
5. Under "Branch" → select **gh-pages** → **/ (root)**
6. Click **Save**

---

## STEP 8 — Wait 2–3 minutes, then visit your live app

```
https://YOUR_USERNAME.github.io/ielts-simulator/
```

🎉 Your IELTS Simulator is live on the internet!

---

## Future updates — just 2 commands

Whenever you edit App.jsx and want to redeploy:

```bash
git add .
git commit -m "update: your change description"
git push
npm run deploy
```

---

## Troubleshooting

**"gh-pages: command not found"**
→ Run: `npm install` again, then retry `npm run deploy`

**Blank page after deploy**
→ Check vite.config.js has: `base: '/ielts-simulator/'`
→ Make sure GitHub Pages branch is set to `gh-pages`

**404 error**
→ Wait 5 minutes for GitHub to propagate
→ Hard refresh browser: Cmd+Shift+R

**Permission denied pushing to GitHub**
→ Run: `git remote set-url origin https://YOUR_USERNAME@github.com/YOUR_USERNAME/ielts-simulator.git`
→ Enter your GitHub password or Personal Access Token when prompted

---

## Your app includes:
- 📖 Reading (10 Qs with full passage)
- 🎧 Listening (8 Qs with transcript)
- ✍️ Writing (Task 1 + Task 2 with Band 8 samples)
- 🎙 Speaking (3 parts with timers & cue cards)
- 📊 Results with band scores, question review & improvement tips
