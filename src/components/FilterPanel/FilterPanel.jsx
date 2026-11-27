import FilterGroup from '../FilterGroup/FilterGroup';
import styles from './FilterPanel.module.css';

/**
 * Caixa branca "Filtrar por" que agrupa vários <FilterGroup />.
 *
 * @param {{
 *   groups: { key: string, title: string, inputType: 'checkbox' | 'radio', options: { text: string, value?: string }[] }[],
 *   selected: Record<string, string[]>,
 *   onChange: (groupKey: string, value: string, checked: boolean) => void,
 *   onClear: () => void,
 *   hasActiveFilters: boolean
 * }} props
 */
function FilterPanel({ groups, selected, onChange, onClear, hasActiveFilters }) {
  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Filtrar por</h2>
        {hasActiveFilters && (
          <button type="button" className={styles.clear} onClick={onClear}>
            Limpar
          </button>
        )}
      </div>
      <hr className={styles.divider} />

      <div className={styles.groups}>
        {groups.map((group) => (
          <FilterGroup
            key={group.key}
            name={group.key}
            title={group.title}
            inputType={group.inputType}
            options={group.options}
            selectedValues={selected[group.key] ?? []}
            onChange={(value, checked) => onChange(group.key, value, checked)}
          />
        ))}
      </div>
    </div>
  );
}

export default FilterPanel;
