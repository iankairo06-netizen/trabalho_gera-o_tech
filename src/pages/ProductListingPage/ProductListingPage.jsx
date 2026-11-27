import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../Layout/Layout';
import Section from '../../components/Section/Section';
import ProductListing from '../../components/ProductListing/ProductListing';
import SortSelect from '../../components/SortSelect/SortSelect';
import FilterPanel from '../../components/FilterPanel/FilterPanel';
import Loading from '../../components/Loading/Loading';
import { useProducts } from '../../hooks/useProducts';
import { filterProducts } from '../../utils/filterProducts';
import styles from './ProductListingPage.module.css';

/** Pega os valores únicos de um campo e ordena alfabeticamente. */
function getUniqueValues(products, field) {
  return [...new Set(products.map((product) => product[field]))].sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  );
}

/** Transforma ["Nike", "Puma"] em [{ text: "Nike" }, { text: "Puma" }]. */
function toOptions(values) {
  return values.map((value) => ({ text: value }));
}

// Nome de cada filtro na URL. Ex.: /produtos?marca=Nike&marca=Puma&estado=Novo
const PARAMS = {
  search: 'filter',
  brand: 'marca',
  category: 'categoria',
  gender: 'genero',
  condition: 'estado',
  sort: 'ordem',
};

function ProductListingPage() {
  const { products, isLoading, error } = useProducts();

  /*
   * Os filtros ficam NA URL (query string) e não em useState.
   * Vantagens: o link pode ser compartilhado (quem abrir vê os mesmos filtros)
   * e a busca do cabeçalho (/produtos?filter=tenis) já chega aplicada.
   */
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    search: searchParams.get(PARAMS.search) ?? '',
    brands: searchParams.getAll(PARAMS.brand),
    categories: searchParams.getAll(PARAMS.category),
    genders: searchParams.getAll(PARAMS.gender),
    condition: searchParams.get(PARAMS.condition) ?? '',
    sort: searchParams.get(PARAMS.sort) ?? 'relevance',
  };

  // As opções dos filtros saem dos próprios produtos: produto novo com uma
  // marca nova já aparece no filtro, sem mexer neste código.
  // useMemo guarda o resultado e só recalcula quando `products` mudar.
  const filterGroups = useMemo(
    () => [
      { key: PARAMS.brand, title: 'Marca', inputType: 'checkbox', options: toOptions(getUniqueValues(products, 'brand')) },
      { key: PARAMS.category, title: 'Categoria', inputType: 'checkbox', options: toOptions(getUniqueValues(products, 'category')) },
      { key: PARAMS.gender, title: 'Gênero', inputType: 'checkbox', options: toOptions(getUniqueValues(products, 'gender')) },
      {
        key: PARAMS.condition,
        title: 'Estado',
        inputType: 'radio',
        // value: '' representa "sem filtro" (o ?? do FilterGroup mantém o '').
        options: [{ text: 'Todos', value: '' }, ...toOptions(getUniqueValues(products, 'condition'))],
      },
    ],
    [products],
  );

  const selected = {
    [PARAMS.brand]: filters.brands,
    [PARAMS.category]: filters.categories,
    [PARAMS.gender]: filters.genders,
    [PARAMS.condition]: [filters.condition],
  };

  // Valor DERIVADO: calculado a partir dos dados + filtros, não guardado em estado.
  const filteredProducts = filterProducts(products, filters);

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.categories.length > 0 ||
    filters.genders.length > 0 ||
    Boolean(filters.condition) ||
    Boolean(filters.search);

  /** Atualiza a URL. `replace` evita encher o histórico a cada clique. */
  function updateParams(changeParams) {
    const nextParams = new URLSearchParams(searchParams);
    changeParams(nextParams);
    setSearchParams(nextParams, { replace: true });
  }

  function handleFilterChange(groupKey, value, checked) {
    updateParams((params) => {
      if (groupKey === PARAMS.condition) {
        // radio: só um valor (ou nenhum, se for "Todos")
        if (value) params.set(groupKey, value);
        else params.delete(groupKey);
        return;
      }

      // checkbox: lista de valores -> adiciona ou remove o clicado
      const current = params.getAll(groupKey);
      const next = checked ? [...current, value] : current.filter((item) => item !== value);
      params.delete(groupKey);
      next.forEach((item) => params.append(groupKey, item));
    });
  }

  function handleSortChange(value) {
    updateParams((params) => {
      if (value === 'relevance') params.delete(PARAMS.sort);
      else params.set(PARAMS.sort, value);
    });
  }

  function handleClearFilters() {
    // Mantém só a ordenação escolhida.
    updateParams((params) => {
      Object.values(PARAMS)
        .filter((key) => key !== PARAMS.sort)
        .forEach((key) => params.delete(key));
    });
  }

  const total = filteredProducts.length;
  const totalText = `${total} ${total === 1 ? 'produto' : 'produtos'}`;
  const title = filters.search
    ? `Resultados para "${filters.search}" - ${totalText}`
    : `${totalText} ${total === 1 ? 'encontrado' : 'encontrados'}`;

  return (
    <Layout background="soft">
      <div className={`container ${styles.page}`}>
        <aside className={styles.sidebar} aria-label="Ordenação e filtros">
          <SortSelect value={filters.sort} onChange={handleSortChange} />
          <FilterPanel
            groups={filterGroups}
            selected={selected}
            onChange={handleFilterChange}
            onClear={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </aside>

        <div className={styles.results}>
          {isLoading && <Loading text="Carregando produtos..." />}
          {error && <p role="alert">{error}</p>}
          {!isLoading && !error && (
            <Section title={title} titleAlign="left">
              <ProductListing
                products={filteredProducts}
                columns={3}
                emptyMessage="Nenhum produto encontrado com esses filtros. Tente remover algum filtro ou buscar outro termo."
              />
            </Section>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default ProductListingPage;
