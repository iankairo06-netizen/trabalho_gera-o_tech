import { Link } from 'react-router-dom';
import { formatPrice, getDiscountPercentage } from '../../utils/formatPrice';
import styles from './ProductCard.module.css';

/**
 * Cartão de produto.
 * Se `priceDiscount` existir, o `price` aparece riscado em cinza claro.
 *
 * @param {{
 *   id?: number,
 *   image: string,
 *   name: string,
 *   price: number,
 *   priceDiscount?: number,
 *   type?: string
 * }} props
 */
function ProductCard({ id, image, name, price, priceDiscount, type }) {
  const hasDiscount = priceDiscount != null && priceDiscount < price;
  const discountPercentage = hasDiscount ? getDiscountPercentage(price, priceDiscount) : 0;

  const content = (
    <>
      <div className={styles.imageWrapper}>
        {hasDiscount && <span className={styles.badge}>{discountPercentage}% OFF</span>}
        <img src={image} alt={name} width={292} height={321} loading="lazy" className={styles.image} />
      </div>

      <div className={styles.info}>
        {type && <span className={styles.type}>{type}</span>}
        <h3 className={styles.name}>{name}</h3>

        <p className={styles.prices}>
          {/* <del> indica semanticamente "preço antigo" para leitores de tela. */}
          {hasDiscount ? (
            <>
              <del className={styles.oldPrice}>{formatPrice(price)}</del>
              <span className={styles.price}>{formatPrice(priceDiscount)}</span>
            </>
          ) : (
            <span className={styles.price}>{formatPrice(price)}</span>
          )}
        </p>
      </div>
    </>
  );

  // Com `id`, o cartão inteiro vira um link para a página do produto.
  if (id != null) {
    return (
      <Link to={`/product/${id}`} className={styles.card}>
        {content}
      </Link>
    );
  }

  return <article className={styles.card}>{content}</article>;
}

export default ProductCard;
