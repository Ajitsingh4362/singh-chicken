# 🍗 Singh Chicken — Website

Premium food ordering website for **Singh Chicken**, Kanpur Nagar.

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📄 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero with rotating dish carousel, featured menu, stats |
| Menu | `/menu` | Full menu with all categories + WhatsApp order buttons |
| About | `/about` | Brand story, values, journey timeline |
| Contact | `/contact` | WhatsApp, call, location |

## 📱 Features

- ✅ Rotating hero dish carousel (framer-motion animated)
- ✅ Floating WhatsApp button (always visible)
- ✅ Every menu item has "Order on WhatsApp" button
- ✅ All menu items from the original menu (prices exact)
- ✅ Filter tabs on menu page (All / Non-Veg / Veg / Rice / Breads / Beverages)
- ✅ Fully mobile responsive
- ✅ No horizontal scrolling on any device
- ✅ Dark premium theme (amber/gold/charcoal)

## 🌐 Deploy to Vercel

```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel

# Option 2: Push to GitHub → import in vercel.com
```

## 📞 Contact Info (in site)
- Phone: 7499015681
- WhatsApp: 7499015681
- Address: Shop No. 4, Opposite Rose Garden Gate, Chain Factory Chauraha, Kanpur Nagar

## 🔧 Customization

All menu data is in: `src/data/menu.ts`
Colors are in: `tailwind.config.ts`
