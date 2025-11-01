# Deployment Guide for Trellis

## Quick Deploy to Vercel (Recommended - 5 minutes)

Vercel is the easiest way to deploy your Next.js site. It's free and takes just a few minutes.

### Step 1: Push to GitHub

1. Create a new repository on GitHub (if you don't have one)
2. In your terminal, run:

```bash
git init
git add .
git commit -m "Initial commit - Trellis homepage"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPO_URL` with your actual GitHub repository URL.

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with your GitHub account
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"
7. Wait 2-3 minutes for deployment
8. Your site will be live at a URL like: `https://trellis-nonprofit.vercel.app`

### Step 3: Custom Domain (Optional)

After deployment, you can add a custom domain:
1. Go to your project settings in Vercel
2. Click "Domains"
3. Add your domain (e.g., `trellis.org`)

---

## Alternative Deployment Options

### Netlify

1. Push to GitHub (same as Step 1 above)
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Connect GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy"

### Traditional Hosting (if you have a server)

1. Build the project:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

3. The server will run on port 3000 (or PORT environment variable)

---

## After Deployment

- Your site will be publicly accessible
- You can share the URL with anyone
- Changes pushed to GitHub will auto-deploy (if using Vercel/Netlify)
- Consider setting up analytics (Google Analytics, etc.)

## Need Help?

If you run into issues during deployment, I can help troubleshoot!
