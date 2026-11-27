import { Link } from 'react-router-dom';

/**
 * Link "inteligente":
 * - rotas internas ("/produtos") usam o <Link> do React Router, que troca de
 *   página SEM recarregar o site (navegação de SPA);
 * - endereços externos ("https://...", "tel:", "mailto:") usam <a> comum.
 */
function AppLink({ href, children, ...rest }) {
  const isInternal = href.startsWith('/');

  if (isInternal) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    );
  }

  const isWebLink = href.startsWith('http');

  return (
    <a
      href={href}
      // target="_blank" abre em nova aba; rel="noopener noreferrer" é uma
      // proteção de segurança obrigatória quando usamos _blank.
      {...(isWebLink && { target: '_blank', rel: 'noopener noreferrer' })}
      {...rest}
    >
      {children}
    </a>
  );
}

export default AppLink;
