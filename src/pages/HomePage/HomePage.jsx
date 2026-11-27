import { Link } from 'react-router-dom';
import Layout from '../Layout/Layout';
import Gallery from '../../components/Gallery/Gallery';
import Section from '../../components/Section/Section';
import ProductListing from '../../components/ProductListing/ProductListing';
import CategoryList from '../../components/CategoryList/CategoryList';
import SpecialOffer from '../../components/SpecialOffer/SpecialOffer';
import Loading from '../../components/Loading/Loading';
import { useProducts } from '../../hooks/useProducts';
import { featuredCollections, homeCategories, homeSlides } from '../../data/siteContent';
import styles from './HomePage.module.css';

const TRENDING_LIMIT = 8;

function HomePage() {
  const { products, isLoading, error } = useProducts();
  const trendingProducts = products.slice(0, TRENDING_LIMIT);

  return (
    <Layout background="soft">
      {/* 5.1 - Slide de imagens */}
      <Gallery images={homeSlides} width="1440" height="681" />

      <div className={`container ${styles.content}`}>
        {/* 5.2 - Coleções em destaque (HTML + CSS comuns como children) */}
        <Section title="Coleções em destaque" titleAlign="center">
          <ul className={styles.collections}>
            {featuredCollections.map((collection) => (
              <li key={collection.image} className={styles.collection}>
                <img src={collection.image} alt={collection.alt} className={styles.collectionImage} />
                <span className={styles.collectionBadge}>{collection.discount}</span>
                <Link to={collection.href} className={styles.collectionButton}>
                  Comprar
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.categories}>
            <CategoryList categories={homeCategories} />
          </div>
        </Section>

        {/* 5.3 - Produtos em alta (8 produtos) */}
        <Section
          title="Produtos em alta"
          titleAlign="left"
          link={{ text: 'Ver todos', href: '/produtos' }}
        >
          {isLoading && <Loading text="Carregando produtos..." />}
          {error && <p role="alert">{error}</p>}
          {!isLoading && !error && <ProductListing products={trendingProducts} />}
        </Section>
      </div>

      {/* Extra do Figma: bloco de oferta especial */}
      <div className={styles.offerWrapper}>
        <div className="container">
          <SpecialOffer
            image="/product-image-1.jpeg"
            label="Oferta especial"
            title="Air Jordan edição de colecionador"
            description="Couro premium, as cores mais desejadas da temporada e unidades limitadas. Garanta o seu antes que acabe."
            href="/product/6"
          />
        </div>
      </div>
    </Layout>
  );
}

export default HomePage;
