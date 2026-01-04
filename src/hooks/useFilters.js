import { useState, useMemo, useCallback } from 'react';
import { useDebounce } from './useDebounce';

/**
 * Custom hook for filtering, searching, and sorting products
 * @param {Array} products - Array of products to filter
 * @returns {Object} Filtered products and filter controls
 */
export function useFilters(products) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOrder, setSortOrder] = useState(''); // 'low-high', 'high-low', or ''

  // Debounce search query for performance (Bonus feature)
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Extract unique categories from products
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(product => product.category))];
    return uniqueCategories.sort();
  }, [products]);

  // Apply all filters and sorting
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search query
    if (debouncedSearchQuery.trim()) {
      const query = debouncedSearchQuery.toLowerCase().trim();
      result = result.filter(product =>
        product.title.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory) {
      result = result.filter(product => product.category === selectedCategory);
    }

    // Sort by price
    if (sortOrder === 'low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, debouncedSearchQuery, selectedCategory, sortOrder]);

  // Clear all filters
  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('');
    setSortOrder('');
  }, []);

  // Check if any filters are active
  const hasActiveFilters = useMemo(() => {
    return searchQuery.trim() !== '' || selectedCategory !== '' || sortOrder !== '';
  }, [searchQuery, selectedCategory, sortOrder]);

  return {
    // Filter state
    searchQuery,
    selectedCategory,
    sortOrder,
    categories,
    hasActiveFilters,
    
    // Filtered results
    filteredProducts,
    
    // Filter setters
    setSearchQuery,
    setSelectedCategory,
    setSortOrder,
    clearFilters,
  };
}

export default useFilters;
