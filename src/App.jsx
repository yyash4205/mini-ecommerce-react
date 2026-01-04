import { useState, useCallback } from 'react';
import { CartProvider } from './context/CartContext';
import { useProducts, useFilters } from './hooks';
import Header from './components/Header';
import FilterBar from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import './App.css';

/**
 * Main application content - separated for context access
 */
function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Fetch products from API
  const { products, loading, error } = useProducts();
  
  // Filter, search, and sort products
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortOrder,
    setSortOrder,
    categories,
    clearFilters,
    hasActiveFilters,
    filteredProducts,
  } = useFilters(products);

  // Cart toggle handlers
  const handleOpenCart = useCallback(() => setIsCartOpen(true), []);
  const handleCloseCart = useCallback(() => setIsCartOpen(false), []);

  return (
    <div className="app">
      <Header onCartClick={handleOpenCart} />
      
      <main className="main-content">
        <div className="container">
          <FilterBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            categories={categories}
            clearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
            productCount={filteredProducts.length}
          />
          
          <ProductGrid
            products={filteredProducts}
            loading={loading}
            error={error}
          />
        </div>
      </main>
      
      <Cart isOpen={isCartOpen} onClose={handleCloseCart} />
    </div>
  );
}

/**
 * App component - wraps content with providers
 */
function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
