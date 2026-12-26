# Multi-page Resume and Bio-data Website — Nikhita Shahapur

**Web Technology Lab — Assignment 1**

A clean, modern, and responsive personal **Resume and Bio-data** website built for **Nikhita Shahapur** (5th Semester, B.E. Computer Science and Engineering, PES Institute of Technology and Management) using only **HTML5, CSS3, JavaScript, and jQuery** (no React, Angular, Bootstrap, or other frameworks). It is ready to run locally in any web browser and fully compatible with **GitHub Pages** hosting.

---

## Project Structure

```text
WEB_PROJECT/
├── index.html          # Home page (Welcome, photo, intro, career objective, quick links)
├── resume.html         # Academic Resume (Objective, education, skills, strengths, projects)
├── biodata.html        # Bio-data (Personal & academic details, About Me, career interests)
├── contact.html        # Contact page (Name, email mailto link, college, interactive demo form)
├── style.css           # Shared responsive CSS3 styling (Navy Blue, White, Light Blue theme)
├── script.js           # Vanilla JavaScript and jQuery interactive features
├── images/
│   └── profile.jpg     # Profile image (replace anytime with your own portrait photo)
└── README.md           # Project documentation and GitHub Pages guide
```

---

## Technologies Used

- **HTML5**: Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), accessible labels, tables, and forms.
- **CSS3**: Custom CSS variables, Flexbox, CSS Grid, sticky navbar, hover transitions, responsive media queries, and `@media print` styling for clean PDF printing.
- **JavaScript (Vanilla JS)**: Dynamic time-based greeting, automatic footer year, active page navigation detection, scroll-based navbar shadow, print button, and copy-to-clipboard functionality.
- **jQuery (v3.7.1 via CDN)**: Mobile navigation menu `.slideToggle()`, hero `.fadeIn()` animation, welcome note toggle, smooth anchor scrolling, floating back-to-top button, animated skill bars, collapsible academic project cards, and contact form validation with animated feedback.

> **Note:** An offline fallback is included in `script.js` so the core layout, skill bars, and mobile menu still function even without an internet connection.

---

## Updating the Profile Photo

Replace `images/profile.jpg` with your own square portrait photo (keep the filename `profile.jpg` so both `index.html` and `biodata.html` display it automatically).

---

## How to Run Locally

1. Open the `WEB_PROJECT` folder on your computer.
2. Double-click **`index.html`** to open it in any web browser (Chrome, Edge, Firefox, etc.).
3. Use the navigation bar to move between **Home**, **Resume**, **Bio-data**, and **Contact**.

*(Optional)* If you use VS Code, you can also install the **Live Server** extension, right-click `index.html`, and click **Open with Live Server**.

---

## How to Host on GitHub Pages (Free Live URL)

1. Create a free account at [github.com](https://github.com) if you do not have one.
2. Create a **new public repository** (for example: `resume-biodata-website`).
3. Upload **all files and the `images/` folder** from `WEB_PROJECT/` into the root of that repository:
   - `index.html`
   - `resume.html`
   - `biodata.html`
   - `contact.html`
   - `style.css`
   - `script.js`
   - `images/profile.jpg`
   - `README.md`
4. Open the repository on GitHub and click **Settings** → **Pages**.
5. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` and folder `/ (root)`
   - Click **Save**.
6. Wait 1–2 minutes and refresh the **Settings → Pages** page. GitHub will display your live URL:
   ```text
   https://<your-username>.github.io/<repository-name>/
   ```

> **Tip:** All links in this project are relative (for example `resume.html` and `images/profile.jpg`) and filenames are lowercase, so GitHub Pages serves all pages and assets cleanly.
