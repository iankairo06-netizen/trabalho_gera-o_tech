import { useEffect, useState } from 'react';
import { getProducts } from '../services/productService';

/**
 * Hook customizado que carrega a lista de produtos.
 * Hooks customizados isolam lógica reutilizável (estado + efeito) fora do JSX.
 *
 * @returns {{ products: Array, isLoading: boolean, error: string | null }}
 */
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Se o componente sair da tela antes da resposta chegar, ignoramos o
    // resultado. Isso evita atualizar estado de um componente desmontado.
    let ignore = false;

    getProducts()
      .then((data) => {
        if (!ignore) setProducts(data);
      })
      .catch(() => {
        if (!ignore) setError('Não foi possível carregar os produtos.');
      })
      .finally(() => {
        if (!ignore) setIsLoading(false);
      });

    // Função de limpeza: roda quando o componente desmonta.
    return () => {
      ignore = true;
    };
  }, []); // [] = roda só uma vez, quando o componente aparece na tela

  return { products, isLoading, error };
}
