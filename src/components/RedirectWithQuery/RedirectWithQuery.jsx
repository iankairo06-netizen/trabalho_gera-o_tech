import { Navigate, useLocation } from 'react-router-dom';

/**
 * Redireciona para outra rota mantendo a query string (?filter=...).
 * Usado porque a documentação cita tanto /products quanto /produtos.
 *
 * @param {{ to: string }} props
 */
function RedirectWithQuery({ to }) {
  const { search } = useLocation();
  return <Navigate to={`${to}${search}`} replace />;
}

export default RedirectWithQuery;
