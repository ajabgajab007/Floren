# FLORÉN — Project & Collaboration Guide

A practical guide for continuing development on **FLORÉN** (Digital Floriculture Marketplace) while keeping contributions cleanly separated and avoiding merge conflicts.

---

## 1. Quick Start

Run all commands inside the `Floren/` directory:

```bash
cd Floren
npm install
npm run dev      # Starts dev server on localhost + local Wi-Fi (server.host: true)
npm run build    # Type-checks (tsc -b) and builds production bundle into dist/
npm run preview  # Serves the built dist/ folder locally
```

**Requirements:** Node.js 18+ and npm. All images are bundled locally in `public/images/`, so the app works offline once dependencies are installed.

---

## 2. Tech Stack

- **Framework:** React 18 + TypeScript + Vite 6
- **Routing:** `react-router-dom` v6 (`HashRouter` — safe for refreshing on static hosts)
- **Styling:** Tailwind CSS v3 + custom botanical theme tokens in `tailwind.config.js` and utility classes in `src/index.css`
- **Icons:** `lucide-react` (do not use emojis as UI icons)
- **Fonts:** Google Fonts — `Playfair Display` (headings) and `Inter` (UI & body copy)
- **Persistence:** Browser `localStorage` via `src/context/StoreContext.tsx`

---

## 3. Project Structure

```text
FLOREN PROJECT/
├── .gitignore                       # Excludes node_modules, dist, *.tsbuildinfo, secrets
├── AGENTS.md                        # Permanent rules for parallel doc updates & design consistency
├── README.md                        # GitHub overview, quick start & demo credentials
└── Floren/
    ├── public/images/               # Local wholesale flower photos (9 JPG files)
    ├── index.html                   # Font imports & document metadata
    ├── vite.config.ts               # Dev server configured with host: true for phone access
    ├── tailwind.config.js           # Brand color palette, fonts & shadows
    ├── PROJECT_GUIDE.md
    ├── PRESENTATION_GUIDE.md
    ├── CHANGELOG.md
    └── src/
    ├── main.tsx                     # App entry point
    ├── index.css                    # Reusable button/input/card classes & base styles
    ├── App.tsx                      # Route definitions & role-based route protection
    ├── types/
    │   └── index.ts                 # Shared TypeScript interfaces & option constants
    ├── utils/
    │   └── format.ts                # INR currency, date, unit & status badge helpers
    ├── data/
    │   └── seedData.ts              # 5 demo users, 8 flower listings, 3 sample orders
    ├── context/
    │   └── StoreContext.tsx         # Central state, auth, CRUD & localStorage sync
    ├── components/
    │   ├── Logo.tsx                 # FLORÉN botanical SVG logo & wordmark
    │   ├── PublicNavbar.tsx         # Responsive top bar for public pages
    │   ├── Footer.tsx               # Public footer & demo data disclaimer
    │   ├── AppShell.tsx             # Sidebar (desktop), drawer & bottom tab bar (mobile)
    │   ├── ProtectedRoute.tsx       # Strict buyer vs. seller route guard
    │   ├── FlowerCard.tsx           # Reusable marketplace product card
    │   ├── MarketplaceView.tsx      # Working search, multi-filters & sorting grid
    │   ├── FlowerDetailView.tsx     # Product specs, seller card & order request form
    │   ├── StatusBadge.tsx          # Unified order & listing status pills
    │   ├── ConfirmModal.tsx         # Delete/cancel confirmation dialog
    │   └── ToastContainer.tsx       # Transient notification toasts
    └── pages/
        ├── HomePage.tsx
        ├── PublicMarketplacePage.tsx
        ├── PublicFlowerDetailPage.tsx
        ├── LoginPage.tsx
        ├── RegisterPage.tsx
        ├── buyer/
        │   ├── BuyerDashboardPage.tsx
        │   ├── BuyerMarketplacePage.tsx
        │   ├── BuyerFlowerDetailPage.tsx
        │   ├── BuyerOrdersPage.tsx
        │   └── BuyerProfilePage.tsx
        └── seller/
            ├── SellerDashboardPage.tsx
            ├── SellerListingsPage.tsx
            ├── SellerAddEditListingPage.tsx
            ├── SellerOrdersPage.tsx
            └── SellerProfilePage.tsx
```

