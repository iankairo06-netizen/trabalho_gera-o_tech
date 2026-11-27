import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Em uma SPA o navegador não volta ao topo sozinho ao trocar de página.
 * Este componente "invisível" faz isso sempre que o caminho da URL muda.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null; // não desenha nada na tela
}

export default ScrollToTop;
