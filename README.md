# Wizarding World Family Pass (PWA)

A mobile-first Progressive Web App (PWA) built for **Marissa, Peter & Family** as a Christmas 2026 gift from **Ryan & Lee**.

## Features
- **Stage 1:** Tactile Owl-Post parchment envelope & Slytherin wax seal reveal with wand-spark particles.
- **Stage 2:** 3D tilt-reactive Emerald & Gold Park Tickets Pass (supports mobile gyroscope + touch) that flips to reveal Ryan & Lee's personal Christmas letter.
- **Stage 3 (Offline PWA Companion):**
  - Post-May 2027 trip date picker & live countdown
  - One-tap **Send Owl Post** SMS/text launcher
  - Filterable **Wizarding World Crew Guide** (12yo thrills, all-ages, snacks & AC)
  - Kid-friendly **Spellbook** with `<canvas>` particle effects
  - Cache-first Service Worker (`sw.js`) for offline use inside Universal Orlando queues

## Deploy to GitHub Pages (for Lee & Ryan)
1. Create a new repository on Lee's GitHub (e.g., `marissa-wizarding-world`) and add Ryan as a collaborator.
2. Push this folder's contents to `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial Wizarding World Family Pass PWA"
   git branch -M main
   git remote add origin https://github.com/<lee-username>/marissa-wizarding-world.git
   git push -u origin main
   ```
3. In GitHub: **Settings → Pages → Build and deployment → Deploy from a branch (`main` / `/ (root)`)**.
4. Share the live `https://<lee-username>.github.io/marissa-wizarding-world/` link!
