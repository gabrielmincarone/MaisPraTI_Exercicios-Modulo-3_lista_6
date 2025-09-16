import { createGlobalStyle } from 'styled-components';

// Tema claro
export const lightTheme = {
  // Cores
  bgPrimary: '#ffffff',
  bgSecondary: '#f9fafb',
  textPrimary: '#111827',
  textSecondary: '#6b7280',
  border: '#e5e7eb',
  primary: '#0ea5e9',
  primaryHover: '#0284c7',
  success: '#10b981',
  warning: '#f59e0b',
  shadow: 'rgba(0, 0, 0, 0.1)',
  gray: '#6b7280',

  // Espaçamentos
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem'
  },

  // Bordas
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem'
  },

  // Sombras
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.1)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
  }
};

// Tema escuro
export const darkTheme = {
  ...lightTheme,
  bgPrimary: '#111827',
  bgSecondary: '#1f2937',
  textPrimary: '#f9fafb',
  textSecondary: '#d1d5db',
  border: '#374151',
  shadow: 'rgba(0, 0, 0, 0.3)'
};

// Estilos globais
export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    background-color: ${props => props.theme.bgPrimary};
    color: ${props => props.theme.textPrimary};
    transition: background-color 0.2s ease, color 0.2s ease;
    line-height: 1.5;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  // Focus visible para acessibilidade
  button:focus-visible,
  [tabindex]:focus-visible {
    outline: 2px solid ${props => props.theme.primary};
    outline-offset: 2px;
  }

  // Animações
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes scale {
    from { transform: scale(0.95); }
    to { transform: scale(1); }
  }

  // Utilitários de animação
  .animate-fadeIn {
    animation: fadeIn 0.2s ease-in-out;
  }

  .animate-scale {
    animation: scale 0.2s ease-in-out;
  }
`;

// Tipos de tema para TypeScript (opcional)
export const theme = {
  light: lightTheme,
  dark: darkTheme
};