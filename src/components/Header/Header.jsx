import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { PiMagnifyingGlass } from 'react-icons/pi';
import Logo from '../Logo/Logo';
import cartIcon from '../../assets/mini-cart.svg';
import { mainNavLinks } from '../../data/siteContent';
import { useCart } from '../../hooks/useCart';
import styles from './Header.module.css';

function Header() {
  const navigate = useNavigate();
  const { totalItems } = useCart();

  // Input "controlado": o valor digitado fica no estado do React.
  const [search, setSearch] = useState('');

  /**
   * Usar um <form> com onSubmit faz a busca funcionar tanto ao clicar
   * na lupa (botão type="submit") quanto ao apertar Enter, sem código extra.
   */
  function handleSubmit(event) {
    event.preventDefault(); // impede o recarregamento padrão do formulário
    const term = search.trim();
    navigate(term ? `/produtos?filter=${encodeURIComponent(term)}` : '/produtos');
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.top}`}>
        <Link to="/" className={styles.logoLink} aria-label="Página inicial">
          <Logo />
        </Link>

        <form role="search" className={styles.search} onSubmit={handleSubmit}>
          <label htmlFor="header-search" className="sr-only">
            Pesquisar produto
          </label>
          <input
            id="header-search"
            type="search"
            placeholder="Pesquisar produto..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton} aria-label="Buscar">
            <PiMagnifyingGlass size={24} />
          </button>
        </form>

        <div className={styles.actions}>
          <Link to="/cadastro" className={styles.signUp}>
            Cadastre-se
          </Link>
          <Link to="/login" className={styles.signIn}>
            Entrar
          </Link>

          {/* Pela documentação o carrinho não tem ação de clique: é só um indicador. */}
          <span
            className={styles.cart}
            role="img"
            aria-label={`Carrinho com ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
          >
            <img src={cartIcon} alt="" width={24} height={24} />
            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </span>
        </div>
      </div>

      <nav className={`container ${styles.nav}`} aria-label="Navegação principal">
        <ul className={styles.navList}>
          {mainNavLinks.map((link) => (
            <li key={link.href}>
              {/*
                NavLink sabe se a rota atual é a dele e nos entrega `isActive`.
                `end` na Home evita que "/" fique ativo em todas as páginas.
              */}
              <NavLink
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                }
              >
                {link.text}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
