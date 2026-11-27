import logoHeader from '../../assets/logo-header.svg';
import logoFooter from '../../assets/logo-footer.svg';
import styles from './Logo.module.css';

const LOGOS = {
  default: logoHeader, // texto escuro, para fundo claro (cabeçalho)
  white: logoFooter, // texto branco, para fundo escuro (rodapé)
};

/**
 * Logomarca da loja (253x44 px).
 * @param {{ variant?: 'default' | 'white' }} props
 */
function Logo({ variant = 'default' }) {
  return (
    <img
      src={LOGOS[variant] ?? LOGOS.default}
      alt="Digital Store"
      width={253}
      height={44}
      className={styles.logo}
    />
  );
}

export default Logo;
