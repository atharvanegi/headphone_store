# Noise Headphones Shop

A mobile-first e-commerce UI for a headphone store, built with **React + Vite**. This project is an implementation-focused extension of a Figma design prototype, featuring 7 interactive screens with smooth animations and full cart functionality.

## Screens

| Screen | Description |
|--------|-------------|
| **Splash** | Animated landing page with pulsing sound waves and floating feature tags |
| **Home** | Product grid with category filtering (JBL, Sony, Apple) and real-time search |
| **Product Detail** | Color picker, quantity controls, tabbed view (Description/Specs/Reviews), add-to-cart |
| **Cart** | Item management with quantity controls, remove items, and order summary |
| **Favourites** | Wishlist page showing all hearted products |
| **History** | Browsing history with timestamps |
| **Profile** | User profile with live cart/wishlist stats and navigation menu |

## Tech Stack

- **React 18** — Functional components and hooks
- **React Router v6** — Client-side routing
- **Framer Motion** — Page transitions and micro-interactions
- **Lucide React** — Icon library
- **Vite** — Build tool
- **CSS3** — Custom properties, flexbox, grid

## Key Features

- Mobile-first design (390×844 phone frame with simulated notch)
- Global state management with Context API + useReducer
- Animated page transitions and staggered list animations
- Product filtering by brand and search query
- Color selection with visual feedback
- Quantity controls with real-time price calculation
- Favourites/wishlist system synced across all screens
- Tabbed product detail view with animated tab switching

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/atharvanegi/headphone_store.git
cd headphone_store
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── BottomNav.jsx    # Bottom tab navigation
│   ├── ProductCard.jsx  # Product card for grids
│   └── *.css
├── data/
│   ├── products.js      # Product data and categories
│   └── CartContext.jsx   # Global cart/favourites state
├── pages/               # Route-level page components
│   ├── SplashPage.jsx
│   ├── HomePage.jsx
│   ├── ProductPage.jsx
│   ├── CartPage.jsx
│   ├── FavoritesPage.jsx
│   ├── HistoryPage.jsx
│   ├── ProfilePage.jsx
│   └── *.css
├── App.jsx              # Root component with routes
├── main.jsx             # Entry point
└── index.css            # Global styles and CSS variables
```

## Assignment Context

Built as part of **A3.2 (Implementation-focused)** for a User-Centered Design course. Extends a 3-screen Figma design into a working 7-screen React front-end prototype.
