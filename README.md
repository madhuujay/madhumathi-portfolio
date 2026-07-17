# Madhumathi Jayakumar, Portfolio

A personal portfolio website for **Madhumathi Jayakumar**, a B2B Pre-Sales Analyst and
Solutions Consultant working across AI/SaaS sales cycles in BFSI, healthcare, and manufacturing.

Built as a single static page with no build step or dependencies. Just plain HTML, CSS, and JavaScript.

## Sections

1. **Profile** - background, education, recognition, and languages
2. **Journey** - the end-to-end pre-sales arc, from discovery to close
3. **Experience** - roles at iTCart and KrypC
4. **In Practice** - a worked pre-sales engagement (FlowCore AI into Aurion Bank), visualized as an interactive six-stage walkthrough
5. **Skills** - pre-sales, sales/CRM, and productivity tooling
6. **Contact** - email, phone, LinkedIn, and resume download

## Features

- Fully responsive, from phone to wide desktop
- Dark / light mode toggle (persists via `localStorage`, respects the OS preference on first visit)
- Scroll-reveal animations, with `prefers-reduced-motion` support
- Interactive case-study stepper
- Self-contained: no frameworks, no bundler, no external assets beyond Google Fonts

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page markup |
| `styles.css` | All styling and theming |
| `script.js` | Theme toggle, navigation, reveals, and the case-study stepper |
| `MadhumathiJayakumar_PreSales_Resume.pdf` | Downloadable resume |

## Running locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, set the source to **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, and save.
4. The site will be live at `https://<username>.github.io/<repository>/`.

## Fonts

Set in Space Grotesk, Inter, and IBM Plex Mono (loaded from Google Fonts).
