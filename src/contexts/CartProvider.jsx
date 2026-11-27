import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartContext } from './CartContext';

const STORAGE_KEY = 'digital-store:cart';

/** Lê o carrinho salvo no navegador (se existir e for válido). */
function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    // localStorage pode falhar (modo privado, JSON inválido...): começa vazio.
    return [];
  }
}

/**
 * Provider do carrinho. Envolve a aplicação no main.jsx.
 * Guarda os itens e expõe funções para alterá-los.
 */
export function CartProvider({ children }) {
  // Passar uma FUNÇÃO para o useState faz a leitura do localStorage acontecer
  // só na primeira renderização ("lazy initial state").
  const [items, setItems] = useState(loadCart);

  // Sempre que os itens mudarem, salva no navegador.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Se não der para salvar, o carrinho continua funcionando em memória.
    }
  }, [items]);

  /**
   * Adiciona um item. Se o mesmo produto/tamanho/cor já estiver no carrinho,
   * apenas soma a quantidade.
   * useCallback mantém a MESMA função entre renders (ela não depende de nada
   * que muda, pois usamos a forma de função do setItems).
   */
  const addItem = useCallback((newItem) => {
    setItems((currentItems) => {
      const key = `${newItem.id}-${newItem.size}-${newItem.color}`;
      const existing = currentItems.find((item) => item.key === key);

      if (existing) {
        return currentItems.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...currentItems, { ...newItem, key, quantity: 1 }];
    });
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  // useMemo evita criar um objeto novo a cada render quando nada mudou,
  // o que faria todos os consumidores do contexto renderizarem à toa.
  const value = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    return { items, totalItems, addItem, clearCart };
  }, [items, addItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
