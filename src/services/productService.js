import { products } from '../data/products';

/**
 * Camada de serviço: o ÚNICO lugar que sabe de onde os produtos vêm.
 *
 * As funções são assíncronas (retornam Promise) de propósito: assim as telas
 * já são escritas como se estivessem consumindo uma API. Para usar uma API real,
 * troque o corpo das funções por algo como:
 *
 *   const response = await fetch(`${API_URL}/products`);
 *   if (!response.ok) throw new Error('Falha ao buscar produtos');
 *   return response.json();
 */

const SIMULATED_DELAY_MS = 250;

/** Simula o tempo de resposta de um servidor. */
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** Busca todos os produtos. */
export async function getProducts() {
  await wait(SIMULATED_DELAY_MS);
  return products;
}

/**
 * Busca um produto pelo id.
 * @param {string|number} id valor vindo da URL (/product/:id), por isso pode ser string
 * @returns {Promise<import('../data/products').Product | null>}
 */
export async function getProductById(id) {
  await wait(SIMULATED_DELAY_MS);
  return products.find((product) => product.id === Number(id)) ?? null;
}

/**
 * Produtos recomendados: primeiro os da mesma categoria, depois completa com outros.
 * @param {import('../data/products').Product} product
 * @param {number} limit
 */
export async function getRecommendedProducts(product, limit = 4) {
  await wait(SIMULATED_DELAY_MS);
  const others = products.filter((item) => item.id !== product.id);
  const sameCategory = others.filter((item) => item.category === product.category);
  const rest = others.filter((item) => item.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
