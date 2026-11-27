import { Link } from 'react-router-dom';
import styles from './Breadcrumb.module.css';

/**
 * "Migalhas de pão": mostra onde a pessoa está (Home / Produtos / ...).
 * O último item é a página atual e não tem link.
 *
 * @param {{ items: { text: string, href?: string }[] }} props
 */
function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Você está em" className={styles.breadcrumb}>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.text}-${index}`} className={styles.item}>
              {item.href && !isLast ? (
                <Link to={item.href} className={styles.link}>
                  {item.text}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{item.text}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
