# FLORÉN — Complete Presentation & Technical Reference Guide

A comprehensive, presentation-ready document explaining **what FLORÉN is**, **every technology used and how it works in the codebase**, **the data storage/database architecture**, **every feature**, and **how to run a live demo** confidently during your presentation.

---

## 1. Purpose of the Application

### What is FLORÉN?
**FLORÉN** is a digital B2B / wholesale **floriculture marketplace** that connects flower growers, farmers, and nurseries directly with buyers (florists, event decorators, temple/garland suppliers, and wholesale traders).

### The Problem It Solves
Traditional flower trading often depends on:
- Scattered phone calls and personal middlemen
- Unclear daily pricing and hidden margins
- Difficulty comparing available quantities, grades, and harvest freshness across regions
- Limited digital visibility for small and mid-sized flower growers

### How FLORÉN Solves It
- **Price Transparency:** Every listing clearly displays the INR price per wholesale unit (`kg`, `bunch`, `stem`, `box`), minimum order quantity, and available stock.
- **Direct Connection:** Buyers view grower profiles, farm locations, and contact details directly and submit structured order requests without unnecessary intermediaries.
- **Unified Live Workflow:** When a seller adds or updates a flower lot, buyers see it immediately; when a buyer requests an order, the seller can accept, reject, dispatch, or complete it with synchronized status updates.
- **Trade-First Focus:** Unlike conventional bouquet-gifting websites, FLORÉN is modeled around real bulk floriculture units and harvest specifications (grade, harvest date, availability window, delivery vs. pickup).

### Target Users (Two Clear Roles)
1. **Buyer** — Discovers flowers, compares prices, submits quantity-validated order requests, and tracks order fulfillment.
2. **Seller** — Creates a farm/nursery profile, publishes flower listings with photographs and stock details, updates prices/availability, and manages incoming buyer orders.

> **Prototype Transparency:** All sample flower lots, seller names, and INR prices in this build are **demonstration data**, not live market quotations. No real payment gateway or third-party backend is integrated so the prototype stays clean, reliable, and easy to demonstrate.

---

## 2. Technologies Used (and *How* Each Is Used)

Every dependency and browser technology in `Floren/` serves a specific purpose:

| Technology | Version / Type | How It Is Used in FLORÉN | Where in the Code |
| --- | --- | --- | --- |
| **React** | `^18.3.1` (UI library) | Builds the interface as reusable, modular components (cards, modals, forms, sidebars) driven by reactive state so UI updates instantly when data changes. | `src/main.tsx`, `src/App.tsx`, `src/components/*`, `src/pages/*` |
| **TypeScript** | `^5.6.3` (Language) | Enforces strict compile-time typing (`strict: true`, `noUnusedLocals`, `noUnusedParameters`) for `User`, `FlowerListing`, `Order`, categories, units, and status values to catch bugs before runtime. | `src/types/index.ts`, `tsconfig.app.json`, all `.ts`/`.tsx` files |
| **Vite** | `^6.0.3` (Build tool & dev server) | Provides instant hot-module replacement (HMR) during development (with `server.host: true` so both PC and phones on the same Wi-Fi can access it) and compiles/bundles the project into optimized static HTML/CSS/JS inside `dist/` for deployment. | `vite.config.ts`, `package.json` |
| **Tailwind CSS** | `^3.4.16` (CSS framework) | Implements the custom botanical green-dominant design system via design tokens (`forest`, `sage`, `ivory`, `petal`, `charcoal`) and responsive grid/flexbox layouts across desktop, tablet, and mobile. | `tailwind.config.js`, `postcss.config.js`, `src/index.css` |
| **React Router DOM** | `^6.28.0` (Routing) | Manages client-side navigation using `HashRouter` (prevents 404 errors when refreshing nested routes on static hosts) and powers role-based route protection (`ProtectedRoute`). | `src/App.tsx`, `src/components/ProtectedRoute.tsx` |
| **Lucide React** | `^0.468.0` (Icon library) | Supplies clean, consistent vector line icons across buttons, navigation, forms, stats, and metadata rows — zero emojis used as UI icons. | Imported across components & pages |
| **Google Fonts** | Web fonts | Loads **`Playfair Display`** (editorial serif for headings and logo wordmark) and **`Inter`** (clean sans-serif for interface text, tables, and forms). | `index.html`, `src/index.css`, `tailwind.config.js` |
| **HTML5 `localStorage` API** | Browser storage | Acts as the prototype's client-side database so users, flower listings, orders, and the logged-in session persist across page refreshes. | `src/context/StoreContext.tsx` |
| **React Context API** | Built-in state management | Creates a single shared source of truth (`StoreProvider` + `useStore()`) connecting public pages, Buyer screens, and Seller screens without passing props manually through dozens of components. | `src/context/StoreContext.tsx` |
| **HTML5 `FileReader` API** | Browser API | Converts seller-uploaded flower photographs into Base64 Data URLs for instant live previews and local storage without needing an external file server or cloud bucket. | `src/pages/seller/SellerAddEditListingPage.tsx` |
| **JavaScript `Intl` API** | Built-in formatting | Formats prices strictly in Indian Rupees (`₹350`, `₹3,500`) using `en-IN` locale grouping (`Intl.NumberFormat`) and readable dates (`Intl.DateTimeFormat`). | `src/utils/format.ts` |
| **Inline SVG** | Vector graphic | Renders the custom **FLORÉN** botanical emblem cleanly at any screen size and DPI with zero pixelation. | `src/components/Logo.tsx` |
| **Local Image Assets** | Static JPG files | Bundles 9 wholesale flower & greenhouse photographs in `public/images/` so the app renders crisp photography even without internet access (offline-safe during live demos). | `public/images/*.jpg` |

