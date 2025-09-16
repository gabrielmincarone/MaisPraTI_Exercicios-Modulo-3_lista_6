import { ThemeProvider } from 'styled-components';
import { useApp } from '../../context/AppContext';
import { products } from '../../data/products';
import Navbar from './components/Navbar';
import ProductGrid from './components/ProductGrid';
import { GlobalStyles, lightTheme, darkTheme } from './styles/theme';

function App() {
  const { isDark } = useApp();

  return (
    <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
      <GlobalStyles />
      <Navbar />
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem', paddingTop: 'calc(64px + 2rem)' }}>
        <ProductGrid products={products} />
      </main>
    </ThemeProvider>
  );
}

export default App;