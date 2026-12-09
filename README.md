# RJ19 Bakes — Baked by Khushi

Official storefront and showcase website for **RJ19 Bakes**, a 100% Pure Veg & Eggless home bakery in Palanpur, Surat offering celebration cakes, mini Bento boxes, and small-batch gourmet cookies.

## Features

- **Celebration Cakes & Bento Menu**: Interactive catalog with size selection (`250g Bento`, `0.5 kg`, `1 kg`, `1.5 kg`, `2 kg`), custom cake inscriptions, search, and category filtering.
- **10 Artisan Cookie Varieties (300g Packets)**: Butter, Ajwain, Chocolate, Nankhatai, Ragi, Choco Chips, Kaju Pista, Oats & Berries, Jeera, and Badam cookies (₹160 – ₹260 per 300g packet, plus 500g & 1kg packs).
- **Customer Reviews Gallery**: Verified Hinglish celebration reviews with customer cake photos and lightbox previews.
- **Interactive Order Bag**: Live pricing calculation, Home Pickup & Local Delivery options (free delivery over ₹1,200), and `localStorage` order persistence.
- **Founder Story & Baking Classes**: Khushi's baking journey and waitlist signup for women's home baking classes.
- **Interactive Google Map**: Integrated Google Maps view (`@vis.gl/react-google-maps`) pinned to the home kitchen in Palanpur, Surat.

## Location & Contact

- **Address**: B201 Globcon Splendora, Palanpur, Surat, Pincode 395009
- **Email**: `rj19bakes@gmail.com`
- **Phone / WhatsApp**: `6376660957`
- **Instagram**: `@rj19_bakes`

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- `@vis.gl/react-google-maps` (Maps JavaScript API & Places API)
- Lucide React Icons

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env` and add your Google Maps API key (with Maps JavaScript API & Places API New enabled):
   ```bash
   cp .env.example .env
   ```
   ```env
   VITE_GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY"
   ```

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Run unit tests & typecheck**:
   ```bash
   npm test
   npm run lint
   ```

5. **Build for production / GitHub Pages**:
   ```bash
   npm run build
   ```
   The static output is generated in `dist/` with relative asset paths (`base: './'`), ready to deploy on GitHub Pages, Vercel, Netlify, or any static host.