### Why No External State Library (like Redux) or Heavy Backend Was Needed
For a college innovation prototype, React Context + TypeScript + `localStorage` keeps the architecture **simple, readable, zero-configuration, and 100% reliable during a live presentation** (no cloud server sleeping, no API keys expiring, no Wi-Fi drop breaking the demo). At the same time, all state methods are cleanly isolated in `StoreContext.tsx`, so swapping in a real REST API later requires minimal changes to the UI pages.

---

## 3. Database & Data Persistence Explained

> **Short answer for your presentation:** This prototype does **not** use a separate remote database server (like MySQL, PostgreSQL, or MongoDB). Instead, it uses **client-side persistent storage (`window.localStorage`)** managed through a centralized React Context (`StoreContext.tsx`) that behaves like a structured relational data store.

### What Is Stored (The 4 `localStorage` Collections)

| Storage Key | Data Type | What It Stores |
| --- | --- | --- |
| `floren_users_v1` | `User[]` | All registered Buyer and Seller accounts (seeded with 5 demo accounts on first load) |
| `floren_listings_v1` | `FlowerListing[]` | Every flower lot created by sellers (`active`, `draft`, `sold_out`) — seeded with 8 listings |
| `floren_orders_v1` | `Order[]` | Every order request placed by buyers, linked to both `buyerId`, `sellerId`, and `listingId` — seeded with 3 sample orders |
| `floren_session_user_id_v1` | `string \| null` | The ID of the currently logged-in user (persists login across refreshes) |

### Data Schemas & Relationships

```text
User (1) ──────────< FlowerListing (many)
  id (PK)               id (PK)
  role ('buyer'|'seller')  sellerId (FK → User.id)
  name                  name, category, variety, description
  businessName?         images[]
  email                 price, currency ('INR'), unit ('kg'|'bunch'|'stem'|'box')
  phone                 availableQuantity, minOrderQuantity
  password*             harvestDate, availableUntil, grade
  location              city, state, deliveryOption
  businessDescription?  status ('active'|'draft'|'sold_out')
  createdAt             createdAt, updatedAt

User (buyer) (1) ──< Order (many) >── (1) FlowerListing
User (seller)(1) ──<              >── (1) User (seller)
                        id (PK)
                        listingId (FK → FlowerListing.id)
                        buyerId (FK → User.id)
                        sellerId (FK → User.id)
                        flowerName, flowerImage, category, unit, pricePerUnit
                        quantity, totalAmount
                        status ('pending'|'accepted'|'rejected'|'ready_for_dispatch'|'completed'|'cancelled')
                        notes?, createdAt, updatedAt
```
*\*In this prototype, passwords are stored as plain text solely for local simulation — in production, passwords must always be hashed on a backend server (e.g., `bcrypt` or `Argon2`) and never stored client-side.*

