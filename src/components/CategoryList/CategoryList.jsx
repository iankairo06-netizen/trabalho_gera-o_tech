import { Link } from 'react-router-dom';
import { PiBaseballCap, PiHeadphones, PiPants, PiSneaker, PiTShirt } from 'react-icons/pi';
import styles from './CategoryList.module.css';

/** Mapa id -> ícone. Guardamos o componente (sem <>) para renderizar depois. */
const CATEGORY_ICONS = {
  camisetas: PiTShirt,
  calcas: PiPants,
  bones: PiBaseballCap,
  headphones: PiHeadphones,
  tenis: PiSneaker,
};

/**
 * Atalhos circulares de categorias.
 * @param {{ categories: { id: string, text: string, href: string }[] }} props
 */
function CategoryList({ categories = [] }) {
  return (
    <ul className={styles.list}>
      {categories.map((category) => {
        // Variável com letra maiúscula para o JSX entender que é um componente.
        const Icon = CATEGORY_ICONS[category.id] ?? PiSneaker;
        return (
          <li key={category.id}>
            <Link to={category.href} className={styles.item}>
              <span className={styles.circle}>
                <Icon size={48} aria-hidden="true" />
              </span>
              <span className={styles.text}>{category.text}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default CategoryList;
