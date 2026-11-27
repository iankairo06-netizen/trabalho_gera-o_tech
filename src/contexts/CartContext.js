import { createContext } from 'react';

/**
 * Context API: permite compartilhar o carrinho entre componentes distantes
 * (ex.: o botão Comprar da página de produto e o ícone do cabeçalho) sem
 * precisar passar props por vários níveis ("prop drilling").
 */
export const CartContext = createContext(null);