### How Data Stays Synchronized Across Both Roles
Because **both** the Buyer interface and Seller interface read from the same `StoreContext` and `localStorage` keys:
1. **Seller creates/publishes a listing** → added to `listings` → immediately saved to `floren_listings_v1` → appears in `My Listings`, Public Marketplace, and Buyer `Explore Flowers`.
2. **Seller edits price, quantity, or marks Sold Out** → updates that exact object by `id` → Buyer Marketplace reflects the change instantly and blocks new orders if Sold Out.
3. **Buyer submits an order** → validates `minOrderQuantity ≤ quantity ≤ availableQuantity` → creates an `Order` with `status: 'pending'` → appears immediately in both Buyer `My Orders` and Seller `Orders`.
4. **Seller accepts a pending order** → updates order status to `'accepted'` **and automatically deducts the ordered quantity from the listing's `availableQuantity`** (setting `status: 'sold_out'` if remaining stock hits `0`).
5. **Seller updates profile details** → cascades updated `sellerName`, `sellerContact`, `sellerPhone`, `sellerLocation`, and `sellerDescription` into all of their listings and orders.

### Important Limitation to Know (Honest Presentation Answer)
Because `localStorage` lives **inside a single browser profile on one device**:
- Refreshing the page preserves all data.
- Logging out of Seller and logging into Buyer **in the same browser** shows full real-time synchronization.
- Two **different** laptops or browsers (e.g., Chrome vs. Incognito) have separate `localStorage` instances and will not see each other's newly added listings until connected to a shared backend database.

### How to Upgrade to a Production Database (Future Scope)
If judges or professors ask *"How would you take this live?"*, your exact roadmap is:
- **Database:** PostgreSQL (e.g., via **Supabase** or **Neon**) or MongoDB with 3 normalized tables: `users`, `listings`, and `orders` (matching the exact TypeScript interfaces in `src/types/index.ts`).
- **Backend API:** Node.js + Express (or FastAPI) exposing REST endpoints (`POST /auth/login`, `GET /listings`, `POST /listings`, `PATCH /listings/:id`, `POST /orders`, `PATCH /orders/:id/status`).
- **Auth & Security:** JWT / HTTP-only session cookies + password hashing (`bcrypt`) + server-side role checks and stock transactions.
- **Image Storage:** Cloud object storage (Cloudinary, AWS S3, or Supabase Storage) instead of Base64 Data URLs in `localStorage`.
- **Clean Swap Point:** Replace the `useState`/`localStorage` internals inside `src/context/StoreContext.tsx` with API calls — none of the UI pages need to be rewritten.

---

## 4. Complete Feature Breakdown

### A. Public Landing Page & Discovery
- **Responsive Navbar:** Brand logo, `Home`, `Explore Flowers`, `About Us` smooth scroll, `Login`, `Get Started` (switches to `Dashboard` + `Logout` when signed in).
- **Editorial Hero Section:** Wholesale greenhouse photograph, `"Connecting Flowers to Opportunities."` headline, supporting text, live stat counters (active listings, verified farms, growing regions), and two CTAs (`Explore Flowers`, `Sell Your Flowers`).
- **Featured Flowers Grid:** Displays 8 active wholesale listings with photo, category tag, availability badge, variety, seller name, location, INR price/unit, available quantity, and `View Details`.
- **How FLORÉN Works:** Clear 3-step visual workflow (List → Discover & Compare → Connect & Order).
- **Benefits / About Us Section:** Highlights price transparency, direct connections, market accessibility, grower visibility, and easy discovery.
- **Footer:** Logo, description, navigation links, contact details, prototype demonstration data notice, and copyright.

### B. Authentication & Strict Role Separation
- **Login Page (`#/login`):** Email, password with show/hide toggle, inline validation errors, forgot-password prototype explanation, and **one-click demo credential buttons** for quick testing.
- **Two-Step Registration (`#/register`):**
  - Step 1 asks `"How would you like to use FLORÉN?"` with visually distinct **Buyer** and **Seller** cards.
  - Step 2 displays role-specific forms (Seller includes business/farm name, contact person, and optional business description; Buyer includes full name, phone, email, location, password confirmation).
- **Role Guard (`ProtectedRoute`):** Prevents a logged-in Buyer from opening `/seller/*` pages and prevents a logged-in Seller from opening `/buyer/*` pages by redirecting them safely to their own dashboard.

