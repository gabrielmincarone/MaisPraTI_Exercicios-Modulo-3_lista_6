import { useApp } from '../../../../context/AppContext';

const Navbar = () => {
  const { isDark, toggleTheme, getCartCount } = useApp();

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-8 flex items-center justify-between z-50 shadow-sm transition-colors">
      <div className="text-xl font-bold text-sky-500">Mini Loja</div>
      <div className="flex items-center gap-4">
        <button
          className="p-2 rounded-md text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          onClick={toggleTheme}
          aria-label={`Mudar para tema ${isDark ? 'claro' : 'escuro'}`}
        >
          {isDark ? '☀️' : '🌙'}
        </button>
        
        <button
          className="relative p-2 rounded-md text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
          aria-label="Abrir carrinho de compras"
        >
          🛒
          {getCartCount() > 0 && (
            <span className="absolute -top-1 -right-1 bg-sky-500 text-white text-xs font-semibold min-w-[20px] h-5 rounded-full flex items-center justify-center">
              {getCartCount()}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;