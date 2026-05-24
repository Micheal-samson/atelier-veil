# 🚀 Step-by-Step: GitHub + Netlify Deployment

Follow these commands in order in your terminal/command prompt.

## STEP 1: Setup Git Locally

```bash
cd "c:\Users\miche\Downloads\app"
git init
git add .
git commit -m "Initial commit: Atelier Veil e-commerce demo with order history"
```

## STEP 2: Create GitHub Repository

Go to https://github.com/new and create a new repository:
- Repository name: `atelier-veil` (or your preferred name)
- Description: "Atelier Veil - Luxury fragrance e-commerce demo site"
- Make it Public (so Netlify can access it)
- Do NOT initialize with README (your code already has one)
- Click "Create repository"

Copy the commands GitHub shows (should look like):
```bash
git remote add origin https://github.com/YOUR_USERNAME/atelier-veil.git
git branch -M main
git push -u origin main
```

Paste and run those commands in your terminal.

## STEP 3: Verify on GitHub

Go to https://github.com/YOUR_USERNAME/atelier-veil
You should see all your code there! ✓

## STEP 4: Deploy to Netlify

Go to https://app.netlify.com/

1. Click "New site from Git"
2. Select "GitHub"
3. Authorize Netlify with GitHub
4. Find and select `atelier-veil` repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

Netlify will:
- Build your project
- Deploy to live URL (something.netlify.app)
- Auto-deploy on every git push

## STEP 5: Get Your Live URL

After deployment completes (2-3 minutes):
- Check your Netlify dashboard
- Your site URL will be visible
- Share this URL with others!

## STEP 6: Get Custom Domain (Optional)

In Netlify:
1. Go to Site settings → Domain management
2. Add custom domain
3. Follow DNS setup instructions

---

## ✅ FINAL CHECKLIST

After following all steps:

- [ ] Git repository initialized locally
- [ ] Code committed with `git commit`
- [ ] GitHub repository created at github.com
- [ ] Code pushed to GitHub with `git push`
- [ ] Netlify connected to GitHub
- [ ] Build settings configured
- [ ] Site deployed and live
- [ ] Live URL received
- [ ] Tested live site (add to cart, checkout, view history)

---

## 🎯 If You Get Stuck

### Git not found?
Install from: https://git-scm.com/download/win

### GitHub auth error?
- Setup SSH: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
- Or use Personal Access Token: https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens

### Netlify not connecting?
- Make sure GitHub repo is PUBLIC
- Check Netlify has permission to access GitHub
- Try disconnecting and reconnecting

---

## 📊 What Happens Next

```
Your Local Computer
        ↓
      Git Repo
        ↓
    GitHub.com
        ↓
    Netlify (watches GitHub)
        ↓
   Your Live Site! 🎉
        ↓
   Visit URL & Share
```

Every time you push to GitHub, Netlify auto-deploys!

---

## 💡 Pro Tips

1. **Auto-deploy:** After first setup, just `git push` and Netlify auto-deploys
2. **Domain:** Add custom domain in Netlify settings
3. **Environment:** Add .env variables in Netlify if needed
4. **Status page:** https://app.netlify.com shows deployment status
5. **Team:** Share Netlify access with collaborators

---

Done! Let me know when you complete each step and I can help troubleshoot.
