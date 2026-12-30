# FLORÉN — Development Changelog & Activity Report

A chronological record of every build step, asset decision, documentation file, and UI upgrade completed for the **FLORÉN** college innovation prototype.

---

## 2026-12-30

### 6. GitHub Repository Setup & Automatic Mobile Dev Server
- **Root `.gitignore` (`FLOREN PROJECT/.gitignore`):** Excluded `node_modules/`, `dist/`, `build/`, `*.tsbuildinfo`, logs, `.env*`, and OS/editor files so only clean source code, assets, and documentation are committed to GitHub.
- **Root `README.md` (`FLOREN PROJECT/README.md`):** Added GitHub landing overview with quick-start instructions, PC + mobile browser access notes, demo accounts, and links to project documentation.
- **Mobile Network Access (`Floren/vite.config.ts`):** Added `host: true` under `server` so plain `npm run dev` now serves both `localhost:5173` (PC) and the local Wi-Fi `Network:` URL (phone browser) automatically without extra flags.
- **Git Initialization:** Initialized local Git repository on `main` and created the clean initial commit (ready to link to a GitHub remote and push).
- **Documentation Sync:** Updated `PROJECT_GUIDE.md` and `PRESENTATION_GUIDE.md` to reflect `.gitignore`, `README.md`, `AGENTS.md`, and `server.host: true`.
- **Verification:** `npm run build` (`tsc -b && vite build`) succeeded with zero errors (`dist/assets/index-Dp0O98K-.css`, 41.94 kB; `dist/assets/index-DLGpugKt.js`, 328.52 kB). Automated browser checks not run in this turn.

### 5. Permanent Workspace Rule for Parallel Documentation
- Added `AGENTS.md` at the workspace root (`FLOREN PROJECT/AGENTS.md`) so future sessions automatically keep `Floren/CHANGELOG.md`, `Floren/PROJECT_GUIDE.md`, and `Floren/PRESENTATION_GUIDE.md` updated alongside every code change.

### 4. Desktop & Mobile Responsive Polish
- **Viewport & Global CSS (`index.html`, `src/index.css`):**
  - Added `viewport-fit=cover` and botanical green `theme-color` (`#1B3B2B`).
  - Added `overflow-x: hidden` on `body` and `-webkit-tap-highlight-color: transparent`.
  - Enforced minimum touch target heights (`min-h-[40px]` / `min-h-[42px]`) on button utility classes.
  - Set `.input-field` to `text-base sm:text-sm` (`16px` on mobile) to prevent iOS Safari auto-zoom when tapping inputs.
  - Added `.no-scrollbar` and `.pb-safe` helper classes for swipeable filter rails and notched phones.
- **Mobile App Navigation (`src/components/AppShell.tsx`):**
  - Added a fixed **bottom tab bar** on mobile (`lg:hidden`) with pending-order badge counters alongside the existing desktop sidebar and mobile slide-out drawer.
  - Added `pb-20 lg:pb-0` on the content wrapper so footers and buttons clear the bottom bar.
  - Tightened mobile header height (`h-16 lg:h-[72px]`) and hamburger button touch box (`h-10 w-10`).
- **Mobile Cards & Swipeable Rails:**
  - Converted Recent Orders tables into stacked mobile cards (`md:hidden`) while retaining full tables on desktop (`hidden md:block`) in `BuyerDashboardPage.tsx` and `SellerDashboardPage.tsx`.
  - Converted category pills (`MarketplaceView.tsx`), order status tabs (`BuyerOrdersPage.tsx`, `SellerOrdersPage.tsx`), listing status tabs (`SellerListingsPage.tsx`), and demo photo pickers (`SellerAddEditListingPage.tsx`) into horizontal scrollable rows on phones.
  - Arranged Seller listing and order actions into tidy 2-column grids on mobile and full inline rows on desktop.
  - Adjusted `ToastContainer.tsx` to sit above the mobile bottom bar (`bottom-20 lg:bottom-5`) and stacked `ConfirmModal.tsx` / listing form action buttons full-width on narrow screens.
  - Refined `HomePage.tsx` hero spacing and 3-column stat strip for 360–390px viewports.
  - Adjusted `FlowerDetailView.tsx` padding and header wrapping on narrow screens.
