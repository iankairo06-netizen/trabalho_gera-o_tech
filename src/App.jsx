import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import ProductListingPage from './pages/ProductListingPage/ProductListingPage';
import ProductViewPage from './pages/ProductViewPage/ProductViewPage';
import PlaceholderPage from './pages/PlaceholderPage/PlaceholderPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import RedirectWithQuery from './components/RedirectWithQuery/RedirectWithQuery';

/**
 * Rotas da aplicação. Cada <Route> liga um caminho (path) a uma página (element).
 */
function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/produtos" element={<ProductListingPage />} />
        {/* A documentação também usa /products: redirecionamos mantendo o ?filter= */}
        <Route path="/products" element={<RedirectWithQuery to="/produtos" />} />
        <Route path="/product/:id" element={<ProductViewPage />} />

        <Route path="/categorias" element={<PlaceholderPage title="Categorias" />} />
        <Route path="/meus-pedidos" element={<PlaceholderPage title="Meus Pedidos" />} />
        <Route path="/login" element={<PlaceholderPage title="Entrar" />} />
        <Route path="/cadastro" element={<PlaceholderPage title="Cadastre-se" />} />

        {/* "*" pega qualquer rota que não bateu com as de cima */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
