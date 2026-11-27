import { useId } from 'react';
import styles from './FilterGroup.module.css';

/**
 * Grupo de filtros (checkbox ou radio).
 *
 * É um componente "controlado": quem usa informa quais valores estão marcados
 * (`selectedValues`) e é avisado das mudanças pelo `onChange`. Assim o estado
 * fica em um lugar só (na página), e o componente apenas exibe.
 *
 * @param {{
 *   title: string,
 *   inputType?: 'checkbox' | 'radio',
 *   options: { text: string, value?: string }[],
 *   name?: string,
 *   selectedValues?: string[],
 *   onChange?: (value: string, checked: boolean) => void
 * }} props
 */
function FilterGroup({
  title,
  inputType = 'checkbox',
  options = [],
  name,
  selectedValues = [],
  onChange,
}) {
  // useId gera um id único e estável, útil para ligar <label> e <input>
  // mesmo que o componente apareça várias vezes na mesma página.
  const groupId = useId();
  const groupName = name ?? groupId;

  return (
    <fieldset className={styles.group}>
      <legend className={styles.title}>{title}</legend>

      <ul className={styles.options}>
        {options.map((option) => {
          // `value` é opcional: quando não vier, usamos o próprio texto.
          // O operador ?? só troca quando o valor é null ou undefined.
          const value = option.value ?? option.text;
          // ids de HTML não podem ter espaços, então trocamos por "-".
          const inputId = `${groupId}-${(value || 'all').replace(/\s+/g, '-')}`;

          return (
            <li key={inputId}>
              <label htmlFor={inputId} className={styles.option}>
                <input
                  id={inputId}
                  type={inputType}
                  name={groupName}
                  value={value}
                  checked={selectedValues.includes(value)}
                  onChange={(event) => onChange?.(value, event.target.checked)}
                  className={styles.input}
                />
                <span>{option.text}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

export default FilterGroup;
