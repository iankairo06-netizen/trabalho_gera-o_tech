import { useState } from 'react';
import arrowLeft from '../../assets/icons/arrow-left.svg';
import arrowRight from '../../assets/icons/arrow-right.svg';
import styles from './Gallery.module.css';

/**
 * Galeria / carrossel de imagens.
 *
 * Como o deslize funciona: todas as imagens ficam lado a lado em uma "trilha"
 * (track). Só uma cabe na área visível (overflow: hidden). Para mostrar a
 * imagem N, movemos a trilha N * 100% para a esquerda com translateX, e o
 * `transition` do CSS anima esse movimento.
 *
 * @param {{
 *   className?: string,
 *   width?: number | string,   // largura em px, ex.: "1440"
 *   height?: number | string,  // altura em px, ex.: "681"
 *   radius?: string,           // ex.: "4px"
 *   showThumbs?: boolean,      // basta escrever <Gallery showThumbs />
 *   images: { src: string, alt?: string }[]
 * }} props
 */
function Gallery({ className = '', width, height, radius = '0px', showThumbs = false, images = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Hooks sempre antes de qualquer `return` (regra dos Hooks).
  if (images.length === 0) return null;

  const lastIndex = images.length - 1;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === lastIndex;

  function goToPrevious() {
    // Usar a função (prev) => ... garante que partimos do valor mais recente.
    setCurrentIndex((previous) => Math.max(previous - 1, 0));
  }

  function goToNext() {
    setCurrentIndex((previous) => Math.min(previous + 1, lastIndex));
  }

  // width/height viram largura máxima + proporção: no desktop fica exatamente
  // no tamanho pedido e em telas menores encolhe sem distorcer.
  const viewportStyle = {
    maxWidth: width ? `${width}px` : undefined,
    aspectRatio: width && height ? `${width} / ${height}` : undefined,
    borderRadius: radius,
  };

  return (
    <div
      className={`${styles.gallery} ${className}`}
      style={{ maxWidth: width ? `${width}px` : undefined }}
    >
      <div
        className={styles.viewport}
        style={viewportStyle}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Galeria de imagens"
      >
        <div className={styles.track} style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {images.map((image, index) => (
            <img
              key={`${image.src}-${index}`}
              src={image.src}
              alt={image.alt ?? `Imagem ${index + 1} de ${images.length}`}
              className={styles.slide}
              aria-hidden={index !== currentIndex}
              draggable={false}
            />
          ))}
        </div>

        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowLeft}`}
          onClick={goToPrevious}
          disabled={isFirst}
          aria-label="Imagem anterior"
        >
          <img src={arrowLeft} alt="" />
        </button>

        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowRight}`}
          onClick={goToNext}
          disabled={isLast}
          aria-label="Próxima imagem"
        >
          <img src={arrowRight} alt="" />
        </button>

        {/* Indicadores (bolinhas) como no Figma, quando não há miniaturas */}
        {!showThumbs && (
          <div className={styles.dots}>
            {images.map((image, index) => (
              <button
                key={`dot-${image.src}-${index}`}
                type="button"
                className={`${styles.dot} ${index === currentIndex ? styles.dotActive : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Ir para a imagem ${index + 1}`}
                aria-current={index === currentIndex}
              />
            ))}
          </div>
        )}
      </div>

      {showThumbs && (
        <ul className={styles.thumbs}>
          {images.map((image, index) => {
            const isSelected = index === currentIndex;
            return (
              <li key={`thumb-${image.src}-${index}`}>
                <button
                  type="button"
                  className={`${styles.thumb} ${isSelected ? styles.thumbSelected : ''}`}
                  style={{ borderRadius: radius }}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Ver imagem ${index + 1}`}
                  aria-current={isSelected}
                >
                  <img src={image.src} alt="" style={{ borderRadius: radius }} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Gallery;
