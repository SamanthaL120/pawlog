# PawLog — Deployment & Maintenance Guide

## What You Have

PawLog is a React web app built with Vite. This folder contains everything needed to deploy it live on the internet for free using Vercel.

## How to Deploy to Vercel (Step by Step)

### Step 1: Create a GitHub Account (if you don't have one)
1. Go to https://github.com
2. Click "Sign Up" and create a free account
3. Verify your email

### Step 2: Upload This Project to GitHub
1. Log into GitHub
2. Click the **+** button in the top right → **New repository**
3. Name it `pawlog`
4. Keep it **Public** (required for free Vercel hosting)
5. Click **Create repository**
6. On the next page, click **"uploading an existing file"**
7. Drag and drop ALL the files from this `pawlog-deploy` folder into the upload area
8. Make sure the folder structure is preserved (src/ and public/ folders should be visible)
9. Click **Commit changes**

### Step 3: Connect to Vercel
1. Go to https://vercel.com
2. Click **Sign Up** → **Continue with GitHub**
3. Authorize Vercel to access your GitHub
4. Click **Add New...** → **Project**
5. Find `pawlog` in the list and click **Import**
6. Vercel will auto-detect it's a Vite project. Leave all settings as-is.
7. Click **Deploy**
8. Wait 1-2 minutes. Done! Your site is live.

### Step 4: Your Live URL
After deployment, Vercel gives you a URL like:
**https://pawlog.vercel.app** (or similar)

This is your live, shareable link. Anyone with this URL can use PawLog.

---

## How to Make Changes

### Small text/style changes:
1. Go to your GitHub repository
2. Navigate to the file you want to edit (e.g., `src/PawLog.jsx`)
3. Click the pencil icon to edit
4. Make your changes
5. Click **Commit changes**
6. Vercel automatically redeploys within ~60 seconds

### Bigger changes:
For larger updates, it's better to work locally:
1. Install Node.js from https://nodejs.org (download the LTS version)
2. Open Terminal (Mac) or Command Prompt (Windows)
3. Run these commands:
```
git clone https://github.com/YOUR-USERNAME/pawlog.git
cd pawlog
npm install
npm run dev
```
4. Open http://localhost:5173 in your browser to see the app
5. Edit files, save, and see changes instantly
6. When happy, push changes to GitHub:
```
git add .
git commit -m "describe what you changed"
git push
```
Vercel auto-deploys again.

---

## Adding a Custom Domain (Later)

When you're ready to get a custom domain like pawlog.app:

1. Buy a domain from Namecheap (https://namecheap.com) — usually $10-15/year
2. In Vercel, go to your project → **Settings** → **Domains**
3. Add your domain name
4. Vercel gives you DNS records to add at Namecheap
5. Follow the instructions — it takes about 5-30 minutes to go live

Recommended domain names to check (in order of preference):
- pawlog.app
- getpawlog.com
- pawlogapp.com
- usepawlog.com

---

## Project File Structure

```
pawlog-deploy/
├── index.html          ← Main HTML page (SEO tags, fonts, favicon)
├── package.json        ← Project dependencies and scripts
├── vite.config.js      ← Build tool configuration
├── .gitignore          ← Files to exclude from GitHub
├── public/
│   └── favicon.svg     ← Browser tab icon (paw print)
└── src/
    ├── main.jsx        ← React entry point
    └── PawLog.jsx    ← The entire app (all features)
```

---

## V1.5 Roadmap (What to Add Next)

In order of priority:

1. **Medication reminders** — Add a medications tab to each pet dashboard
2. **Activity log** — Track walks, playtime, and exercise
3. **Data export** — Let users download their pet's data as a PDF
4. **User accounts & cloud sync** — So data persists across devices (requires a backend like Supabase or Firebase, both have free tiers)

## V2 Roadmap (Future Features)

1. **AI-powered health tips** — Personalized advice based on breed, age, weight trends
2. **Pet training & behavior guides** — Content library with breed-specific training tips
3. **Pet services directory** — Help owners find local vets, groomers, sitters
4. **Pet social community** — Share photos and connect with other pet parents
5. **Push notifications** — Reminders for vet appointments and vaccinations

## Monetization Ideas (When You Have Users)

1. **Freemium model** — Free basic tracking, $4.99/month for AI health tips + unlimited pets
2. **Affiliate partnerships** — Recommend pet food brands and earn commission
3. **Sponsored local listings** — Charge vets and groomers to be featured
4. **Display ads** — Google AdSense on free tier (add after 1000+ users)

---

## Need Help?

If you get stuck, you can:
- Come back to Claude and share your code or error messages
- Check Vercel's docs: https://vercel.com/docs
- Check Vite's docs: https://vitejs.dev/guide/
