import { memo } from 'react';
import styles from './CartItem.module.css';

/**
 * CartItem component - displays a single item in the cart
 * Allows quantity updates and item removal
 */
const CartItem = memo(function CartItem({ item, onUpdateQuantity, onRemove }) {
  const handleDecrease = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.id, item.quantity - 1);
    } else {
      onRemove(item.id);
    }
  };

  const handleIncrease = () => {
    if (item.quantity < item.stock) {
      onUpdateQuantity(item.id, item.quantity + 1);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 0 && value <= item.stock) {
      onUpdateQuantity(item.id, value);
    }
  };

  const subtotal = item.price * item.quantity;

  return (
    <div className={styles.cartItem}>
      <img
        src={item.image}
        alt={item.title}
        className={styles.image}
        loading="lazy"
      />
      
      <div className={styles.details}>
        <h4 className={styles.title} title={item.title}>
          {item.title}
        </h4>
        <p className={styles.price}>${item.price.toFixed(2)}</p>
        
        <div className={styles.quantityControls}>
          <button
            className={styles.quantityButton}
            onClick={handleDecrease}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <input
            type="number"
            min="0"
            max={item.stock}
            value={item.quantity}
            onChange={handleQuantityChange}
            className={styles.quantityInput}
            aria-label="Item quantity"
          />
          <button
            className={`${styles.quantityButton} ${item.quantity >= item.stock ? styles.disabled : ''}`}
            onClick={handleIncrease}
            disabled={item.quantity >= item.stock}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        
        {item.quantity >= item.stock && (
          <span className={styles.maxStock}>Max stock reached</span>
        )}
      </div>
      
      <div className={styles.itemActions}>
        <p className={styles.subtotal}>${subtotal.toFixed(2)}</p>
        <button
          className={styles.removeButton}
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.title} from cart`}
        >
          🗑️
        </button>
      </div>
    </div>
  );
});

export default CartItem;
