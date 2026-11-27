import PlaceholderPage from '../PlaceholderPage/PlaceholderPage';

/** Página para qualquer rota que não existe (rota "*"). */
function NotFoundPage() {
  return (
    <PlaceholderPage
      title="Página não encontrada"
      description="O endereço que você acessou não existe. Que tal dar uma olhada nos nossos produtos?"
    />
  );
}

export default NotFoundPage;
