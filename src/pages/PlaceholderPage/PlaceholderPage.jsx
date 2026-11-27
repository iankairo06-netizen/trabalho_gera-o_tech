import { Link } from 'react-router-dom';
import Layout from '../Layout/Layout';
import styles from './PlaceholderPage.module.css';

/**
 * Página genérica para rotas que ainda não fazem parte do escopo do projeto
 * (Categorias, Meus Pedidos, Login, Cadastro). Evita links quebrados.
 *
 * @param {{ title: string, description?: string }} props
 */
function PlaceholderPage({ title, description = 'Esta página está em construção. Volte em breve!' }) {
  return (
    <Layout background="soft">
      <div className={`container ${styles.page}`}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.description}>{description}</p>
        <Link to="/produtos" className={styles.button}>
          Ver produtos
        </Link>
      </div>
    </Layout>
  );
}

export default PlaceholderPage;
