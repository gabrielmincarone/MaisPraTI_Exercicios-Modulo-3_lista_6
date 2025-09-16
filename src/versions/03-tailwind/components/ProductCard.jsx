import { useState } from 'react';
import { useApp } from '../../../../context/AppContext';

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
      <span key={index} className="text-amber-400">
        {index < Math.floor(rating) ? '★' : '☆'}
      </span>
    ));
  };

  const getTagColor = (tag) => {
    switch (tag) {
      case 'Novo': return 'bg-sky-500';
      case 'Promo': return 'bg-amber-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <article className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 focus-within:outline-none focus-within:ring-2 focus-within:ring-sky-500 relative">
      {product.tag && (
        <span className={`absolute top-4 left-4 px-2 py-1 ${getTagColor(product.tag)} text-white text-xs font-semibold rounded uppercase`}>
          {product.tag}
        </span>
      )}
      
      <img
        src={product.image}
        alt={product.title}
        className="w-full aspect-square object-cover rounded-lg mb-4 bg-gray-100 dark:bg-gray-700 transition-opacity"
        loading="lazy"
        onLoad={() => setImageLoaded(true)}
        style={{ opacity: imageLoaded ? 1 : 0 }}
      />
      
      <h3 className="font-semibold mb-2 line-clamp-2 min-h-[2.5rem] text-gray-900 dark:text-white">
        {product.title}
      </h3>
      
      <div className="text-xl font-bold text-sky-500 mb-2">
        R$ {product.price.toFixed(2)}
      </div>
      
      <div className="flex items-center gap-1 mb-4 text-amber-400">
        {renderStars(product.rating)}
        <span className="sr-only">Avaliação: {product.rating} estrelas</span>
      </div>
      
      <button
        className={`w-full py-2 px-4 rounded-md font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 ${
          adding 
            ? 'bg-sky-400 cursor-not-allowed' 
            : 'bg-sky-500 hover:bg-sky-600 hover:translate-y-[-1px]'
        } text-white`}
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