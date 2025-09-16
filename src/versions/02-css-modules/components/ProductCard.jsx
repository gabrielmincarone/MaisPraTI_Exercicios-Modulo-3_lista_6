import { useState } from 'react';
import { useApp } from '../../../../context/AppContext';
import styles from '../styles/ProductCard.module.css';

const ProductCard = ({ product }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [adding, setAdding] = useState(false);
  const { addToCart } = useApp();

  const handleAddToCart = async () => {
    setAdding(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    addToCart(product.id);
    setAdding(false);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <span key={index}>{index < Math.floor(rating) ? '★' : '☆'}</span>
    ));
  };

  return (
    <article className={styles.productCard}>
      {product.tag && (
        <span className={`${styles.productTag} ${styles[`tag${product.tag}`]}`}>
          {product.tag}
        </span>
      )}
      
      <img
        src={product.image}
        alt={product.title}
        className={styles.productImage}
        loading="lazy"
        onLoad={() => setImageLoaded(true)}
        style={{ opacity: imageLoaded ? 1 : 0 }}
      />
      
      <h3 className={styles.productTitle}>{product.title}</h3>
      <div className={styles.productPrice}>R$ {product.price.toFixed(2)}</div>
      <div className={styles.productRating}>
        {renderStars(product.rating)}
        <span className={styles.srOnly}>Avaliação: {product.rating} estrelas</span>
      </div>
      
      <button
        className={`${styles.btn} ${styles.btnSolid} ${adding ? styles.loading : ''}`}
        onClick={handleAddToCart}
        disabled={adding}
        aria-label={`Adicionar ${product.title} ao carrinho`}
      >
        {adding ? 'Adicionando...' : 'Adicionar ao Carrinho'}
      </button>
    </article>
  );
};

export default ProductCard;