# 🚀 Complete Deployment Guide - Pastebin-Lite

## Table of Contents
1. [Local Development Setup](#local-development)
2. [Deploy to Vercel (Recommended)](#vercel-deployment)
3. [Set Up Vercel KV Storage](#vercel-kv-setup)
4. [Alternative Deployment Options](#alternatives)
5. [Troubleshooting](#troubleshooting)

---

## 📍 Local Development Setup

### Step 1: Install Node.js
1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS version (18.x or higher)
3. Run the installer
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Set Up the Project
1. Extract the `pastebin-project` folder to your desired location
2. Open terminal/command prompt
3. Navigate to the project:
   ```bash
   cd path/to/pastebin-project
   ```

### Step 3: Install Dependencies
```bash
npm install
```
This will install:
- express (web server)
- nanoid (unique ID generation)
- @vercel/kv (cloud storage)

### Step 4: Run the Application
```bash
npm start
```

You should see:
```
⚠️ Vercel KV not available, using in-memory storage
✅ Server running on port 3000
```

### Step 5: Test Locally
1. Open browser: `http://localhost:3000`
2. Create a test paste
3. Try viewing it with the generated URL

**Note:** In local mode, data is stored in memory and will be lost when you restart the server.

---

## 🌐 Vercel Deployment (Production)

Vercel is the easiest way to deploy this application with zero configuration!

### Prerequisites
- A GitHub, GitLab, or Bitbucket account (recommended)
- OR just use Vercel CLI for direct deployment

---

### Method A: Deploy via GitHub (Recommended)

#### Step 1: Create GitHub Repository
1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it: `pastebin-lite`
4. Choose Public or Private
5. Click "Create repository"

#### Step 2: Push Your Code to GitHub

**If you have Git installed:**
```bash
cd pastebin-project
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/pastebin-lite.git
git push -u origin main
```

**If you don't have Git:**
1. Download [Git](https://git-scm.com/)
2. Install it
3. Run the commands above

**Alternative - Use GitHub Desktop:**
1. Download [GitHub Desktop](https://desktop.github.com/)
2. Click "Add Local Repository"
3. Select your project folder
4. Commit and push

#### Step 3: Deploy on Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → Choose "Continue with GitHub"
3. Authorize Vercel to access your repositories
4. Click "New Project"
5. Import your `pastebin-lite` repository
6. Vercel auto-detects the configuration ✨
7. Click "Deploy"
8. Wait 1-2 minutes

**🎉 Done! Your app is live at:**
```
https://pastebin-lite-xxxxx.vercel.app
```

---

### Method B: Deploy via Vercel CLI (Direct)

This method doesn't require GitHub - deploy directly from your computer!

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```
Enter your email → Check your inbox → Click the verification link

#### Step 3: Deploy
```bash
cd pastebin-project
vercel
```

Answer the prompts:
```
? Set up and deploy "~/pastebin-project"? [Y/n] Y
? Which scope? → Select your account
? Link to existing project? [y/N] N
? What's your project's name? pastebin-lite
? In which directory is your code located? ./
? Want to override the settings? [y/N] N
```

#### Step 4: Production Deployment
```bash
vercel --prod
```

**🎉 Your app is live!**
The terminal will show your production URL.

---

## 💾 Vercel KV Setup (Required for Persistent Storage)

Without KV, your pastes will disappear after deployment or restart. Set it up now!

### Step 1: Open Vercel Dashboard
1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click on your `pastebin-lite` project

### Step 2: Create KV Database
1. Click the "Storage" tab
2. Click "Create Database"
3. Select "KV" (Redis-compatible key-value store)
4. Configure:
   - **Name**: `pastebin-kv`
   - **Region**: Choose closest to your users
5. Click "Create"

### Step 3: Connect to Project
1. After creation, click "Connect Project"
2. Select your `pastebin-lite` project
3. Click "Connect"

Vercel automatically sets these environment variables:
- `KV_REST_API_URL`
- `KV_REST_API_TOKEN`
- `KV_REST_API_READ_ONLY_TOKEN`

### Step 4: Redeploy
**Option 1 - Via Dashboard:**
1. Go to "Deployments" tab
2. Click "..." on the latest deployment
3. Click "Redeploy"

**Option 2 - Via CLI:**
```bash
vercel --prod
```

### Step 5: Verify
1. Visit your live app
2. Create a paste
3. Check Vercel Dashboard → Storage → Click your KV database
4. You should see keys like `paste:xxxxxxxx`

**✅ Perfect! Your pastes now persist forever!**

---

## 🔄 Alternative Deployment Options

### Option 1: Railway.app

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Railway auto-detects Node.js
6. Click "Deploy"
7. Add Redis database: "New" → "Database" → "Redis"
8. Connect it to your project

### Option 2: Render.com

1. Go to [render.com](https://render.com)
2. Sign up
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. Settings:
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. Click "Create Web Service"
7. Add Redis: "New" → "Redis"

### Option 3: Heroku

1. Install [Heroku CLI](https://devcenter.heroku.com/articles/heroku-cli)
2. Login: `heroku login`
3. Create app: `heroku create pastebin-lite`
4. Add Redis: `heroku addons:create heroku-redis:mini`
5. Deploy: `git push heroku main`

---

## 🐛 Troubleshooting

### Issue: "Cannot GET /"
**Solution:**
- Check that `index.html` is in the `public/` folder
- Verify `index.js` has: `app.use(express.static(path.join(__dirname, 'public')))`

### Issue: Port Already in Use (Local)
**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID [PID_NUMBER] /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

Or change port in `.env`:
```env
PORT=3001
```

### Issue: Build Failed on Vercel
**Common causes:**
1. Missing dependencies in `package.json`
2. Node version mismatch

**Solution:**
- Check `package.json` has all dependencies
- Ensure `engines` specifies Node 18+:
  ```json
  "engines": {
    "node": ">=18.x"
  }
  ```

### Issue: KV Connection Failed
**Solution:**
1. Verify KV database is created in Vercel
2. Check it's connected to your project
3. Redeploy the project
4. Check environment variables in Settings → Environment Variables

### Issue: Pastes Not Persisting
**In Local Development:**
- This is expected! Use Vercel KV for persistence

**In Production:**
- Make sure KV database is set up and connected
- Check deployment logs for errors
- Verify environment variables are set

### Issue: Vercel Deployment Shows Old Version
**Solution:**
1. Clear Vercel cache: `vercel --prod --force`
2. Or redeploy from dashboard

---

## ✅ Post-Deployment Checklist

- [ ] App is accessible at the Vercel URL
- [ ] Can create pastes successfully
- [ ] Can view pastes via generated URLs
- [ ] TTL expiry works (test with 10 seconds)
- [ ] View limit works (test with max_views=1)
- [ ] Pastes persist after redeployment (with KV)
- [ ] Mobile responsive design works
- [ ] Copy URL button works

---

## 🎨 Customization Ideas

### Custom Domain
1. Buy a domain (Namecheap, GoDaddy, etc.)
2. In Vercel: Settings → Domains → Add Domain
3. Follow Vercel's DNS instructions
4. Your app: `https://paste.yourdomain.com`

### Environment Variables
Add in Vercel Dashboard → Settings → Environment Variables:
```
NODE_ENV=production
MAX_PASTE_SIZE=100000
DEFAULT_TTL=86400
```

### Branding
Edit `public/index.html`:
- Change title and header text
- Modify gradient colors in CSS
- Add your logo

---

## 📞 Need Help?

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Node.js Docs**: [nodejs.org/docs](https://nodejs.org/docs)
- **Express Docs**: [expressjs.com](https://expressjs.com)

---

## 🎉 Congratulations!

You've successfully deployed your Pastebin application!

**Your Live URL**: `https://pastebin-lite-xxxxx.vercel.app`

Share it with friends and start using it! 🚀

---

**Next Steps:**
1. Test all features
2. Set up custom domain (optional)
3. Monitor usage in Vercel analytics
4. Add more features!

Happy pasting! 📋✨
