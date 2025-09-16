import styles from '../styles/ProductCard.module.css';

const ProductSkeleton = () => {
  return (
    <article className={styles.productCard}>
      <div className={`${styles.skeleton} ${styles.skeletonImage}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonLine} ${styles.medium}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonLine} ${styles.short}`}></div>
      <div className={`${styles.skeleton} ${styles.skeletonLine}`} style={{ width: '40%' }}></div>
      <div className={`${styles.skeleton} ${styles.skeletonLine}`} style={{ height: '2.5rem' }}></div>
    </article>
  );
};

export default ProductSkeleton;