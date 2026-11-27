import AppLink from '../AppLink/AppLink';
import styles from './FooterInformation.module.css';

/**
 * Coluna de informações do rodapé.
 * Renderiza dinamicamente quantos itens vierem no array `informations`.
 *
 * @param {{ title: string, informations: { text: string, link?: string }[] }} props
 */
function FooterInformation({ title, informations = [] }) {
  return (
    <div className={styles.column}>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {informations.map((information) => (
          // A `key` ajuda o React a identificar cada item da lista.
          // Use um valor único e estável (evite o índice do array quando possível).
          <li key={information.text}>
            {information.link ? (
              <AppLink href={information.link} className={styles.link}>
                {information.text}
              </AppLink>
            ) : (
              <span className={styles.text}>{information.text}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterInformation;
