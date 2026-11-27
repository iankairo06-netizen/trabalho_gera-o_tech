/**
 * "Banco de dados" local dos produtos.
 *
 * Em um projeto real esses dados viriam de uma API. Aqui eles ficam em um
 * arquivo separado e são acessados SOMENTE pelo `productService`, assim, para
 * trocar por uma API de verdade, basta alterar o service (as telas não mudam).
 *
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} name
 * @property {string} type         Tipo do produto (Tênis, Camiseta...)
 * @property {string} brand        Marca
 * @property {string} category     Categoria (Casual, Corrida...)
 * @property {string} gender       Gênero
 * @property {string} condition    Estado (Novo / Usado)
 * @property {string} image        Imagem do card (292x321)
 * @property {number} price        Preço original
 * @property {number} [priceDiscount] Preço com desconto (opcional)
 * @property {number} stars        Nota média
 * @property {number} rating       Quantidade de avaliações
 * @property {string} reference    Código de referência
 * @property {string[]} sizes      Tamanhos disponíveis
 * @property {string[]} colors     Cores disponíveis (hexadecimal)
 * @property {string} description
 */

/** Imagens grandes da galeria da página de produto (700x570). */
const GALLERY_IMAGES = [
  '/product-image-1.jpeg',
  '/product-image-2.jpeg',
  '/product-image-3.jpeg',
  '/product-image-4.jpeg',
  '/product-image-5.jpeg',
];

const DEFAULT_SIZES = ['39', '40', '41', '42', '43'];
const DEFAULT_COLORS = ['#6FEEFF', '#FF6969', '#5E5E5E', '#6D70B7'];

