import { memo } from 'react';
import styles from './Filters.module.css';

/**
 * SearchBar component - search input with debounced value
 */
export const SearchBar = memo(function SearchBar({ value, onChange }) {
  return (
    <div className={styles.searchContainer}>
      <span className={styles.searchIcon}>🔍</span>
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.searchInput}
        aria-label="Search products"
      />
      {value && (
        <button
          className={styles.clearButton}
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
});

/**
 * CategoryFilter component - dropdown to filter by category
 */
export const CategoryFilter = memo(function CategoryFilter({ 
  categories, 
  selectedCategory, 
  onChange 
}) {
  return (
    <div className={styles.filterGroup}>
      <label htmlFor="category-filter" className={styles.label}>
        Category
      </label>
      <select
        id="category-filter"
        value={selectedCategory}
        onChange={(e) => onChange(e.target.value)}
        className={styles.select}
      >
        <option value="">All Categories</option>
        {categories.map(category => (
          <option key={category} value={category}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
});

/**
 * PriceSort component - dropdown to sort by price
 */
export const PriceSort = memo(function PriceSort({ value, onChange }) {
  return (
    <div className={styles.filterGroup}>
      <label htmlFor="price-sort" className={styles.label}>
        Sort by Price
      </label>
      <select
        id="price-sort"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.select}
      >
        <option value="">Default</option>
        <option value="low-high">Low → High</option>
        <option value="high-low">High → Low</option>
      </select>
    </div>
  );
});

/**
 * FilterBar component - combines all filter controls
 */
const FilterBar = memo(function FilterBar({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  sortOrder,
  setSortOrder,
  categories,
  clearFilters,
  hasActiveFilters,
  productCount,
}) {
  return (
    <div className={styles.filterBar}>
      <div className={styles.filters}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onChange={setSelectedCategory}
        />
        <PriceSort value={sortOrder} onChange={setSortOrder} />
      </div>
      
      <div className={styles.filterActions}>
        <span className={styles.productCount}>
          <span>{productCount}</span> product{productCount !== 1 ? 's' : ''} found
        </span>
        {hasActiveFilters && (
          <button
            className={styles.clearAllButton}
            onClick={clearFilters}
            aria-label="Clear all filters"
          >
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
});

export default FilterBar;