### C. Buyer Portal
- **Dashboard (`#/buyer/dashboard`):** Personalized greeting (`"Welcome back, [Name]!"`), 4 summary stat cards (`Total`, `Pending`, `Accepted`, `Completed`), **Recently Added Flowers** grid, and **Your Recent Orders** table.
- **Explore Flowers Marketplace (`#/buyer/marketplace` & `#/marketplace`):**
  - Real-time search across flower names, varieties, categories, sellers, and locations.
  - Working filters: **Category** (`Roses`, `Jasmine`, `Marigold`, `Orchids`, `Chrysanthemums`, `Gerbera`, `Tuberose`, `Other Flowers`), **Location**, **Seller**, **Min/Max Price (₹)**, and **Availability** (`Available Only`, `Low Stock`, `Include Sold Out`).
  - Sorting: `Recently Added`, `Price: Low to High`, `Price: High to Low`.
  - Quick category filter pills, live result count, `Reset filters`, and clean empty state.
- **Flower Details Page (`#/buyer/flowers/:id` & `#/flowers/:id`):** Multi-image viewer, full description, lot specifications (`Available Qty`, `Minimum Order`, `Quality Grade`, `Harvest Date`, `Available Until`, `Fulfillment`), Seller Information card with contact details, and interactive **Order Request calculator** (auto-computes estimated total in INR and validates against min/available stock).
- **My Orders (`#/buyer/orders`):** Filter tabs for every status (`All`, `Pending`, `Accepted`, `Ready for Dispatch`, `Completed`, `Rejected`, `Cancelled`), visual status badges, order notes, reference IDs, and **Cancel Order** with confirmation modal for pending requests.
- **Profile (`#/buyer/profile`):** Editable name, email, phone, and location with inline validation and read-only account type indicator.

### D. Seller Portal
- **Dashboard (`#/seller/dashboard`):** Personalized greeting (`"Welcome back, [Business Name]!"`), 4 stat cards (`Active Listings`, `Total Available Qty`, `Pending Orders`, `Completed Orders`), **My Recent Listings** with quick Edit buttons, `+ Add New Flowers` CTA, and **Recent Incoming Orders** table.
- **Add / Edit Flowers (`#/seller/listings/new` & `#/seller/listings/:id/edit`):**
  - Organized sections: *Flower Information*, *Pricing Information* (`INR`, unit: `kg` / `bunch` / `stem` / `box`), *Availability Information* (qty, min order, grade, harvest date, available until), and *Location & Delivery*.
  - Real photo upload (up to 5 images, max 2 MB each, live preview & cover badge) **plus** quick-select demo flower photos for smooth live demonstrations.
  - Full field-by-field validation (`Save as Draft` or `Publish Listing`).
- **My Listings (`#/seller/listings`):** Filter tabs (`All`, `Active`, `Draft`, `Sold Out`), live badges including automatic `Low Stock` detection, and actions: `View`, `Edit`, `Mark Sold Out` / `Publish`, and `Delete` (with confirmation modal).
- **Incoming Orders (`#/seller/orders`):** Shows buyer name, location, phone, requested quantity, order value, buyer notes, and workflow buttons:
  - `Pending` → **Accept Order** or **Reject Order**
  - `Accepted` → **Mark Ready for Dispatch** or **Complete**
  - `Ready for Dispatch` → **Mark as Completed**
- **Profile (`#/seller/profile`):** Editable business/farm name, contact person, email, phone, location, and business description (changes propagate across listings and orders).

### E. UI / UX Craft & Visual Design System
- **Palette (Botanical Green-Dominant):**
  - Deep Forest Green: `#1B3B2B` (`forest-800`), Dark Sidebar/Footer: `#132A1E` (`forest-900`)
  - Soft Sage Green: `#E8EEEA` (`sage-100`), `#F5F7F5` (`sage-50`), `#5F7A6B` (`sage-500`)
  - Warm Ivory Background: `#F7F5F0` (`ivory-100`), Hairline Borders: `#E2DDD1` (`ivory-300`)
  - White Content Cards: `#FFFFFF` with subtle botanical shadows
  - Dark Charcoal Typography: `#1F2421` (`charcoal-900`), `#5F6963` (`charcoal-500`)
  - Subtle Dusty Rose Accent (sparingly used): `#A4645B` (`petal-500`)
