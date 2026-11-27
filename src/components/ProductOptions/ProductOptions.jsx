import { useState } from 'react';
import styles from './ProductOptions.module.css';

/**
 * Opções do produto (tamanhos ou cores).
 *
 * @param {{
 *   options: string[],                 // ex.: ["39", "40"] ou ["#000", "#FFF"]
 *   shape?: 'square' | 'circle',
 *   radius?: string,                   // só vale para "square"
 *   type?: 'text' | 'color',
 *   label?: string,                    // título opcional, ex.: "Tamanho"
 *   onChange?: (option: string) => void
 * }} props
 */
function ProductOptions({
  options = [],
  shape = 'square',
  radius = '4px',
  type = 'text',
  label,
  onChange,
}) {
  const [selected, setSelected] = useState(null);

  function handleSelect(option) {
    setSelected(option);
    onChange?.(option); // ?. = só chama se a função foi passada
  }

  return (
    <div className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}

      {/* role="radiogroup" informa a leitores de tela que é uma escolha única */}
      <div className={styles.options} role="radiogroup" aria-label={label}>
        {options.map((option) => {
          const isSelected = option === selected;

          const style = {
            // radius só se aplica ao quadrado; o círculo usa 50% no CSS.
            borderRadius: shape === 'square' ? radius : undefined,
            backgroundColor: type === 'color' ? option : undefined,
          };

          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={type === 'color' ? `Cor ${option}` : option}
              className={[
                styles.option,
                styles[shape],
                styles[type],
                isSelected ? styles.selected : '',
              ].join(' ')}
              style={style}
              onClick={() => handleSelect(option)}
            >
              {type === 'text' && option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ProductOptions;
