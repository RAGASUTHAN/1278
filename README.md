# A Little Chocolate for My Halwa 🍫❤️

A surprise website for Abhi. Plain HTML, CSS and JavaScript: no Flask, no database, no build step, nothing to install.

## Files
- `index.html` - the screens and all the text (including the letter)
- `style.css` - colours and animations
- `script.js` - interactions, illustrations, music, confetti
- `render.yaml` - Render Static Site settings

## Run it on your computer
Unzip and double-click `index.html`. Or, with Python installed: `python -m http.server 8000`, then open http://localhost:8000

No environment variables or setup are needed.

## Upload to GitHub
**In the browser (easiest)**
1. Sign in at github.com, click **+** > **New repository**.
2. Give it a name such as `for-my-halwa`, then **Create repository**.
3. Click **uploading an existing file**, drag in the files from inside the unzipped folder (not the folder itself), then **Commit changes**.

**Or with git**, from inside the folder:

    git init
    git add .
    git commit -m "A little chocolate for my Halwa"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/for-my-halwa.git
    git push -u origin main

## Deploy on Render (Static Site)
1. Sign in at https://dashboard.render.com with GitHub.
2. **New** > **Static Site**, and connect your repository.
3. Settings:
   - Branch: `main`
   - Root Directory: leave empty
   - Build Command: leave empty
   - Publish Directory: `.`
4. Click **Create Static Site** (or **Deploy Static Site**).
5. When it shows Live, open the `https://....onrender.com` link on your phone, then send it to Abhi.

`gunicorn app:app` is not needed, since there is no Python server. Later commits to GitHub redeploy automatically.

## Good to know
- **Privacy:** anyone with the link can open the site. It asks search engines not to index it. A public GitHub repo also shows the letter to anyone, so you can choose **Private** (Render can still connect to it).
- **Music** starts only when she taps the 🔇 button.
- **Her picks are not sent to you automatically** (there is no backend). After "Send My Happiness", the "Tell him my picks" button opens her share menu or WhatsApp.
- **Fonts** come from Google Fonts; if they fail, the phone's own fonts are used. All artwork is drawn in code.
