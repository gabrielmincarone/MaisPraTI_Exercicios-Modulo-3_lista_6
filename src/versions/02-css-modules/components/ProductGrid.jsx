import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';
import styles from '../styles/ProductGrid.module.css';

const ProductGrid = ({ products, loading = false }) => {
  if (loading) {
    return (
      <div className={styles.productGrid}>
        {Array.from({ length: 6 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.productGrid}>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;