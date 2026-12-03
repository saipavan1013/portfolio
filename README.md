# 🔥 Sai Pavan — .NET Software Engineer Portfolio (Angular 21)

[![Live Site](https://img.shields.io/badge/Live_Portfolio-saipavan1013.github.io%2Fportfolio-E85D36?style=for-the-badge&logo=googlechrome&logoColor=white)](https://saipavan1013.github.io/portfolio/)
[![Angular](https://img.shields.io/badge/Built_With-Angular_21-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GitHub](https://img.shields.io/badge/GitHub-saipavan1013-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/saipavan1013)

> 🌐 **Live Website Link**: [https://saipavan1013.github.io/portfolio/](https://saipavan1013.github.io/portfolio/)

A premium, recruiter-optimized software developer portfolio for an **Associate / Mid-level .NET Backend Engineer (1.5+ Years Experience)**. Built with **Angular 21 (Standalone Components & Signals)**, **TypeScript**, and modern **CSS3 (Custom Properties, Flexbox & Grid)**, featuring an automated GitHub Actions deployment pipeline to GitHub Pages.

> 📌 **Note**: The previous vanilla HTML/CSS/JS version is preserved on the `backup-static` branch.

---

## 🎨 Visual System & Interactive Features

- **Obsidian Dark Canvas**: Deep obsidian and rich charcoal background palette (`#121212`, `#0D0D0D`, `#1C1C1C`).
- **Terracotta Orange Brand Accents**: Vibrant electric terracotta highlights (`#E85D36`, `#FF7443`, glow `rgba(232, 93, 54, 0.4)`).
- **Proportional Typography**: Clean modern typography using **Plus Jakarta Sans**, **Inter**, and **Fira Code**.
- **Hero Stage**:
  - Glowing radial sun circle (`#E85D36` &rarr; `#FF7443`) with subtle breathing animation.
  - Scroll-driven **FLIP profile avatar flight** docking smoothly into the navbar on scroll.
  - Minimalist photo upload placeholder stage (`public/assets/hero-person.png`).
  - Floating software development badges (`<C# 12 />`, `Azure Cloud`, `Clean CQRS`) and `HIRE ME NOW` badge.
  - Quick production metrics strip (*1.5+ Years Exp*, *15+ APIs*, *Sub-100ms Latency*, *99.9% Clean Code*).
- **Interactive Micro-Interactions** (managed via `PortfolioEffectsService`):
  - Section-wise & project-card auto-scroll showcase that stops immediately and permanently on manual user scrolling (`wheel`, `touchstart`, `touchmove`, or scroll keys).
  - Top reading/scroll progress bar & floating Scroll-to-Top button.
  - Ambient cursor glow follower, 3D card tilt & spotlight borders, magnetic buttons, hero hover parallax, and numeric counter animations.
  - Respects `prefers-reduced-motion` for accessibility.

---

## 📁 Angular Project Structure

```text
Portfolio/
├── .github/workflows/deploy.yml                 # CI/CD workflow building & deploying Angular to GitHub Pages
├── angular.json                                 # Angular CLI workspace & production build configuration
├── package.json                                 # Angular 21, TypeScript, RxJS & Vitest dependencies
├── public/                                      # Static assets copied to build root (e.g. public/assets/)
└── src/
    ├── index.html                               # Root HTML shell with SEO/OG metadata, SVG favicon & Google Fonts
    ├── main.ts                                  # Angular standalone application bootstrap
    ├── styles.css                               # Global Obsidian & Terracotta design system + print stylesheet
    └── app/
        ├── app.ts / app.html / app.spec.ts      # Root component shell & Vitest unit test suite
        ├── data/
        │   └── portfolio.data.ts                # Typed projects, metrics, skills, snapshot, certs & exploring data
        ├── services/
        │   ├── portfolio-state.service.ts       # Angular Signals state (modals, toasts, scroll-spy, clipboard)
        │   └── portfolio-effects.service.ts     # Scroll/mouse animations, stacking cards, FLIP flight & auto-scroll
        └── components/
            ├── header-nav/                      # Top navbar, mobile drawer & docked avatar slot
            ├── hero/                            # Hero headline, portrait stage & metrics strip
            ├── works/                           # Interactive stacking case study deck
            ├── skills/                          # 8-category technical skills grid
            ├── about/                           # Engineering philosophy & developer snapshot
            ├── experience/                      # Vertical career timeline & endorsement card
            ├── education/                       # Academic degree & certifications
            ├── exploring/                       # Currently exploring R&D cards
            ├── contact/                         # Copyable email bar & validated contact form
            ├── footer/                          # Multi-column architectural footer
            ├── project-modal/                   # Case study architecture deep-dive modal
            ├── resume-modal/                    # Resume quick-view & print/PDF modal
            └── floating-controls/               # Floating Scroll-to-Top button & toast notifications
```

---

## 💻 Local Development & Commands

Requires **Node.js `^20.19.0 || ^22.12.0 || >=24.0.0`** and **npm**.

```bash
# Install dependencies
npm install

# Run local dev server at http://localhost:4200
npm start

# Run unit tests (Vitest)
npm test -- --watch=false

# Build production bundle for GitHub Pages
npx ng build --configuration production --base-href /portfolio/
```

---

## 🛠️ Customization Guide

### 1. Update Portfolio Content & Projects
Edit [src/app/data/portfolio.data.ts](src/app/data/portfolio.data.ts) to update project case studies, skills, certifications, exploring items, and developer snapshot metrics.

### 2. Upload Your Photo
1. Place your PNG/JPG photo at `public/assets/hero-person.png`.
2. In [src/app/components/hero/hero.component.ts](src/app/components/hero/hero.component.ts), set the `src` attribute on `#hero-person-img` to `assets/hero-person.png` (Angular automatically displays it and syncs the navbar avatar).

### 3. Add Your Resume PDF
Place your resume file at `public/assets/Sai_Pavan_Resume.pdf` (served at `assets/Sai_Pavan_Resume.pdf` by Angular).

### 4. Connect Live Email Delivery (Formspree)
Update `onSubmit` in [src/app/components/contact/contact.component.ts](src/app/components/contact/contact.component.ts) to `fetch()` your Formspree or backend API endpoint.

---

## 🌐 Deployment (GitHub Pages via GitHub Actions)

Every push to `main` triggers [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which:
1. Installs dependencies (`npm ci`)
2. Runs `npx ng build --configuration production --base-href /portfolio/`
3. Publishes `dist/portfolio/browser` directly to **GitHub Pages** at [https://saipavan1013.github.io/portfolio/](https://saipavan1013.github.io/portfolio/).
