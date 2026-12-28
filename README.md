# TRAVELEPIC

An interactive, richly themed travel planner, live world map explorer, smart trip guide, and expense manager — built with **React + TypeScript + Vite + Tailwind CSS + Leaflet**.

## Highlights

- **Session-once Animated Intro (`#98EDFA`)**: Fluffy drifting clouds, rotating Earth globe, and sequential icons — Travel Bags, Pelican, Turkey, Flamingo, and London Bridge.
- **Private Per-User Encrypted Vault**: Accounts and trips are encrypted locally using the Web Crypto API (**PBKDF2 + AES-256-GCM**) keyed by each user's password and isolated per email hash. No user can see another user's saved data.
- **World Map Create Account / Profile Screen**: Transparent glassmorphic bubble form with photo upload or avatar presets, name, age, gender, email, and password.
- **Homepage & Right Sidebar**: Sidebar with **Account settings**, **My saved trips**, and **Sign out**. Empty state airplane dashboard reads *"Fasten your seat belt and plan a new trip"* with a `+` button.
- **My Saved Trips**: Each saved trip renders as a colorful illustrated suitcase. Tap any bag to view summary cards (cost, days, major places, live real-time countdown clock) and jump back to edit any section. Completed trips can be struck off, and trips can be deleted by **holding on the bag name** (or via the quick trash button).
- **Dynamic Watercolor "Plan Your Trip" Wizard**:
  - Opening paper planes flying with smoke trails.
  - Real-time country watercolor theme switching based on your **ATT** main destination (India, UK, USA, France, Japan, Italy, Egypt, Australia, Switzerland, Spain, Greece, and dynamic procedural themes for every other country!).
  - Split-screen multi-row place entry + live auto-scaling Leaflet map.
  - Full-screen red-pin map with one-time gendered plane animation (girl in plane / boy in plane / plane).
  - Red-and-pink dropdown date-range calendar.
  - Smart end-to-end nearest-cluster route optimizer + real-time nearby attractions (Wikipedia Geosearch + curated fallback) in a swipeable **blue/purple/white/green** card stack with top-right **Skip** button.
  - Finalized route map with hop-by-hop flying airplane animation + reorder editor.
  - Chronological interactive diagram with starting location and **clickable dotted → solid travel connectors**.
  - Editable Expense Manager table themed with **bubbles, sparkles, planes, and binoculars** + auto-calculated total budget.
  - Celebration screen with flying plane, clicking camera flash, packed bags, birds, and *"Trip planned"* text.

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to GitHub & Vercel

1. Initialize Git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial TRAVELEPIC release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/travelepic.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import your `travelepic` repository.
3. Vercel automatically detects **Vite** (configured with [`vercel.json`](./vercel.json)). Click **Deploy**.
