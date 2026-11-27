import { useId } from 'react';
import styles from './SortSelect.module.css';

export const SORT_OPTIONS = [
  { value: 'relevance', text: 'Mais relevantes' },
  { value: 'lowest-price', text: 'Menor preço' },
  { value: 'highest-price', text: 'Maior preço' },
];

/**
 * Campo "Ordenar por" (select controlado).
 * @param {{ value: string, onChange: (value: string) => void }} props
 */
function SortSelect({ value, onChange }) {
  const selectId = useId();

  return (
    <div className={styles.wrapper}>
      <label htmlFor={selectId} className={styles.label}>
        Ordenar por
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={styles.select}
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.text}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SortSelect;
