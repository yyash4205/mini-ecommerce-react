import { memo } from 'react';
import { useCart } from '../../context/CartContext';
import styles from './ProductCard.module.css';

/**
 * ProductCard component - displays a single product
 * Memoized to prevent unnecessary re-renders when cart changes
 */
const ProductCard = memo(function ProductCard({ product }) {
  const { addToCart, isInCart, getItemQuantity } = useCart();

  const isOutOfStock = product.stock === 0;
  const inCart = isInCart(product.id);
  const quantityInCart = getItemQuantity(product.id);
  const canAddMore = quantityInCart < product.stock;

  const handleAddToCart = () => {
    if (!isOutOfStock && canAddMore) {
      addToCart(product);
    }
  };

  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={product.image}
          alt={product.title}
          className={styles.image}
          loading="lazy"
        />
        {isOutOfStock && (
          <span className={styles.outOfStockBadge}>Out of Stock</span>
        )}
      </div>
      
      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.title} title={product.title}>
          {product.title}
        </h3>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        
        <div className={styles.stockInfo}>
          {isOutOfStock ? (
            <span className={styles.stockOut}>Out of stock</span>
          ) : (
            <span className={styles.stockIn}>In stock ({product.stock})</span>
          )}
        </div>

        <button
          className={`${styles.addButton} ${isOutOfStock || !canAddMore ? styles.disabled : ''}`}
          onClick={handleAddToCart}
          disabled={isOutOfStock || !canAddMore}
          aria-label={`Add ${product.title} to cart`}
        >
          {isOutOfStock 
            ? 'Out of Stock' 
            : !canAddMore 
              ? 'Max in Cart' 
              : inCart 
                ? `Add More (${quantityInCart})` 
                : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
});

export default ProductCard;
