import starIcon from '../../assets/star-icon.svg';
import { formatPrice } from '../../utils/formatPrice';
import styles from './BuyBox.module.css';

/**
 * Caixa de compra: informações do produto + botão "Comprar".
 * Variações (tamanho, cor) entram como `children` (ex.: <ProductOptions />).
 *
 * @param {{
 *   name: string,
 *   reference: string,
 *   stars: number,
 *   rating: number,
 *   price: number,
 *   priceDiscount?: number,
 *   description: string,
 *   onBuy?: () => void,
 *   children?: React.ReactNode
 * }} props
 */
function BuyBox({ name, reference, stars, rating, price, priceDiscount, description, onBuy, children }) {
  const hasDiscount = priceDiscount != null && priceDiscount < price;
  const formattedStars = stars?.toLocaleString('pt-BR', { minimumFractionDigits: 1 });

  return (
    <div className={styles.buyBox}>
      <h1 className={styles.name}>{name}</h1>
      <p className={styles.reference}>{reference}</p>

      <div className={styles.reviews}>
        <span className={styles.stars} aria-label={`Nota ${formattedStars} de 5`}>
          {formattedStars}
          <img src={starIcon} alt="" width={16} height={16} />
        </span>
        <span className={styles.rating}>({rating} avaliações)</span>
      </div>

      <p className={styles.prices}>
        {hasDiscount ? (
          <>
            <span className={styles.price}>{formatPrice(priceDiscount)}</span>
            <del className={styles.oldPrice}>{formatPrice(price)}</del>
          </>
        ) : (
          <span className={styles.price}>{formatPrice(price)}</span>
        )}
      </p>

      <div className={styles.descriptionBlock}>
        <h2 className={styles.descriptionTitle}>Descrição do produto</h2>
        <p className={styles.description}>{description}</p>
      </div>

      {children && <div className={styles.children}>{children}</div>}

      <button type="button" className={styles.buyButton} onClick={onBuy}>
        Comprar
      </button>
    </div>
  );
}

export default BuyBox;
