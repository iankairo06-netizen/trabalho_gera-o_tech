import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CartProvider } from './contexts/CartProvider';
import './styles/global.css';

/*
 * Ponto de entrada da aplicação.
 * - StrictMode: ajuda a encontrar problemas durante o desenvolvimento.
 * - BrowserRouter: habilita as rotas usando a URL do navegador.
 * - CartProvider: deixa o carrinho disponível para todos os componentes.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
);
