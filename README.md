# AuraShop — Premium E-Commerce Catalog App

AuraShop is a high-fidelity, production-ready E-commerce product catalog web application built using **React**, **TypeScript**, **Vite**, and **Vanilla CSS**. It demonstrates modern frontend engineering practices such as client-side routing, code-splitting for performance, light/dark mode toggling, real-time context-based state, and an interactive merchant dashboard.

---

## 🚀 Live Site

The application is deployed live on Netlify:
👉 **[Live App Link](https://apex-luxury-catalog.netlify.app)**
* **Password**: `My-Drop-Site`

---

## 🛠️ Technology Stack

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite](https://vite.dev/)
- **Styling**: Vanilla CSS (Tailored variables, CSS grids, backdrop-filter glassmorphism, responsive breakpoints, custom transitions)
- **Routing**: [React Router 6](https://reactrouter.com/) (using `BrowserRouter`)
- **Iconography**: [Lucide React](https://lucide.dev/)

---

## 📦 Features

1. **Light & Dark Theme Toggle**: Liquid transitions with theme variables persisted in `localStorage`.
2. **Search & Filters Layout**: Search products instantly, filter by category (Electronics, Jewelry, Fashion, Accessories), price range sliders, and ratings.
3. **Optimized Route Chunking**: Code-split pages using `React.lazy` and `Suspense`. Only load components when visited, lowering initial page weight.
4. **Slide-Out Cart Drawer**: Fast-access cart pane allowing in-page updates to quantities and item removal.
5. **Interactive Review System**: Customers can view ratings and submit reviews. Average product star rating updates immediately.
6. **Detailed Shopping Cart**: Full cart management page with promo code validator (entering code **`SAVE20`** grants a 20% discount).
7. **Simulated Stripe-like Checkout**: Validated shipping and payment forms yielding an order receipt with order status indicators.
8. **Merchant/Seller Dashboard**: View core business metrics (Revenue, Sales, Active Inventory, Orders Count) and run full CRUD actions on catalog items (create, read, update, delete).

---

## ⚙️ Project Setup & Installation

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### 1. Clone & Install Dependencies
Navigate to the directory and run:
```bash
npm install
```

### 2. Run Local Development Server
Start the Vite dev server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Compile Production Bundle
Build optimized static assets to `/dist`:
```bash
npm run build
```

---

## 📂 Project Architecture

```text
├── public/                 # Static assets (including Netlify SPA redirection rules)
│   └── _redirects          # SPA redirect file (* /index.html 200)
├── src/
│   ├── assets/             # Brand logos and visuals
│   ├── components/         # Reusable modular UI components
│   │   ├── CartDrawer.tsx  # In-context cart manager drawer
│   │   ├── Footer.tsx      # Multi-column footer & features list
│   │   ├── Navbar.tsx      # Sticky header, themes & bag counter
│   │   ├── ProductCard.tsx # Listing item grid card
│   │   └── ReviewList.tsx  # Review summaries & rating submission
│   ├── context/
│   │   └── AppContext.tsx  # Global Provider (cart, theme, catalog, order hooks)
│   ├── pages/              # Routed pages
│   │   ├── Cart.tsx        # Detail Checkout prep & promo applier
│   │   ├── Catalog.tsx     # Home catalog view with filters
│   │   ├── Checkout.tsx    # Address/card checks & final receipts
│   │   └── Dashboard.tsx   # Merchant panel & CRUD controls
│   ├── App.tsx             # Code-splitting navigation setup
│   ├── index.css           # Styling system sheets
│   ├── main.tsx            # App mounting entry point
│   └── types.ts            # TypeScript interfaces
├── package.json
├── tsconfig.json
└── vite.config.ts
```
