# ENCORE STYLE — Next.js Project

## 📁 File Structure

```
encore-style/
├── app/
│   ├── globals.css              ← সব CSS এখানে (variables, components, responsive)
│   ├── layout.tsx               ← Root layout — Navbar, Footer, CartProvider wrap করা
│   ├── page.tsx                 ← Home page (Server Component — featured products)
│   ├── shop/
│   │   └── page.tsx             ← Shop page (Server Component — সব products)
│   ├── about/
│   │   └── page.tsx             ← About page (Server Component)
│   ├── contact/
│   │   └── page.tsx             ← Contact page (Server Component)
│   └── admin/
│       └── page.tsx             ← Admin panel (Client Component — পুরো admin)
│
├── components/
│   ├── Navbar.tsx               ← Navigation bar — active link, cart button
│   ├── Footer.tsx               ← Footer — admin page-এ hidden
│   ├── HeroSection.tsx          ← Home hero banner (Server)
│   ├── ProductCard.tsx          ← একটি product card (Client — addToCart)
│   ├── ProductsSection.tsx      ← Featured products grid (Client)
│   ├── ShopClient.tsx           ← Shop + category filter (Client)
│   ├── CartSidebar.tsx          ← Slide-out cart (Client)
│   ├── CheckoutModal.tsx        ← Checkout form + order logic (Client)
│   ├── Toast.tsx                ← Toast notification (Client)
│   └── AdminFab.tsx             ← 👑 Admin floating button (Client)
│
├── context/
│   └── CartContext.tsx          ← Global cart state (add, remove, qty, toast)
│
├── data/
│   └── products.json            ← Default product data (JSON)
│
├── types/
│   └── index.ts                 ← TypeScript interfaces (Product, Order, Customer)
│
├── next.config.js               ← Image domains config (Unsplash)
├── tsconfig.json                ← TypeScript config (@/* path alias)
└── package.json                 ← Dependencies
```

---

## 🚀 Setup

```bash
# 1. Project তৈরি করো
npx create-next-app@latest encore-style --typescript --no-tailwind --no-eslint --src-dir=false --import-alias='@/*'

# 2. এই ফাইলগুলো replace/add করো (উপরের structure অনুযায়ী)

# 3. Dev server চালাও
cd encore-style
npm run dev
```

---

## 🔑 Key Decisions

| বিষয় | সিদ্ধান্ত | কারণ |
|------|-----------|------|
| Pages | Server Components | SEO + fast load |
| Cart/Checkout | Client Components | Interactive state |
| Admin | Full Client Component | localStorage-based |
| Data | `data/products.json` | No backend needed |
| State | React Context (CartContext) | Global cart access |
| CSS | `globals.css` | Simple, single file |

---

## 🎨 Color Theme (CSS Variables)

```css
--red: #E31E24       /* Primary accent */
--dark: #0a0c10      /* Navbar background */
--dark-2: #0f172a    /* Cart header, modal header */
--dark-3: #1e293b    /* Admin cards */
```

---

## 🔐 Admin Access

- URL: `/admin`
- Password: `tayfulibrahim`
- Features: Dashboard, Products CRUD, Orders management, Customer list
- Data: সব localStorage-এ store হয়

---

## 📦 localStorage Keys

| Key | Content |
|-----|---------|
| `cart` | Cart items array |
| `products` | Products (overrides JSON default) |
| `orders` | All placed orders |
| `customers` | Customer records |
| `adminLoggedIn` | Admin session |