- **Responsive Design (Desktop + Mobile):**
  - **Desktop (`lg+`):** Fixed botanical green left sidebar, full multi-column grids (3–4 columns), full data tables, and right-aligned action bars.
  - **Mobile (`< md` / `< lg`):** Collapsible hamburger menu drawer **plus** a fixed bottom tab bar (`Dashboard`, `Explore`/`Listings`, `Add` for sellers, `Orders`, `Profile`) with pending-order badges and safe-area padding (`pb-safe`).
  - **Tables → Cards:** Dashboard Recent Orders automatically switch from full tables (`md+`) to scannable mobile cards (`< md`).
  - **Touch Ergonomics:** Single-row swipeable category pills and order/listing status tabs (`.no-scrollbar`), `40–42px+` tap targets, stacked full-width modal/form buttons, `16px` mobile inputs to prevent iOS Safari auto-zoom, and toasts positioned above the bottom tab bar.
- **Polish & Feedback:** Toast notifications, confirmation modals for destructive actions, tabular numerals (`tabular-nums`) for aligned INR prices and quantities, clear empty states, and smooth subtle transitions.

---

## 5. Seeded Sample Data (8 Listings & 5 Accounts)

### Sample Flower Listings
| Flower | Category | Seller | Location | Price / Unit | Qty |
| --- | --- | --- | --- | --- | --- |
| Jasmine | Jasmine | Green Valley Nursery | Mangalore, Karnataka | ₹350 / kg | 40 kg |
| Marigold | Marigold | Deccan Flora Farms | Hosur, Tamil Nadu | ₹120 / kg | 120 kg |
| Red Roses | Roses | Deccan Flora Farms | Hosur, Tamil Nadu | ₹250 / bunch | 85 bunches |
| Orchids | Orchids | Nilgiri Botanical Growers | Ooty, Tamil Nadu | ₹800 / box | 24 boxes |
| Chrysanthemums | Chrysanthemums | Nilgiri Botanical Growers | Ooty, Tamil Nadu | ₹180 / kg | 65 kg |
| Gerbera | Gerbera | Malnad Petals Collective | Chickmagalur, Karnataka | ₹200 / bunch | 50 bunches |
| Tuberose | Tuberose | Green Valley Nursery | Mangalore, Karnataka | ₹300 / bunch | 32 bunches |
| White Roses | Roses | Malnad Petals Collective | Chickmagalur, Karnataka | ₹280 / bunch | 45 bunches |

### Pre-Seeded Demo Accounts (Password for all: `password123`)
- **Buyer:** `ananya@kamatflorals.in` (Ananya Rao — Bengaluru, Karnataka)
- **Seller:** `ramesh@greenvalleynursery.in` (Green Valley Nursery — Mangalore, Karnataka)
- **Seller:** `prakash@deccanflora.in` (Deccan Flora Farms — Hosur, Tamil Nadu)
- **Seller:** `meera@nilgiriblooms.in` (Nilgiri Botanical Growers — Ooty, Tamil Nadu)
- **Seller:** `suresh@malnadpetals.in` (Malnad Petals Collective — Chickmagalur, Karnataka)

---

## 6. How to Run & Present It (Live Demo Script)

### Starting the App
```bash
cd "c:\Users\KAAMIL\STUDY\SIP\FLOREN\FLOREN PROJECT\Floren"
npm install        # Only needed once
npm run dev                          # Desktop (localhost:5173) + Phone (Network URL printed)
```

To create a production build:
```bash
npm run build      # Type-checks and outputs static files into dist/
npm run preview    # Previews the production build locally
```

### Recommended 5-Minute Live Presentation Flow
1. **Start on the Homepage (`http://localhost:5173/`):**
   - Point out the botanical green aesthetic, wholesale focus (kg, bunches, boxes — *not* gift bouquets), live stats, featured cards, and *How FLORÉN Works*.
2. **Demonstrate the Seller Side:**
   - Click **Login** → click **Seller Demo** (`ramesh@greenvalleynursery.in`) → **Login**.
   - Show the Seller Dashboard stats, **My Listings**, and existing incoming order (`ORD-2401` for Jasmine).
   - Click **+ Add New Flowers** → quickly add a sample lot (e.g., *Lotus Buds*, ₹420/bunch, 30 bunches, pick a demo photo or upload one) → click **Publish Listing**.
   - Logout.
