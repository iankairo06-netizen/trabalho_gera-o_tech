import { getFinalPrice } from './formatPrice';

/**
 * Remove acentos e deixa minúsculo, para a busca achar "tenis" e "Tênis".
 * @param {string} text
 */
export function normalizeText(text = '') {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Função PURA de filtro e ordenação: recebe dados e devolve um novo array,
 * sem alterar nada fora dela. Isso facilita testar e reaproveitar a lógica.
 *
 * @param {Array} products lista completa de produtos
 * @param {{
 *   search?: string,
 *   brands?: string[],
 *   categories?: string[],
 *   genders?: string[],
 *   condition?: string,
 *   sort?: 'relevance' | 'lowest-price' | 'highest-price'
 * }} filters
 */
export function filterProducts(products, filters = {}) {
  const {
    search = '',
    brands = [],
    categories = [],
    genders = [],
    condition = '',
    sort = 'relevance',
  } = filters;

  const searchTerm = normalizeText(search);

  const filtered = products.filter((product) => {
    const matchesSearch =
      !searchTerm ||
      normalizeText(`${product.name} ${product.brand} ${product.category}`).includes(searchTerm);

    // Um array vazio significa "nenhum filtro marcado" -> aceita tudo.
    const matchesBrand = brands.length === 0 || brands.includes(product.brand);
    const matchesCategory = categories.length === 0 || categories.includes(product.category);
    const matchesGender = genders.length === 0 || genders.includes(product.gender);
    const matchesCondition = !condition || product.condition === condition;

    return matchesSearch && matchesBrand && matchesCategory && matchesGender && matchesCondition;
  });

  // .sort() altera o array original, por isso ordenamos uma CÓPIA ([...filtered]).
  if (sort === 'lowest-price') {
    return [...filtered].sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
  }
  if (sort === 'highest-price') {
    return [...filtered].sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
  }
  return filtered;
}
