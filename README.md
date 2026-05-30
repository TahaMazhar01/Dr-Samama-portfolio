<div align="center">

<img src="https://img.shields.io/badge/Status-Live-brightgreen?style=for-the-badge" />
<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
<img src="https://img.shields.io/badge/React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
<img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white" />

<br/><br/>

# 🩺 Dr. Samama Ahmad — Orthopedic Surgeon Portfolio

**A premium, dark-themed medical portfolio with neon lava lamp background, 3D particle animations, and full mobile responsiveness.**

[🌐 Live Demo](#) · [📸 Screenshots](#-screenshots) · [✨ Features](#-features) · [🚀 Getting Started](#-getting-started)

</div>

---

## 📸 Screenshots

| Home | Services | Patients |
|------|----------|----------|
| Hero section with doctor portrait, animated lava lamp background | Service tabs with gradient active state and real surgery images | Testimonial carousel with dynamic patient photos |

| About | Contact | Mobile |
|-------|---------|--------|
| Education timeline card grid with teal/purple accents | Appointment booking form with glass-card design | Fully responsive — stacked layout on all screen sizes |

---

## ✨ Features

- 🌊 **Neon Lava Lamp Background** — 6 animated blobs with `mix-blend-mode: screen` creating a living, colorful backdrop
- 🧩 **5 Full Pages** — Home, About, Services, Patients (Testimonials), Contact — all as a smooth single-page React app
- 🌀 **Animated Logo** — Spinning gradient ring, counter-rotating inner ring, pulsing glow halo, orbiting accent dot
- 🎯 **Service Tab Pills** — Gradient active state (teal→purple), hover glow, icon scale animations
- 🎞️ **Scroll Animations** — Content slides in from left/right depending on panel position
- 💬 **Testimonials Carousel** — Dynamic patient photo per slide, per-slide color glow, stat badges
- 🏛️ **Education Timeline** — Redesigned as a 3-column glass card grid with watermark year numbers
- 🔬 **Real Surgery Images** — Robotic knee replacement, arthroscopic surgery, spine care
- 📱 **Fully Responsive** — Navbar: 72px mobile / 96px tablet / 120px desktop. All layouts adapt cleanly
- ⚡ **Zero Build Step** — Pure HTML + in-browser Babel + Tailwind CDN. Open and it works.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** (UMD/CDN) | Component-based UI, state management, routing |
| **Babel Standalone** | In-browser JSX compilation — no build step needed |
| **Tailwind CSS** (CDN) | Utility-first styling with custom navy/teal theme |
| **Three.js v0.158** | Navbar particle field (WebGL canvas) |
| **CSS Keyframe Animations** | Lava blobs, logo rings, reveal transitions |
| **IntersectionObserver API** | Scroll-triggered directional reveal animations |

---

## 📁 Project Structure

```
dr-samama-portfolio/
├── index.html          # Entry point — loads React, Babel, Three.js via CDN
├── app.jsx             # Root component, page router
├── shared.jsx          # Logo, Header, Footer, Icon library, hooks
├── pages.jsx           # Home, About, Services, Testimonials pages
├── contact.jsx         # Contact & appointment booking page
├── styles.css          # Dark theme, lava lamp, animations, responsiveness
└── DR Samama.jpeg      # Doctor portrait photo
```

---

## 🚀 Getting Started

No install, no build. Just serve the folder over HTTP.

### Option 1 — Python (any machine)
```bash
cd dr-samama-portfolio
python -m http.server 4500
# Open http://localhost:4500
```

### Option 2 — VS Code Live Server
Install the **Live Server** extension → right-click `index.html` → **Open with Live Server**

### Option 3 — Node http-server
```bash
npx http-server . -p 4500
# Open http://localhost:4500
```

> ⚠️ **Must be served over HTTP** — Babel standalone fetches the `.jsx` files via `fetch()`, so opening `index.html` directly as `file://` will fail with CORS errors.

---

## 🎨 Design Highlights

### Neon Lava Lamp
Six radial-gradient blobs animated with `mix-blend-mode: screen` on a `#050510` background, creating a constantly shifting neon aurora effect.

### Dark Glass Cards
```css
background: rgba(8, 8, 28, 0.62);
backdrop-filter: blur(22px) saturate(180%);
border: 1px solid rgba(255,255,255,0.10);
```

### Directional Reveal Animations
Left-side content slides in from the left; right-side panels slide in from the right — triggered by `IntersectionObserver` as the user scrolls.

---

## 📞 Contact Info in Site

| Field | Value |
|---|---|
| 🏥 Clinic | CMH Lahore |
| 📞 Phone | +92 213 500 0000 |
| 📧 Email | care@drsamama.com |
| 🕐 Hours | Mon–Fri 10:00–19:00 · Sat 10:00–14:00 |

---

## 👨‍💻 Built By

**Taha Mazhar** — Designed and developed with ❤️ using Claude AI as a coding assistant.

[![GitHub](https://img.shields.io/badge/GitHub-TahaMazhar01-181717?style=flat-square&logo=github)](https://github.com/TahaMazhar01)

---

<div align="center">

**⭐ Star this repo if you like the design!**

</div>
