import Logo from '../Logo/Logo';
import FooterInformation from '../FooterInformation/FooterInformation';
import facebookIcon from '../../assets/icons/facebook.svg';
import instagramIcon from '../../assets/icons/instagram.svg';
import twitterIcon from '../../assets/icons/twitter.svg';
import { footerColumns, socialLinks } from '../../data/siteContent';
import styles from './Footer.module.css';

const SOCIAL_ICONS = {
  facebook: facebookIcon,
  instagram: instagramIcon,
  twitter: twitterIcon,
};

function Footer() {
  // Ano calculado na hora: o copyright nunca fica desatualizado.
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <div className={styles.brand}>
          <Logo variant="white" />
          <p className={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>

          <ul className={styles.social} aria-label="Redes sociais">
            {socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.text}
                  className={styles.socialLink}
                >
                  <img src={SOCIAL_ICONS[social.id]} alt="" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerColumns.map((column) => (
          <FooterInformation
            key={column.title}
            title={column.title}
            informations={column.informations}
          />
        ))}
      </div>

      <div className="container">
        <hr className={styles.divider} />
        <p className={styles.copyright}>© {currentYear} Digital Store</p>
      </div>
    </footer>
  );
}

export default Footer;
