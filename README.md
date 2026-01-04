# Mini E-Commerce Product & Cart

A small, stable, and clean e-commerce frontend built with React that demonstrates strong fundamentals, proper state management, predictable UI behavior, and performance awareness.

![React](https://img.shields.io/badge/React-18-blue)
![Vite](https://img.shields.io/badge/Vite-7-purple)
![CSS Modules](https://img.shields.io/badge/CSS-Modules-green)

## 🎯 Project Overview

This MVP covers the complete e-commerce interaction loop:

**Browse → Filter/Search → Add to Cart → Manage Cart → View Totals**

## ✨ Features

### Product Listing
- Grid-based responsive product layout (20 products)
- Data fetched from DummyJSON API
- Each product displays: name, price, category, stock status
- Add to Cart button (disabled when out of stock)
- Visual indicators for stock availability

### Filters & Search
- 🔍 Search products by name (with debounce)
- 📁 Filter by category
- 💰 Sort by price (Low → High / High → Low)
- 🧹 Clear All Filters button
- Filters work together seamlessly

### Cart Management
- ➕ Add items to cart
- ➖ Remove items from cart
- 🔢 Update item quantity
- ⚠️ Quantity constrained by available stock
- ⚡ Real-time updates (no refresh needed)
- 📊 Cart Summary with total items and price

### UI & State
- Empty states for "No products found" and "Empty cart"
- Product list memoized to prevent unnecessary re-renders
- Centralized cart state with Context + Reducer pattern
- localStorage persistence for cart (bonus feature)

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework (Functional Components only) |
| Vite | Build Tool & Dev Server |
| Context API + useReducer | State Management |
| CSS Modules | Component Styling |
| DummyJSON API | Product Data |

## 📁 Project Structure

```
src/
├── components/
│   ├── Cart/
│   │   ├── Cart.jsx
│   │   ├── Cart.module.css
│   │   ├── CartItem.jsx
│   │   └── CartItem.module.css
│   ├── Filters/
│   │   ├── Filters.jsx
│   │   └── Filters.module.css
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.module.css
│   ├── ProductCard/
│   │   ├── ProductCard.jsx
│   │   └── ProductCard.module.css
│   └── ProductGrid/
│       ├── ProductGrid.jsx
│       └── ProductGrid.module.css
├── context/
│   └── CartContext.jsx
├── hooks/
│   ├── useDebounce.js
│   ├── useFilters.js
│   ├── useProducts.js
│   └── index.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd Betterway_Assignment

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Design Decisions

1. **State Management**: Used Context API with useReducer for cart state to demonstrate proper React patterns without external libraries.

2. **Performance Optimization**: 
   - Memoized components with `React.memo()`
   - Memoized callbacks with `useCallback()`
   - Memoized derived values with `useMemo()`
   - Debounced search input

3. **Component Architecture**: 
   - Presentational components are stateless
   - Container components manage state
   - Clear separation of concerns

4. **CSS Modules**: Chosen for scoped styling without CSS-in-JS complexity.

5. **Custom Hooks**: Extracted reusable logic into custom hooks (`useProducts`, `useFilters`, `useDebounce`).

## ✅ MVP Completion Checklist

- [x] Products load reliably from API
- [x] Filters/search/sort work together
- [x] Cart operations are bug-free
- [x] Quantity limits enforced
- [x] Totals calculated correctly
- [x] Empty states handled
- [x] No unnecessary re-renders
- [x] Clean folder structure
- [x] Readable, modular code
- [x] App runs with `npm run dev`

## 🌟 Bonus Features Implemented

- [x] Persist cart in localStorage
- [x] Debounced search input

## 📝 License

This project is created as part of a technical assessment.
