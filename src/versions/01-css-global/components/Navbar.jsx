import { useApp } from '../../../context/AppContext';

const Navbar = () => {
  const { isDark, toggleTheme, getCartCount } = useApp();

  return (
    <nav className="navbar">
      <div className="navbar-brand">Mini Loja</div>
      <div className="navbar-actions">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Mudar para tema ${isDark ? 'claro' : 'escuro'}`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
        
        <button
          className="cart-badge"
          aria-label="Abrir carrinho de compras"
        >
          🛒
          <span className="cart-count">{getCartCount()}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;