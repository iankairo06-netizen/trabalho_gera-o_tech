import { Link } from 'react-router-dom';
import styles from './SpecialOffer.module.css';

/**
 * Banner de oferta especial (bloco "Air Jordan edição de colecionador" do Figma).
 *
 * @param {{ image: string, label: string, title: string, description: string, href: string, buttonText?: string }} props
 */
function SpecialOffer({ image, label, title, description, href, buttonText = 'Ver Oferta' }) {
  return (
    <section className={styles.offer}>
      <div className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.image} loading="lazy" />
      </div>

      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        <Link to={href} className={styles.button}>
          {buttonText}
        </Link>
      </div>
    </section>
  );
}

export default SpecialOffer;
