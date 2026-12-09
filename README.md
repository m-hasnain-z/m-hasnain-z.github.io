# M Hasnain: Personal Portfolio

A responsive, dark, futuristic portfolio built with plain HTML, CSS and JavaScript. No build step, so it runs on GitHub Pages as-is.

## Folder structure

```
hasnain-portfolio/
├── index.html          Page content and structure
├── css/
│   └── style.css       All styling (colors are variables at the top)
├── js/
│   └── main.js         Navigation, animations, form, CV button
├── assets/
│   └── favicon.svg     AI-themed favicon
├── .nojekyll           Tells GitHub Pages to serve files as they are
└── README.md           This guide
```

All paths are relative, so the site works locally and after deployment.

## Preview locally

Double-click `index.html`, or run a tiny server from inside the folder:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Upload to GitHub

Use a **new** repository for this site. Don't put it inside your University-attendance-system repo.

Tip: a repository named exactly `YOUR-USERNAME.github.io` gives you the short address `https://YOUR-USERNAME.github.io`. Any other name gives `https://YOUR-USERNAME.github.io/REPO-NAME/`.

**Option A: in the browser (easiest)**

1. On GitHub, click **+ → New repository**, name it (for example `m-hasnain-z.github.io`), keep it **Public**, and click **Create repository**.
2. Click **uploading an existing file**.
3. Drag in the *contents* of the `hasnain-portfolio` folder (`index.html`, `css`, `js`, `assets`, `.nojekyll`, `README.md`). Keep the folders intact.
4. Click **Commit changes**.

**Option B: with Git**

```
cd hasnain-portfolio
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
git push -u origin main
```

## Enable GitHub Pages

1. Open the repository and go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/ (root)**, then click **Save**.
4. Wait one to two minutes. The live address appears at the top of the Pages screen.

## Things to personalise

Everything marked as a placeholder on the site is meant to be edited in `index.html`:

| Placeholder | Where | What to do |
|---|---|---|
| LinkedIn link | Contact section | Replace `href="#contact"` with your profile URL and remove `link--placeholder` and `data-placeholder` |
| Email | Contact section | Same as LinkedIn, using `mailto:you@example.com` |
| CV | "Download CV" button | Put your PDF in `assets/` and set `data-cv="assets/Your-CV.pdf"` on the button |
| Contact form | Contact section | See below |

The GitHub link points to `github.com/m-hasnain-z`. Change it if that's not the profile you want to show.

### Make the contact form deliver messages

GitHub Pages is static, so a form needs a form service. A free option is [Formspree](https://formspree.io): create a form, copy its endpoint URL, and set it in `index.html`:

```html
<form ... data-endpoint="https://formspree.io/f/your-form-id">
```

Until you do, the form validates input and explains that it isn't connected yet.

### Add a project

Copy the "AI-Integrated Intelligent Firewall" card in the Projects section, then change its text and status. Only add projects you've actually built.

### Change colors

Edit the variables at the top of `css/style.css`: `--blue` (headings), `--grey` (body text), `--bronze` (accents). The dark palette is in `:root`, and the light palette is in `:root[data-theme="light"]` just below it. The sun/moon button in the top-right of the nav switches between them and remembers the visitor's choice.