/** @type {Product[]} */
const rawProducts = [
  {
    id: 1,
    name: 'Tênis Air Jordan 1 Mid SE - Masculino',
    brand: 'Nike',
    category: 'Casual',
    gender: 'Masculino',
    condition: 'Novo',
    image: '/product-thumb-1.jpeg',
    price: 999.9,
    priceDiscount: 799.9,
    stars: 4.8,
    rating: 132,
    reference: '38416711',
    description:
      'Inspirado no modelo original de 1985, o Air Jordan 1 Mid SE traz couro premium, amortecimento Air no calcanhar e o visual clássico em preto, branco e vermelho.',
  },
  {
    id: 2,
    name: 'Tênis Air Jordan 1 Retro High OG - Unissex',
    brand: 'Nike',
    category: 'Casual',
    gender: 'Unissex',
    condition: 'Usado',
    image: '/product-thumb-2.jpeg',
    price: 1299.9,
    stars: 4.9,
    rating: 87,
    reference: '55508861',
    description:
      'Cano alto, cabedal em couro e solado de borracha com tração em espinha de peixe. Um ícone do streetwear em ótimo estado de conservação.',
  },
  {
    id: 3,
    name: 'K-Swiss V8 - Masculino',
    brand: 'K-Swiss',
    category: 'Casual',
    gender: 'Masculino',
    condition: 'Novo',
    image: '/product-thumb-3.jpeg',
    price: 200,
    priceDiscount: 100,
    stars: 4.5,
    rating: 64,
    reference: '07250432',
    description:
      'Tênis casual em lona encerada marrom, palmilha macia e solado vulcanizado. Combina com qualquer look do dia a dia.',
  },
  {
    id: 4,
    name: 'Tênis Puma RS-X Retro - Unissex',
    brand: 'Puma',
    category: 'Corrida',
    gender: 'Unissex',
    condition: 'Novo',
    image: '/product-thumb-4.jpeg',
    price: 549.9,
    priceDiscount: 439.9,
    stars: 4.3,
    rating: 41,
    reference: '39121802',
    description:
      'Design retrô dos anos 80 com tecnologia de amortecimento moderna. Cabedal em mesh e camurça nas cores azul petróleo e caramelo.',
  },
  {
    id: 5,
    name: 'Tênis Nike SuperRep Go 3 - Masculino',
    brand: 'Nike',
    category: 'Esporte e lazer',
    gender: 'Masculino',
    condition: 'Novo',
    image: '/product-thumb-5.jpeg',
    price: 499.9,
    stars: 4.6,
    rating: 98,
    reference: '84110700',
    description:
      'Feito para treinos funcionais: espuma macia, base larga para estabilidade e cabedal respirável em verde neon.',
  },
  {
    id: 6,
    name: 'Tênis Air Jordan 1 Low Lucky Green - Feminino',
    brand: 'Nike',
    category: 'Casual',
    gender: 'Feminino',
    condition: 'Novo',
    image: '/product-image-1.jpeg',
    price: 899.9,
    priceDiscount: 719.9,
    stars: 4.7,
    rating: 90,
    reference: '98234561',
    description:
      'Cano baixo em couro nas cores verde, cinza e branco. Conforto do Air no calcanhar e um visual que chama atenção.',
  },
  {
    id: 7,
    name: 'Tênis K-Swiss Court Palisades - Feminino',
    brand: 'K-Swiss',
    category: 'Casual',
    gender: 'Feminino',
    condition: 'Novo',
    image: '/product-image-2.jpeg',
    price: 349.9,
    priceDiscount: 279.9,
    stars: 4.2,
    rating: 37,
    reference: '96931102',
    description:
      'Couro sintético branco com detalhes em camurça bege. Leve, minimalista e confortável para o dia todo.',
  },
  {
    id: 8,
    name: 'Tênis Nike SB Dunk High Pro - Masculino',
    brand: 'Nike',
    category: 'Esporte e lazer',
    gender: 'Masculino',
    condition: 'Usado',
    image: '/product-image-3.jpeg',
    price: 1099.9,
    stars: 4.8,
    rating: 156,
    reference: '30521620',
    description:
      'Clássico do skate com língua acolchoada, palmilha Zoom Air e combinação de cores pastel. Pouco uso, sem marcas.',
  },
  {
    id: 9,
    name: 'Tênis Converse Chuck 70 Hi - Unissex',
    brand: 'Converse',
    category: 'Casual',
    gender: 'Unissex',
    condition: 'Novo',
    image: '/product-image-4.jpeg',
    price: 429.9,
    priceDiscount: 359.9,
    stars: 4.6,
    rating: 211,
    reference: '16217002',
    description:
      'Lona mais resistente, palmilha com mais amortecimento e o cano alto inconfundível na cor bege.',
  },
  {
    id: 10,
    name: 'Tênis Nike Air Max 1 Ultra - Feminino',
    brand: 'Nike',
    category: 'Corrida',
    gender: 'Feminino',
    condition: 'Novo',
    image: '/product-image-5.jpeg',
    price: 799.9,
    priceDiscount: 599.9,
    stars: 4.4,
    rating: 73,
    reference: '70483810',
    description:
      'A unidade Air visível que mudou a história dos tênis, agora mais leve. Branco com laranja vibrante.',
  },
  {
    id: 11,
    name: 'Tênis Adidas Deerupt Runner - Masculino',
    brand: 'Adidas',
    category: 'Corrida',
    gender: 'Masculino',
    condition: 'Novo',
    image: '/home-slide-3.jpeg',
    price: 459.9,
    priceDiscount: 329.9,
    stars: 4.1,
    rating: 29,
    reference: 'B41768',
    description:
      'Cabedal em malha com grade elástica que abraça o pé. Leve e flexível para corridas curtas e uso urbano.',
  },
  {
    id: 12,
    name: 'Tênis Nike Air Force 1 Carhartt - Unissex',
    brand: 'Nike',
    category: 'Utilitário',
    gender: 'Unissex',
    condition: 'Usado',
    image: '/home-slide-6.jpeg',
    price: 949.9,
    stars: 4.7,
    rating: 58,
    reference: 'AH7335',
    description:
      'Edição em lona resistente cor caramelo com forro de flanela. Pensado para quem precisa de durabilidade.',
  },
];

/**
 * Completa os campos repetidos (tipo, tamanhos, cores e galeria) para não
 * precisar escrever a mesma coisa em todos os produtos acima (princípio DRY).
 */
export const products = rawProducts.map((product) => ({
  type: 'Tênis',
  sizes: DEFAULT_SIZES,
  colors: DEFAULT_COLORS,
  ...product,
  // A primeira imagem da galeria é a do próprio produto; depois as demais.
  images: [product.image, ...GALLERY_IMAGES.filter((src) => src !== product.image)]
    .slice(0, 5)
    .map((src) => ({ src })),
}));
