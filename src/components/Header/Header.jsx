import { memo } from 'react';
import { useCart } from '../../context/CartContext';
import styles from './Header.module.css';

/**
 * Header component - app header with cart toggle
 */
const Header = memo(function Header({ onCartClick }) {
  const { totalItems } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <span className={styles.logo}>🛍️</span>
          <h1 className={styles.title}>Mini Shop</h1>
        </div>
        
        <button
          className={styles.cartButton}
          onClick={onCartClick}
          aria-label={`Open cart with ${totalItems} items`}
        >
          <span className={styles.cartIcon}>🛒</span>
          <span className={styles.cartText}>Cart</span>
          {totalItems > 0 && (
            <span className={styles.badge}>{totalItems}</span>
          )}
        </button>
      </div>
    </header>
  );
});

export default Header;
