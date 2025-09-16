import { useApp } from '../../../context/AppContext';
import styled from 'styled-components';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background-color: ${props => props.theme.bgPrimary};
  border-bottom: 1px solid ${props => props.theme.border};
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 1000;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
`;

const Brand = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: ${props => props.theme.primary};
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const IconButton = styled.button`
  background: none;
  border: none;
  padding: 0.5rem;
  border-radius: 0.5rem;
  cursor: pointer;
  color: ${props => props.theme.textPrimary};
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    background-color: ${props => props.theme.bgSecondary};
  }

  &:focus-visible {
    outline: 2px solid ${props => props.theme.primary};
    outline-offset: 2px;
  }
`;

const CartCount = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  background-color: ${props => props.theme.primary};
  color: white;
  font-size: 0.75rem;
  font-weight: 600;
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Navbar = () => {
  const { isDark, toggleTheme, getCartCount } = useApp();

  return (
    <Nav>
      <Brand>Mini Loja</Brand>
      <Actions>
        <IconButton
          onClick={toggleTheme}
          aria-label={`Mudar para tema ${isDark ? 'claro' : 'escuro'}`}
        >
          {isDark ? '☀️' : '🌙'}
        </IconButton>
        
        <IconButton aria-label="Abrir carrinho de compras">
          🛒
          {getCartCount() > 0 && <CartCount>{getCartCount()}</CartCount>}
        </IconButton>
      </Actions>
    </Nav>
  );
};

export default Navbar;