---

## 4. Shared Data Layer & Routes

### `localStorage` Keys
Defined in `src/context/StoreContext.tsx`:

| Key | Purpose |
| --- | --- |
| `floren_users_v1` | Registered buyer & seller accounts |
| `floren_listings_v1` | All flower listings (`active`, `draft`, `sold_out`) |
| `floren_orders_v1` | Buyer-to-seller order requests & status history |
| `floren_session_user_id_v1` | Currently logged-in user ID |

> **Resetting data during testing:** Open browser DevTools → Application → Local Storage → delete the four `floren_*` keys and refresh, or call `resetDemoData()` from `useStore()`.

### Key Rules to Preserve Data Sync
- Always read/write users, listings, and orders through `useStore()` — never create separate hard-coded sample arrays inside pages.
- Draft listings (`status: 'draft'`) are filtered out of `MarketplaceView`.
- When a seller accepts a `pending` order, `updateOrderStatus` automatically deducts the ordered quantity from the listing and marks it `sold_out` if remaining quantity hits `0`.
- Updating a seller's profile automatically syncs `sellerName`, `sellerContact`, `sellerPhone`, `sellerLocation`, and `sellerDescription` across their listings and orders.

### Demo Accounts (password: `password123`)
- **Buyer:** `ananya@kamatflorals.in` (Ananya Rao — Bengaluru, Karnataka)
- **Seller 1:** `ramesh@greenvalleynursery.in` (Green Valley Nursery — Mangalore, Karnataka)
- **Seller 2:** `prakash@deccanflora.in` (Deccan Flora Farms — Hosur, Tamil Nadu)
- **Seller 3:** `meera@nilgiriblooms.in` (Nilgiri Botanical Growers — Ooty, Tamil Nadu)
- **Seller 4:** `suresh@malnadpetals.in` (Malnad Petals Collective — Chickmagalur, Karnataka)

### Route Map
- **Public:** `/`, `/marketplace`, `/flowers/:id`, `/login`, `/register` (`?role=buyer` or `?role=seller`)
- **Buyer (role-guarded):** `/buyer/dashboard`, `/buyer/marketplace`, `/buyer/flowers/:id`, `/buyer/orders`, `/buyer/profile`
- **Seller (role-guarded):** `/seller/dashboard`, `/seller/listings`, `/seller/listings/new`, `/seller/listings/:id/edit`, `/seller/orders`, `/seller/profile`

---

## 5. How to Collaborate Without Merge Conflicts

To avoid colliding with existing work, follow these boundaries and Git habits:

### File Ownership Rules
- **Avoid editing unless coordinated first (high conflict risk):**
  - `src/types/index.ts`
  - `src/context/StoreContext.tsx`
  - `src/App.tsx`
  - `tailwind.config.js` and `src/index.css`
  - `src/data/seedData.ts`
- **Safe to work on in parallel (low conflict risk):**
  - Add new pages inside a dedicated folder (e.g., `src/pages/shared/` or `src/pages/seller/<feature>/`).
  - Add new standalone components in `src/components/`.
  - Add backend service modules inside a new `src/services/` folder (e.g., `src/services/api.ts`) so `StoreContext.tsx` only needs a single clean integration PR later.
  - Add extra flower photos to `public/images/` using unique lowercase kebab-case filenames.

