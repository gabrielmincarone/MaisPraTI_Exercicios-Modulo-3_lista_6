import { useApp } from '../../../../context/AppContext';
import styles from '../styles/Navbar.module.css';

const Navbar = () => {
  const { isDark, toggleTheme, getCartCount } = useApp();

  return (
    <nav className={styles.navbar}>
      <div className={styles.navbarBrand}>Mini Loja</div>
      <div className={styles.navbarActions}>
        <button
          className={styles.themeToggle}
          onClick={toggleTheme}
          aria-label={`Mudar para tema ${isDark ? 'claro' : 'escuro'}`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
        
        <button
          className={styles.cartBadge}
          aria-label="Abrir carrinho de compras"
        >
          🛒
          <span className={styles.cartCount}>{getCartCount()}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;