import { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import styled, { keyframes, css } from 'styled-components';

const Card = styled.article`
  background-color: ${props => props.theme.bgPrimary};
  border: 1px solid ${props => props.theme.border};
  border-radius: 0.75rem;
  padding: 1.5rem;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  }

  &:focus-within {
    outline: 2px solid ${props => props.theme.primary};
    outline-offset: 2px;
  }
`;

const Tag = styled.span`
  position: absolute;
  top: 1rem;
  left: 1rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  background-color: ${props => 
    props.$tag === 'Novo' ? props.theme.primary : 
    props.$tag === 'Promo' ? props.theme.warning : 
    props.theme.gray};
  color: white;
`;

const Image = styled.img`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
  background-color: ${props => props.theme.bgSecondary};
  transition: opacity 0.2s ease;
`;

const Title = styled.h3`
  font-weight: 600;
  margin-bottom: 0.5rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.5rem;
  color: ${props => props.theme.textPrimary};
`;

const Price = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${props => props.theme.primary};
  margin-bottom: 0.5rem;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-bottom: 1rem;
  color: ${props => props.theme.warning};
`;

const Button = styled.button`
  width: 100%;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 2px solid transparent;

  &:focus-visible {
    outline: 2px solid ${props => props.theme.primary};
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  ${props => props.$variant === 'solid' && css`
    background-color: ${props.theme.primary};
    color: white;

    &:hover:not(:disabled) {
      background-color: ${props.theme.primaryHover};
      transform: translateY(-1px);
    }
  `}
`;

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
    <Card>
      {product.tag && (
        <Tag $tag={product.tag}>{product.tag}</Tag>
      )}
      
      <Image
        src={product.image}
        alt={product.title}
        loading="lazy"
        onLoad={() => setImageLoaded(true)}
        style={{ opacity: imageLoaded ? 1 : 0 }}
      />
      
      <Title>{product.title}</Title>
      <Price>R$ {product.price.toFixed(2)}</Price>
      <Rating>
        {renderStars(product.rating)}
        <span className="sr-only">Avaliação: {product.rating} estrelas</span>
      </Rating>
      
      <Button
        $variant="solid"
        onClick={handleAddToCart}
        disabled={adding}
        aria-label={`Adicionar ${product.title} ao carrinho`}
      >
        {adding ? 'Adicionando...' : 'Adicionar ao Carrinho'}
      </Button>
    </Card>
  );
};

export default ProductCard;