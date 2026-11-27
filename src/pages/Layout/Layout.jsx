import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import styles from './Layout.module.css';

/**
 * Estrutura comum a todas as páginas: Header + conteúdo + Footer.
 * `children` é tudo que for colocado entre <Layout> e </Layout>.
 *
 * @param {{ children: React.ReactNode, background?: 'white' | 'soft' }} props
 */
function Layout({ children, background = 'white' }) {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={`${styles.main} ${styles[background]}`}>{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
