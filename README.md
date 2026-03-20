# Noise Headphones Shop

A mobile-first e-commerce UI for a headphone store, built with **React + Vite**. This project is an implementation-focused extension of a Figma design prototype, featuring multiple interactive screens with smooth animations and full cart functionality.

## Screens

The app includes 7 screens:
- **Splash** — Animated landing page with floating tags
- **Home** — Product grid with category filtering and search
- **Product Detail** — Full product view with color picker, quantity, tabs, and add-to-cart
- **Cart** — Item management with quantity controls and order summary
- **Favourites** — Wishlist page
- **History** — Browsing history (simulated)
- **Profile** — User profile with stats and menu

## Tech Stack

- **React 18** with functional components and hooks
- **React Router v6** for client-side routing
- **Framer Motion** for page transitions and micro-interactions
- **Lucide React** for icons
- **Vite** for fast development and builds
- **CSS3** with custom properties, flexbox, and grid

## Key Features

- Fully responsive mobile-first design (390×844 phone frame)
- Cart state management via React Context + useReducer
- Animated page transitions and micro-interactions
- Product filtering by brand category
- Search functionality
- Color selection with visual feedback
- Quantity controls
- Favourites/wishlist system
- Tabbed product detail view (Description, Specs, Reviews)

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/noise-headphones-shop.git
cd noise-headphones-shop
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── BottomNav.jsx  # Bottom navigation bar
│   ├── ProductCard.jsx # Product card for grids
│   └── *.css
├── data/
│   ├── products.js    # Product data and categories
│   └── CartContext.jsx # Cart state management
├── pages/             # Route-level page components
│   ├── SplashPage.jsx
│   ├── HomePage.jsx
│   ├── ProductPage.jsx
│   ├── CartPage.jsx
│   ├── FavoritesPage.jsx
│   ├── HistoryPage.jsx
│   ├── ProfilePage.jsx
│   └── *.css
├── App.jsx            # Root component with routes
├── main.jsx           # Entry point
└── index.css          # Global styles and CSS variables
```

## Design Decisions

- **Phone frame wrapper** constrains the app to a realistic mobile viewport for demo purposes
- **Warm pink/red color palette** matches the original Figma design
- **Playfair Display + Outfit** font pairing for elegant headings and clean body text
- **Framer Motion** used for staggered list animations, page transitions, and interactive feedback
- **Context API** chosen over Redux for simplicity given the app scope

## Assignment Context

This project was built as part of **A3.2 (Implementation-focused)** for a User-Centered Design course. It extends a Figma design (A3.1) into a working React front-end prototype.

## License

MIT
