import { useApp } from '../../context/AppContext';
import { products } from '../../data/products';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';

function App() {
  const { isDark } = useApp();

  return (
    <div className={`min-h-screen transition-colors ${isDark ? 'dark bg-gray-900' : 'bg-white'}`}>
      <Navbar />
      <main className="container mx-auto px-8 pt-32">
        <ProductGrid products={products} />
      </main>
    </div>
  );
}

export default App;