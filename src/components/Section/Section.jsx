import { PiArrowRight } from 'react-icons/pi';
import AppLink from '../AppLink/AppLink';
import styles from './Section.module.css';

/**
 * Padrão visual das seções: título (esquerda ou centro), link opcional e conteúdo.
 *
 * @param {{
 *   title: string,
 *   titleAlign?: 'left' | 'center',
 *   link?: { text: string, href: string },
 *   className?: string,
 *   children: React.ReactNode
 * }} props
 */
function Section({ title, titleAlign = 'left', link, className = '', children }) {
  // Valida o valor: qualquer coisa diferente de "center" vira "left" (o padrão).
  const align = titleAlign === 'center' ? 'center' : 'left';

  return (
    <section className={`${styles.section} ${className}`}>
      <div className={`${styles.header} ${styles[align]}`}>
        <h2 className={styles.title}>{title}</h2>

        {link && (
          <AppLink href={link.href} className={styles.link}>
            {link.text}
            <PiArrowRight size={18} aria-hidden="true" />
          </AppLink>
        )}
      </div>

      {children}
    </section>
  );
}

export default Section;
