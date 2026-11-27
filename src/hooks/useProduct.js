import { useEffect, useState } from 'react';
import { getProductById, getRecommendedProducts } from '../services/productService';

/**
 * Carrega um produto pelo id e a lista de recomendados.
 * O efeito roda de novo sempre que o `id` mudar (ex.: clicar num recomendado).
 *
 * @param {string} id
 */
export function useProduct(id) {
  const [state, setState] = useState({
    product: null,
    recommended: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let ignore = false;

    // Volta para "carregando" ao trocar de produto.
    setState((previous) => ({ ...previous, isLoading: true, error: null }));

    async function load() {
      try {
        const product = await getProductById(id);
        const recommended = product ? await getRecommendedProducts(product) : [];
        if (!ignore) setState({ product, recommended, isLoading: false, error: null });
      } catch {
        if (!ignore) {
          setState({
            product: null,
            recommended: [],
            isLoading: false,
            error: 'Não foi possível carregar o produto.',
          });
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [id]);

  return state;
}
