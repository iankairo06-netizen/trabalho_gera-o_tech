/**
 * Conteúdo fixo do site (menus, rodapé, banners...).
 * Separar dados de componentes deixa o JSX mais limpo e facilita mudanças.
 */

/** Links da navegação principal do cabeçalho. */
export const mainNavLinks = [
  { text: 'Home', href: '/' },
  { text: 'Produtos', href: '/produtos' },
  { text: 'Categorias', href: '/categorias' },
  { text: 'Meus Pedidos', href: '/meus-pedidos' },
];

/** Imagens do slide da página inicial (1440x681). */
export const homeSlides = Array.from({ length: 8 }, (_, index) => ({
  src: `/home-slide-${index + 1}.jpeg`,
  alt: `Banner promocional ${index + 1}`,
}));

/** Coleções em destaque da página inicial. */
export const featuredCollections = [
  {
    image: '/collection-1.png',
    alt: 'Novo drop Supreme',
    discount: '30% OFF',
    href: '/produtos?filter=supreme',
  },
  {
    image: '/collection-2.png',
    alt: 'Coleção Adidas',
    discount: '30% OFF',
    href: '/produtos?marca=Adidas',
  },
  {
    image: '/collection-3.png',
    alt: 'Novo Beats Bass',
    discount: '30% OFF',
    href: '/produtos?filter=beats',
  },
];

/** Atalhos de categorias (os ícones são escolhidos no componente CategoryList). */
export const homeCategories = [
  { id: 'camisetas', text: 'Camisetas', href: '/produtos?filter=camiseta' },
  { id: 'calcas', text: 'Calças', href: '/produtos?filter=calca' },
  { id: 'bones', text: 'Bonés', href: '/produtos?filter=bone' },
  { id: 'headphones', text: 'Headphones', href: '/produtos?filter=headphone' },
  { id: 'tenis', text: 'Tênis', href: '/produtos?filter=tenis' },
];

/** Colunas de informações do rodapé (prop `informations` do FooterInformation). */
export const footerColumns = [
  {
    title: 'Informação',
    informations: [
      { text: 'Sobre Drip Store', link: '/about' },
      { text: 'Segurança', link: '/seguranca' },
      { text: 'Wishlist', link: '/wishlist' },
      { text: 'Blog', link: '/blog' },
      { text: 'Trabalhe conosco', link: '/trabalhe-conosco' },
      { text: 'Meus Pedidos', link: '/meus-pedidos' },
    ],
  },
  {
    title: 'Categorias',
    informations: [
      { text: 'Camisetas', link: '/produtos?filter=camiseta' },
      { text: 'Calças', link: '/produtos?filter=calca' },
      { text: 'Bonés', link: '/produtos?filter=bone' },
      { text: 'Headphones', link: '/produtos?filter=headphone' },
      { text: 'Tênis', link: '/produtos?filter=tenis' },
    ],
  },
  {
    title: 'Contato',
    informations: [
      { text: 'Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161' },
      { text: '(85) 3051-3411', link: 'tel:+558530513411' },
    ],
  },
];

/** Redes sociais do rodapé (os ícones SVG são importados no Footer). */
export const socialLinks = [
  { id: 'facebook', text: 'Facebook', href: 'https://www.facebook.com/' },
  { id: 'instagram', text: 'Instagram', href: 'https://www.instagram.com/' },
  { id: 'twitter', text: 'Twitter', href: 'https://twitter.com/' },
];
