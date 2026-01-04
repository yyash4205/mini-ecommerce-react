import { memo } from 'react';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import styles from './Cart.module.css';

/**
 * Cart component - displays cart sidebar with items and summary
 */
const Cart = memo(function Cart({ isOpen, onClose }) {
  const { items, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <>
      {/* Overlay */}
      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Cart Sidebar */}
      <aside className={`${styles.cart} ${isOpen ? styles.cartOpen : ''}`}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            🛒 Your Cart
            {totalItems > 0 && (
              <span className={styles.itemCount}>({totalItems})</span>
            )}
          </h2>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        <div className={styles.content}>
          {items.length === 0 ? (
            <div className={styles.emptyCart}>
              <span className={styles.emptyIcon}>🛒</span>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started!</p>
            </div>
          ) : (
            <>
              <div className={styles.itemsList}>
                {items.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </div>

              <div className={styles.summary}>
                <div className={styles.summaryRow}>
                  <span>Total Items</span>
                  <span className={styles.summaryValue}>{totalItems}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total Price</span>
                  <span className={styles.totalPrice}>${totalPrice.toFixed(2)}</span>
                </div>
                <button
                  className={styles.clearButton}
                  onClick={clearCart}
                >
                  Clear Cart
                </button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
});

export default Cart;
