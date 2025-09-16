const ProductSkeleton = () => {
  return (
    <article className="product-card">
      <div className="skeleton skeleton-image"></div>
      <div className="skeleton skeleton-line medium"></div>
      <div className="skeleton skeleton-line short"></div>
      <div className="skeleton skeleton-line" style={{ width: '40%' }}></div>
      <div className="skeleton skeleton-line" style={{ height: '2.5rem' }}></div>
    </article>
  );
};

export default ProductSkeleton;