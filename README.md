<div align="center">

# HANTAR

**UI/UX Case Study & Interactive Prototype — Everyday Food Delivery with Built-In Expense Tracking**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Dependencies](https://img.shields.io/badge/Dependencies-0-14532D?style=flat-square)
![WCAG AA](https://img.shields.io/badge/WCAG_AA_Contrast-0_Failures-22C55E?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-0F172A?style=flat-square)

<br>

<img src="assets/hantar-logo-board.png" alt="Hantar Logo Exploration — Three geometric vector concepts and wordmark lockups" width="880">

<br>

[Live Demo (Vercel)](https://hantar-portofolio.vercel.app) · [Overview](#overview) · [User Flow](#user-flow) · [Core Screens](#core-screens) · [Interactive Prototypes](#interactive-prototype-modes) · [Design System](#design-system--tokens) · [Audit](#accessibility--design-audit-before--after) · [Customize](#fork--customize-for-your-own-portfolio)

</div>

---

## Overview

**Hantar** is an end-to-end mobile UI/UX case study for a daily food-delivery application designed around two user goals that are rarely solved together:

1. **Frictionless browse-first ordering** — new users land directly on the Home screen and can browse restaurants, menus, and pricing in Guest Mode before being asked to sign in.
2. **Built-in expense control** — weekly and monthly meal spending summaries sit directly in the primary tab bar, keeping daily food orders transparent against a personal budget cap.

This showcase website is built in pure **HTML, CSS, and vanilla JavaScript** with zero build steps or framework lock-in, so anyone can clone it, swap in their own case study, and deploy in under a minute.

---

## User Flow

```mermaid
flowchart LR
  A["01. Home<br/>(Browse-First)"] --> B["02. Search"]
  A --> C["03. Restaurant Detail"]
  B --> C
  C --> D["04. Cart"]
  D --> E["06. Voucher"]
  E --> F["05. Checkout<br/>(Rp 72.000)"]
  D --> F
  F --> G["09. Payment Success"]
  G --> H["10. Live Tracking"]
  H --> I["12. Messages"]
  A --> J["13. Expense Summary<br/>(Weekly / Monthly)"]
```

---

## Core Screens

All 21 mobile screens and 2 overlays were designed in **FigCraft** and exported at `2x` PNG resolution:

| 01. Home (Browse-First) | 05. Order Confirmation | 10. Live Tracking | 13. Expense Summary |
| :---: | :---: | :---: | :---: |
| <img src="assets/hantar-home.png" alt="01. Hantar Home screen" width="190"> | <img src="assets/hantar-checkout.png" alt="05. Hantar Order Confirmation screen" width="190"> | <img src="assets/hantar-tracking.png" alt="10. Hantar Live Tracking screen" width="190"> | <img src="assets/hantar-rekap.png" alt="13. Hantar Weekly Expense Summary screen" width="190"> |

<details>
<summary><strong>View additional screens (Search, Restaurant Detail, Cart, Voucher, Payment, Messages, Profile, Registration)</strong></summary>
<br>

| 02. Search & Results | 03. Restaurant Detail | 04. Cart | 06. Voucher Picker |
| :---: | :---: | :---: | :---: |
| <img src="assets/hantar-search.png" alt="02. Hantar Search screen" width="190"> | <img src="assets/hantar-resto.png" alt="03. Hantar Restaurant Detail screen" width="190"> | <img src="assets/hantar-cart.png" alt="04. Hantar Cart screen" width="190"> | <img src="assets/hantar-voucher.png" alt="06. Hantar Voucher screen" width="190"> |

| 09. Payment Success | 12. Messages & Alerts | 14. User Profile | 19. Registration (Post-Audit) |
| :---: | :---: | :---: | :---: |
| <img src="assets/hantar-success.png" alt="09. Hantar Payment Success screen" width="190"> | <img src="assets/hantar-messages.png" alt="12. Hantar Messages screen" width="190"> | <img src="assets/hantar-profile.png" alt="14. Hantar Profile screen" width="190"> | <img src="assets/hantar-register.png" alt="19. Hantar Registration screen" width="190"> |

</details>

---

## Showcase Architecture & Motion System

- **Precision Drafting Grid:** `0px` architectural corners, `1px` hairline borders, `+` crosshair registration marks, and an instant **Dark / Light** theme toggle.
- **Choreographed Hero & Orbital Canvas:** Staggered letter entrance (`H A N T A R`), blur-to-sharp subcopy reveal, and a 60fps HTML5 2D Canvas orbiting 6 real Hantar screen tiles with colored orbital arcs and subtle cursor parallax.
- **Calibrated Ruler Rail (`60px`):** Fixed right-edge vertical ruler showing live scroll percentage (`000%–100%`), calibrated ticks, and clickable section jumps (`00–05`).
- **Directional Scroll Reveals & Sticky Scrollytelling:** Left/right drafting entrances, staggered grid reveals, animated audit counters, sticky section index bars, and a sticky phone frame synced to scroll chapters.
- **Smooth Scroll & Accessibility:** Trackpad-friendly Lenis smooth scroll (`lerp: 0.12`), full keyboard support (`Esc`, `←`, `→` in Lightbox), and automatic static fallback for `prefers-reduced-motion`.

---

## Interactive Prototype Modes

The **`#prototipe`** section provides three ways to experience **Hantar** directly in the browser:

| Mode | What It Does | Best For |
| :--- | :--- | :--- |
| **1. Local Clickable Prototype** | 11 exported screens wired with percentage-based interactive hotspots, 5 active bottom tabs, `HOTSPOT: ON/OFF` toggle, and Back history. | Instant zero-latency review with zero login walls |
| **2. Live Mini-Demo (State Engine)** | Real interactive HTML/CSS/JS Checkout → Weekly Expense Summary simulation with live quantity steppers, minimum-spend voucher validation, empty-cart guard, and real-time budget progress bar + 7-day chart updates. | Demonstrating product logic, edge cases, and state transitions |
| **3. Figma Embed (`iframe`)** | Paste any public Figma Prototype URL (imported from [Hantar-WireFlow.fig](Hantar-WireFlow.fig)) or pre-bind it via `data-figma-url`. | Live sync when iterating directly in Figma |

---

## Design System & Tokens

### Color Palette

| Role | Token | Value | Preview |
| :--- | :--- | :--- | :---: |
| **Hantar Brand Green** | `--accent` (Light) | `#14532D` | ![#14532D](https://img.shields.io/badge/%20-14532D?style=flat-square&color=14532D) |
| **Signal Emerald** | `--accent` (Dark) | `#22C55E` | ![#22C55E](https://img.shields.io/badge/%20-22C55E?style=flat-square&color=22C55E) |
| **Accessible Amber** | `--accent-warm` (Light) | `#B45309` | ![#B45309](https://img.shields.io/badge/%20-B45309?style=flat-square&color=B45309) |
| **Obsidian Ground** | `--bg` (Dark) | `#0B0C0E` | ![#0B0C0E](https://img.shields.io/badge/%20-0B0C0E?style=flat-square&color=0B0C0E) |
| **Drafting Paper** | `--bg` (Light) | `#F6F6F4` | ![#F6F6F4](https://img.shields.io/badge/%20-F6F6F4?style=flat-square&color=F6F6F4) |

### Typography

- **Display:** `Archivo` (700/800) — geometric architectural headlines & wordmark
- **Editorial Accent:** `Instrument Serif` (italic) — high-contrast emphasis words
- **Body Copy:** `Inter` (400/500/600) — clean neutral reading text
- **Technical Chrome:** `JetBrains Mono` (400/600/700) — navbar, ruler rail, section index bars, and live state readout

---

## Accessibility & Design Audit (Before → After)

All 21 screens were audited for WCAG contrast, typography legibility, layout spacing, and UX flow logic before publication:

| Audit Dimension | Before | After | Summary of Fixes |
| :--- | :---: | :---: | :--- |
| **WCAG 4.5:1 Color Contrast** | 14 failures | **0 failures** | Darkened amber `#D97706` → `#B45309` / `#92400E` and secondary slate `#94A3B8` → `#64748B` |
| **Undersized Text (`10px`)** | 43 layers | **0 layers** | Raised all body/metadata labels to `11px–12px` with zero clipping |
| **4px Grid, Radii & Borders** | 84 issues | **0 issues** | Snapped spacing, corner radii, and border opacities to a consistent scale |
| **Registration & OTP Flow** | Mixed on 1 screen | **2 clear steps** | Separated premature OTP inputs into the post-submit verification step |

---

## Project Structure

```text
hantar-portofolio/
├── index.html             # Main showcase, 3 prototype modes, scrollytelling & lightbox
├── styles.css             # Dark/Light tokens, drafting grid, ruler rail & motion system
├── script.js              # Orbital canvas, Lenis, ruler rail, hotspot player & state engine
├── Hantar-WireFlow.fig    # Exported .fig source file from FigCraft (Figma-compatible)
├── LICENSE                # MIT License
└── assets/                # 12 Hantar mobile screens + logo exploration board (2x PNG)
```

---

## Local Development

```bash
git clone https://github.com/entitas-L/hantar-portofolio.git
cd hantar-portofolio
python3 -m http.server 8124
```

Open **`http://localhost:8124`** in your browser.

---

## Fork & Customize for Your Own Portfolio

Want to reuse this template for your own UI/UX case study? Everything is plain HTML/CSS/JS:

1. **Brand & Copy:** Edit the wordmark, section text, and contact email in `index.html`.
2. **Colors & Theme:** Update the CSS custom properties under `:root` and `[data-theme="light"]` at the top of `styles.css`.
3. **Screens & Hotspots:** Replace the PNGs in `assets/` and adjust the percentage coordinates inside the `screens` map in `script.js`.
4. **Deploy:** Import your fork to **Vercel** (Framework Preset: `Other`, empty build command) or enable **GitHub Pages** (`main` branch, `/ (root)`).

---

## Design Inspiration & Credits

- **Web Showcase Aesthetic:** The precision drafting layout, `1px` architectural hairline grid, orbital hero dial, and right-edge calibrated ruler rail are inspired by **[ArtCraft](https://getartcraft.com)**.
- **UI/UX Design Tooling:** Mobile screens, wireflows, and logo concepts were crafted using **FigCraft** (part of the ArtCraft ecosystem).

---

## License

This project is open source and licensed under the **[MIT License](LICENSE)** — anyone is free to clone, modify, learn from, and build upon it.
