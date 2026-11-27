import { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

/**
 * Atalho para acessar o carrinho: const { totalItems, addItem } = useCart();
 * Dá um erro claro se alguém usar fora do <CartProvider>.
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart precisa ser usado dentro de <CartProvider>.');
  }
  return context;
}
