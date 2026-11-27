import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Layout from '../Layout/Layout';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Gallery from '../../components/Gallery/Gallery';
import BuyBox from '../../components/BuyBox/BuyBox';
import ProductOptions from '../../components/ProductOptions/ProductOptions';
import Section from '../../components/Section/Section';
import ProductListing from '../../components/ProductListing/ProductListing';
import Loading from '../../components/Loading/Loading';
import { useProduct } from '../../hooks/useProduct';
import { useCart } from '../../hooks/useCart';
import { getFinalPrice } from '../../utils/formatPrice';
import styles from './ProductViewPage.module.css';

/**
 * Parte da página que depende do produto carregado.
 * Fica em um componente separado para podermos usar `key={product.id}`:
 * ao trocar de produto, o React recria este componente do zero e os estados
 * (tamanho/cor escolhidos, imagem da galeria) voltam ao início.
 */
function ProductDetails({ product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [feedback, setFeedback] = useState(null);

  function handleBuy() {
    // Validação simples antes de adicionar ao carrinho.
    if (!selectedSize) {
      setFeedback({ type: 'error', text: 'Selecione um tamanho antes de comprar.' });
      return;
    }

    addItem({
      id: product.id,
      name: product.name,
      image: product.image,
      price: getFinalPrice(product),
      size: selectedSize,
      color: selectedColor ?? product.colors[0],
    });
    setFeedback({ type: 'success', text: 'Produto adicionado ao carrinho!' });
  }

  return (
    <div className={styles.details}>
      <Gallery
        className={styles.gallery}
        images={product.images}
        showThumbs
        width="700"
        height="570"
        radius="4px"
      />

      <div className={styles.buyBoxColumn}>
        <BuyBox
          name={product.name}
          reference={`${product.category} | ${product.brand} | REF: ${product.reference}`}
          stars={product.stars}
          rating={product.rating}
          price={product.price}
          priceDiscount={product.priceDiscount}
          description={product.description}
          onBuy={handleBuy}
        >
          <ProductOptions
            label="Tamanho"
            options={product.sizes}
            shape="square"
            radius="4px"
            type="text"
            onChange={(size) => {
              setSelectedSize(size);
              setFeedback(null);
            }}
          />
          <ProductOptions
            label="Cor"
            options={product.colors}
            shape="circle"
            type="color"
            onChange={setSelectedColor}
          />
        </BuyBox>

        {/* aria-live faz o leitor de tela anunciar a mensagem quando ela aparece */}
        <p
          className={`${styles.feedback} ${feedback ? styles[feedback.type] : ''}`}
          aria-live="polite"
        >
          {feedback?.text}
        </p>
      </div>
    </div>
  );
}

function ProductViewPage() {
  // useParams lê o :id da rota /product/:id
  const { id } = useParams();
  const { product, recommended, isLoading, error } = useProduct(id);

  if (isLoading) {
    return (
      <Layout background="soft">
        <Loading text="Carregando produto..." />
      </Layout>
    );
  }

  if (error || !product) {
    return (
      <Layout background="soft">
        <div className={`container ${styles.notFound}`}>
          <h1>Produto não encontrado</h1>
          <p>{error ?? 'O produto que você procura não existe ou foi removido.'}</p>
          <Link to="/produtos" className={styles.backLink}>
            Ver todos os produtos
          </Link>
        </div>
      </Layout>
    );
  }

  const breadcrumbItems = [
    { text: 'Home', href: '/' },
    { text: 'Produtos', href: '/produtos' },
    { text: product.type, href: `/produtos?filter=${encodeURIComponent(product.type)}` },
    { text: product.brand, href: `/produtos?marca=${encodeURIComponent(product.brand)}` },
    { text: product.name },
  ];

  return (
    <Layout background="soft">
      <div className={`container ${styles.page}`}>
        <Breadcrumb items={breadcrumbItems} />

        <ProductDetails key={product.id} product={product} />

        <Section
          title="Produtos recomendados"
          titleAlign="left"
          link={{ text: 'Ver todos', href: '/products' }}
        >
          <ProductListing products={recommended} />
        </Section>
      </div>
    </Layout>
  );
}

export default ProductViewPage;
