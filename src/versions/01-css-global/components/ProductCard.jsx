import { useState } from 'react';
import { useApp } from '../../../context/AppContext';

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
    <article className="product-card">
      {product.tag && (
        <span className={`product-tag tag-${product.tag.toLowerCase()}`}>
          {product.tag}
        </span>
      )}
      
      <img
        src={product.image}
        alt={product.title}
        className="product-image"
        loading="lazy"
        onLoad={() => setImageLoaded(true)}
        style={{ opacity: imageLoaded ? 1 : 0 }}
      />
      
      <h3 className="product-title">{product.title}</h3>
      <div className="product-price">R$ {product.price.toFixed(2)}</div>
      <div className="product-rating">
        {renderStars(product.rating)}
        <span className="sr-only">Avaliação: {product.rating} estrelas</span>
      </div>
      
      <button
        className={`btn btn-solid ${adding ? 'loading' : ''}`}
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