- **Network Testing:** Restarted Vite dev server with `--host` so the site can be opened on both desktop (`localhost:5173`) and a real phone on the same Wi-Fi network.
- **Documentation Sync:** Updated `PROJECT_GUIDE.md` and `PRESENTATION_GUIDE.md` with the new mobile architecture, CSS helpers, and `--host` command.
- **Verification:** `npm run build` (`tsc -b && vite build`) succeeded with zero errors (`dist/assets/index-Dp0O98K-.css`, `41.94 kB`; `dist/assets/index-DLGpugKt.js`, `328.52 kB`).

### 3. Documentation & Presentation Prep
- Created `PROJECT_GUIDE.md` covering setup, folder architecture, `localStorage` keys, route map, demo accounts, Git branching workflow, high-risk shared files vs. safe parallel folders, and visual design tokens for teammate collaboration.
- Created `PRESENTATION_GUIDE.md` covering project purpose, problem/solution, full technology breakdown (and how each is used), client-side `localStorage` database architecture + future PostgreSQL/REST upgrade path, complete feature list, 5-minute live demo script, and Q&A cheat sheet.

### 2. Local Wholesale Flower Photography
- Generated 6 bespoke editorial images saved under `Floren/public/images/`:
  - `hero-flowers.jpg` (sunlit greenhouse packing table)
  - `jasmine.jpg` (Mogra buds in woven bamboo basket)
  - `marigold.jpg` (bulk marigold crate)
  - `orchids.jpg` (dendrobium orchids in kraft export box)
  - `chrysanthemums.jpg` (bunched chrysanthemums in wooden crate)
  - `white-roses.jpg` (ivory roses in kraft sleeves)
- Image generation reached its quota after those 6; downloaded the remaining 3 locally from Wikimedia Commons so all 9 images work offline:
  - `tuberose.jpg` (`Polianthes tuberosa`)
  - Replaced initial `red-roses.jpg` (dark shop background) and `gerbera.jpg` (black studio background) after visual inspection with daylight photos (`Red roses in the garden.jpg` and `Gerberas - Flickr - Henry Hemming.jpg`).
- Updated `Gerbera` variety caption in `src/data/seedData.ts` to *"Coral, Blush & Amber Mix"* to match the final photo.

### 1. Initial Full-Stack Prototype Build (`Floren/`)
- Scaffolded React 18 + TypeScript + Vite 6 + Tailwind CSS v3 + `react-router-dom` v6 (`HashRouter`) + `lucide-react`.
- Configured botanical green-dominant theme in `tailwind.config.js` and `src/index.css` (`Playfair Display` + `Inter`).
- Implemented shared state & persistence (`src/context/StoreContext.tsx`, `src/types/index.ts`, `src/data/seedData.ts`, `src/utils/format.ts`) with 5 seeded users, 8 wholesale flower listings, and 3 sample orders.
- Built Public pages (`HomePage`, `PublicMarketplacePage`, `PublicFlowerDetailPage`), Authentication (`LoginPage`, two-step `RegisterPage`), and strict role separation (`ProtectedRoute`).
- Built complete Buyer Portal (Dashboard, Explore Flowers with working search/filters/sorting, Flower Details with validated order calculator, My Orders with cancel flow, Profile).
- Built complete Seller Portal (Dashboard, Add/Edit Flowers with `FileReader` image upload previews + sample picker + Draft/Publish, My Listings management with confirm-delete, Incoming Orders with Accept/Reject/Ready for Dispatch/Complete and automatic stock deduction, Profile).
- **Verification:** `npm run build` (`tsc -b && vite build`) passed with zero TypeScript or bundler errors.
- **Note on Browser QA:** Automated browser testing was stopped when the user pressed **Stop** to take over `http://localhost:5173/` directly, so end-to-end automated click verification was not completed.

---

## Maintenance Note
Keep this file updated after each meaningful change (feature, fix, or refactor) alongside `PROJECT_GUIDE.md` and `PRESENTATION_GUIDE.md` whenever routes, components, `localStorage` keys, or technologies change.
