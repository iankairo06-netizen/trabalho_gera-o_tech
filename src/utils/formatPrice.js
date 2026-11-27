// Cria o formatador UMA vez (fora da função) para não recriá-lo a cada chamada.
const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

/**
 * Formata um número como moeda brasileira.
 * @example formatPrice(219) // "R$ 219,00"
 * @param {number} value
 * @returns {string}
 */
export function formatPrice(value) {
  return currencyFormatter.format(value);
}

/**
 * Retorna o preço que a pessoa realmente paga (com desconto, se houver).
 * @param {{ price: number, priceDiscount?: number }} product
 */
export function getFinalPrice(product) {
  return product.priceDiscount ?? product.price;
}

/**
 * Calcula o percentual de desconto arredondado.
 * @example getDiscountPercentage(200, 100) // 50
 */
export function getDiscountPercentage(price, priceDiscount) {
  if (!priceDiscount || priceDiscount >= price) return 0;
  return Math.round(((price - priceDiscount) / price) * 100);
}
