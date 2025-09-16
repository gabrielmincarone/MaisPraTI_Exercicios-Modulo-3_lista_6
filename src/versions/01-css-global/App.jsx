import { useApp } from '../../context/AppContext';
import { products } from '../../data/products';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';
import './styles/global.css';

function App() {
  const { isDark } = useApp();

  return (
    <div className={`app ${isDark ? 'dark' : 'light'}`}>
      <Navbar />
      <main className="container">
        <ProductGrid products={products} />
      </main>
    </div>
  );
}

export default App;