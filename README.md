# FLORÉN — Digital Floriculture Marketplace

A responsive wholesale **floriculture marketplace** prototype connecting flower growers, farmers, and nurseries directly with buyers. Built as a college innovation project with a botanical green-dominant aesthetic and synchronized Buyer & Seller portals.

> **Prototype Note:** Listings, quantities, and INR prices are demonstration data persisted in browser `localStorage` (no live backend or payment gateway).

---

## Quick Start

```bash
cd Floren
npm install
npm run dev
```

`npm run dev` now binds to your local network automatically (`server.host: true`), so you get **both**:
- **PC / Laptop:** `http://localhost:5173/`
- **Mobile Phone (same Wi-Fi):** the **`Network:`** URL printed in the terminal (open it in Chrome or Safari with `http://`, not `https://` — not Expo Go).

### Demo Accounts (Password: `password123`)
- **Buyer:** `ananya@kamatflorals.in`
- **Seller:** `ramesh@greenvalleynursery.in` *(also `prakash@deccanflora.in`, `meera@nilgiriblooms.in`, `suresh@malnadpetals.in`)*

### Production Build
```bash
cd Floren
npm run build
npm run preview
```

---

## Project Documentation
- [Floren/PROJECT_GUIDE.md](Floren/PROJECT_GUIDE.md) — Architecture, routes, `localStorage` keys, and Git collaboration rules
- [Floren/PRESENTATION_GUIDE.md](Floren/PRESENTATION_GUIDE.md) — Full tech stack, database schema, features, 5-minute demo script, and Q&A sheet
- [Floren/CHANGELOG.md](Floren/CHANGELOG.md) — Chronological record of all changes and verification status
- [AGENTS.md](AGENTS.md) — Workspace rules for keeping code and documentation synchronized
