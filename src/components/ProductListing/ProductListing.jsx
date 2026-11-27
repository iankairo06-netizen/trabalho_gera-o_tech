import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductListing.module.css';

/**
 * "Wrapper" que recebe uma lista de produtos e desenha um ProductCard para cada.
 *
 * @param {{
 *   products: Array<{ id?: number, name: string, image: string, price: number, priceDiscount?: number }>,
 *   columns?: number,
 *   emptyMessage?: string
 * }} props
 */
function ProductListing({ products = [], columns = 4, emptyMessage = 'Nenhum produto encontrado.' }) {
  if (products.length === 0) {
    return <p className={styles.empty}>{emptyMessage}</p>;
  }

  return (
    // A variável CSS --columns permite definir o número de colunas via prop.
    <ul className={styles.grid} style={{ '--columns': columns }}>
      {products.map((product) => (
        <li key={product.id ?? product.name} className={styles.item}>
          {/* O spread {...product} repassa todas as propriedades como props. */}
          <ProductCard {...product} />
        </li>
      ))}
    </ul>
  );
}

export default ProductListing;