### Recommended Git Workflow
1. **Never commit directly to `main`.** Pull latest changes first, then create a feature branch:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/your-feature-name
   ```
2. **Coordinate shared-file changes early.** If your feature needs a new field in `FlowerListing`, a new method in `StoreContext`, or a new route in `App.tsx`, message your teammate before modifying those files.
3. **Keep PRs small and single-purpose.** One feature per branch makes reviews and conflict resolution fast.
4. **Always run `npm run build` before pushing** to make sure TypeScript strict checks (`noUnusedLocals`, `noUnusedParameters`) pass with zero errors.

### Suggested Next Features (Non-Colliding)
If your teammate wants to extend the prototype cleanly without rewriting core screens:
1. **Backend Integration Layer (`src/services/`)** — Design REST API adapters (Express/FastAPI/Supabase) mirroring the `StoreContext` method signatures, ready to swap in behind a flag.
2. **Printable Order Summary / Receipt (`src/components/OrderReceiptModal.tsx`)** — Exportable invoice/summary view for accepted and completed orders.
3. **Public About / Contact Page (`src/pages/AboutPage.tsx`, `src/pages/ContactPage.tsx`)** — Dedicated pages linked from the navbar and footer.
4. **Seller Listing Analytics Helper (`src/utils/metrics.ts`)** — Lightweight calculations (total potential stock value, acceptance rate) displayed as a new card.
5. **Accessibility & Automated Tests (`src/__tests__/`)** — Unit tests for `format.ts`, filter logic, and order-quantity validation using Vitest.
6. **Reset Demo Data Button** — A subtle confirmation button inside Profile or Footer calling the existing `resetDemoData()` helper.

---

## 6. Visual Identity Rules (Keep Consistent)

Stick to the existing botanical green-dominant palette so new screens match the rest of FLORÉN:

| Role | Token / Hex |
| --- | --- |
| Primary (Deep Forest Green) | `forest-800` (`#1B3B2B`), hover `forest-700` (`#234935`) |
| Sidebar / Footer Dark Green | `forest-900` (`#132A1E`) |
| Secondary (Soft Sage) | `sage-50` (`#F5F7F5`), `sage-100` (`#E8EEEA`), `sage-500` (`#5F7A6B`) |
| Page Background (Warm Ivory) | `ivory-100` (`#F7F5F0`), borders `ivory-300` (`#E2DDD1`) |
| Cards | `bg-white` using `.surface-card` |
| Subtle Accent (Muted Rose) | `petal-400` / `petal-500` (`#B87F77` / `#A4645B`) — use sparingly for destructive actions, Sold Out, and Pending badges |
| Typography | `font-serif` (`Playfair Display`) for headings; `font-sans` (`Inter`) for body; add `.tabular` for prices, quantities, and IDs |

Reuse the existing component classes in `src/index.css`: `.btn-primary`, `.btn-secondary`, `.btn-subtle`, `.btn-danger-outline`, `.input-field` (`text-base` on mobile to prevent iOS zoom, `text-sm` on `sm+`), `.label-text`, `.surface-card`, `.tabular`, `.no-scrollbar`, and `.pb-safe`.

**Mobile & Desktop Conventions:**
- Dashboards render order tables on `md+` and stacked order cards on `< md` (`md:hidden`).
- Filter pills and status tabs use a single scrollable horizontal row on mobile (`overflow-x-auto no-scrollbar sm:flex-wrap`).
- Authenticated pages keep `pb-20 lg:pb-0` (handled by `AppShell`) so content clears the fixed mobile bottom tab bar.

---

## 7. Quick Verification Checklist Before Merging

- [ ] `npm run build` succeeds with zero TypeScript errors.
- [ ] New screens use existing Tailwind theme tokens (no neon greens or loud gradients).
- [ ] No emojis used as icons (use `lucide-react`).
- [ ] Role isolation still holds (buyers cannot access `/seller/*`, sellers cannot access `/buyer/*`).
- [ ] Seller edits and order status updates reflect immediately on both dashboards.
- [ ] Checked on both desktop (~1280px+) and mobile (~390px) viewports without horizontal overflow.
