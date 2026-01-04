import { useState, useEffect } from 'react';

/**
 * Custom hook to fetch products from DummyJSON API
 * @returns {Object} Products data, loading state, and error state
 */
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch from DummyJSON API (limit to 20 products)
        const response = await fetch('https://dummyjson.com/products?limit=20');
        
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        
        const data = await response.json();
        
        // Transform data to consistent format with stock info
        const transformedProducts = data.products.map(product => ({
          id: product.id,
          title: product.title,
          price: product.price,
          category: product.category,
          description: product.description,
          image: product.thumbnail,
          stock: product.stock,
          rating: product.rating,
          brand: product.brand,
        }));
        
        setProducts(transformedProducts);
      } catch (err) {
        setError(err.message || 'Something went wrong');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
}

export default useProducts;
