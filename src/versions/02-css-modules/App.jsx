import { useApp } from '../../context/AppContext';
import { products } from '../../data/products';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';
import styles from './styles/App.module.css';

function App() {
  const { isDark } = useApp();

  return (
    <div className={`${styles.app} ${isDark ? styles.dark : styles.light}`}>
      <Navbar />
      <main className={styles.container}>
        <ProductGrid products={products} />
      </main>
    </div>
  );
}

export default App;