3. **Demonstrate the Buyer Side (Sync Check):**
   - Click **Login** → click **Buyer Demo** (`ananya@kamatflorals.in`) → **Login**.
   - Go to **Explore Flowers** → search for your newly added flower (proving instant seller-to-marketplace sync!).
   - Demonstrate **Filters** (Category, Location, Price range) and **Sort** (Price Low to High).
   - Open the flower's **Details** page → enter a quantity (e.g., `5`) → highlight the automatic INR total calculation and min/max validation → click **Place Order Request**.
   - Show **My Orders** — the new order appears immediately as **Pending**.
4. **Show Role Separation:**
   - Mention (or briefly show) that a Buyer typing `#/seller/dashboard` is automatically redirected back to `#/buyer/dashboard`.
   - Logout.
5. **Close the Loop as Seller:**
   - Log back in as the **Seller Demo** → open **Orders** → click **Accept Order** (point out that available stock decreases automatically!) → click **Mark Ready for Dispatch**.
   - Optionally log back in as the Buyer to confirm the status changed to **Ready for Dispatch**.

### Resetting Back to Clean Seed Data Before Presenting
Open Browser DevTools (`F12`) → **Application** → **Local Storage** → `http://localhost:5173` → clear keys starting with `floren_`, then refresh the page. All 8 sample listings, 5 demo accounts, and 3 sample orders reload cleanly.

---

## 7. Quick Cheat Sheet for Presentation Q&A

- **"What stack did you build this with?"**
  *React 18, TypeScript, Vite 6, Tailwind CSS v3, React Router DOM v6, and Lucide React icons, with browser `localStorage` persistence for the prototype.*
- **"What database does it use?"**
  *For the college prototype, it uses browser `localStorage` modeled as three relational collections (`users`, `listings`, `orders`) managed via a single React Context (`StoreContext.tsx`). This ensures zero-downtime live demos while matching the exact schema needed to plug in PostgreSQL/Supabase and a REST API for production.*
- **"How is this different from a regular online flower shop?"**
  *Regular shops sell single gift bouquets at fixed retail prices. FLORÉN is a two-sided agricultural marketplace built for wholesale trading in kilograms, bunches, stems, and boxes — showing seller identity, farm location, harvest dates, grades, and live stock.*
- **"Why is there no payment gateway or admin panel?"**
  *To keep the prototype focused on the core innovation — price transparency and direct buyer–seller order workflows. Adding unnecessary payment gateways, AI, or a third admin role would distract from validating the primary marketplace experience.*
- **"Can two different phones see the same order right now?"**
  *Not in the current local prototype because data stays in each browser's `localStorage`. In production, replacing `StoreContext`'s storage calls with a shared backend API + PostgreSQL database enables multi-device real-time trading immediately.*
- **"How is user security/role separation handled?"**
  *A dedicated `ProtectedRoute` wrapper guards all `/buyer/*` and `/seller/*` routes based on the active user's role. For production deployment, the same role checks would also be enforced server-side along with hashed passwords and token-based authentication.*

---

## 8. File Reference Map

| File | Responsibility |
| --- | --- |
| `src/types/index.ts` | Core TypeScript types (`User`, `FlowerListing`, `Order`) and dropdown constants |
| `src/context/StoreContext.tsx` | Central state, authentication, listing/order CRUD, stock deduction, `localStorage` sync |
| `src/data/seedData.ts` | 5 demo users, 8 realistic wholesale flower listings, 3 sample orders |
| `src/utils/format.ts` | INR formatting, date/unit helpers, status badge mappings, low-stock detection |
| `src/App.tsx` | Complete route table and `ProtectedRoute` wrapping |
| `src/components/MarketplaceView.tsx` | Live search, 5 filters, sorting, category pills, responsive grid |
| `src/components/FlowerDetailView.tsx` | Lot details, seller card, order calculator & validation |
| `src/components/AppShell.tsx` | Authenticated sidebar navigation, mobile drawer, role indicator |
| `src/pages/HomePage.tsx` | Public landing page |
| `src/pages/LoginPage.tsx` & `RegisterPage.tsx` | Auth screens and two-step role selection |
| `src/pages/buyer/*` | Buyer Dashboard, Marketplace, Flower Details, My Orders, Profile |
| `src/pages/seller/*` | Seller Dashboard, My Listings, Add/Edit Flowers, Incoming Orders, Profile |
| `PROJECT_GUIDE.md` | Git collaboration & conflict-free development guide for teammates |
| `CHANGELOG.md` | Chronological log of every feature build, fix, and UI upgrade |
