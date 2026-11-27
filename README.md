# Digital Store

Loja virtual feita em **React** para o projeto final de Front-end da Digital College. O projeto segue a
[documentação oficial](https://github.com/digitalcollegebr/projeto-digital-store) e o design do Figma *Drip Store*.

![Página inicial](./docs/screenshots/home.jpg)

> 🔗 **Acesse o projeto online:** https://trabalho-gera-o-tech.vercel.app/

---

## Sumário

- [Tecnologias](#tecnologias)
- [Como rodar o projeto](#como-rodar-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Rotas](#rotas)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Componentes](#componentes)
- [Requisitos mínimos atendidos](#requisitos-mínimos-atendidos)
- [Decisões técnicas e boas práticas](#decisões-técnicas-e-boas-práticas)
- [Divergências encontradas na documentação](#divergências-encontradas-na-documentação)
- [Deploy](#deploy)
- [Telas](#telas)

---

## Tecnologias

| Tecnologia | Para que serve |
| --- | --- |
| [React 19](https://react.dev/) | Biblioteca de interface (componentes funcionais + Hooks) |
| [Vite](https://vite.dev/) | Servidor de desenvolvimento e build |
| [React Router DOM](https://reactrouter.com/) | Rotas (`Routes`, `Route`, `NavLink`, `useParams`, `useSearchParams`) |
| CSS Modules | Estilos por componente, sem conflito de nomes de classes |
| [React Icons](https://react-icons.github.io/react-icons/) | Ícones (lupa, seta, categorias) |
| ESLint | Padronização e detecção de erros no código |

## Como rodar o projeto

**Pré-requisito:** [Node.js](https://nodejs.org/) **20.19 ou superior** (confira com `node -v`).

```bash
# 1. Clone o repositório
git clone https://github.com/iankairo06-netizen/trabalho_gera-o_tech.git
cd trabalho_gera-o_tech

# 2. Instale as dependências
npm install

# 3. Rode em modo de desenvolvimento
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

| Script | O que faz |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Abre localmente a versão de produção gerada |
| `npm run lint` | Verifica o código com o ESLint |

## Funcionalidades

**Obrigatórias (documentação)**
- Layout com `Header` e `Footer` em todas as páginas.
- Busca no cabeçalho (clique na lupa **ou** Enter) redirecionando com query string: `/produtos?filter=tenis`.
- Navegação principal com destaque e linha abaixo do link ativo (`NavLink`).
- Galeria com deslize, setas desabilitadas na primeira/última imagem e miniaturas com borda `primary`.
- Home com slide, coleções em destaque e 8 produtos em alta.
- Listagem com "Ordenar por", "Filtrar por" (`FilterGroup` com checkbox e radio) e título com o total encontrado.
- Página de produto com galeria, `BuyBox`, `ProductOptions` (tamanhos e cores) e produtos recomendados.

**Extras**
- ✅ **Filtros e ordenação funcionando de verdade** (marca, categoria, gênero, estado, menor/maior preço), guardados na URL.
- ✅ **Busca sem acento e sem diferenciar maiúsculas** (`tenis` encontra "Tênis").
- ✅ **Carrinho** com Context API: o botão Comprar valida o tamanho, adiciona o item e o contador do cabeçalho atualiza. Fica salvo no `localStorage`.
- ✅ **Camada de serviço assíncrona** simulando uma API (pronta para trocar por `fetch`).
- ✅ Estados de **carregando**, **erro**, **lista vazia**, **produto não encontrado** e **página 404**.
- ✅ Selo de desconto calculado automaticamente (ex.: "50% OFF").
- ✅ Breadcrumb, atalhos de categorias e bloco de oferta especial (fidelidade ao Figma).
- ✅ **Responsivo** (desktop, tablet e celular) e **acessível** (labels, `aria-*`, foco visível, navegação por teclado).

## Rotas

| Rota | Página | Observação |
| --- | --- | --- |
| `/` | `HomePage` | |
| `/produtos` | `ProductListingPage` | Aceita `?filter=`, `?marca=`, `?categoria=`, `?genero=`, `?estado=`, `?ordem=` |
| `/products` | — | Redireciona para `/produtos` mantendo a query string |
| `/product/:id` | `ProductViewPage` | Ex.: `/product/3` |
| `/categorias`, `/meus-pedidos`, `/login`, `/cadastro` | `PlaceholderPage` | Páginas "em construção" para não haver links quebrados |
| `*` | `NotFoundPage` | Qualquer rota inexistente |

## Estrutura de pastas

```
├── public/                     # Imagens servidas direto pela URL (/home-slide-1.jpeg ...)
├── docs/screenshots/           # Prints usados neste README
├── src/
│   ├── assets/                 # Logo, carrinho, estrela e ícones SVG (importados no código)
│   │   └── icons/
│   ├── components/             # Componentes reutilizáveis (cada um com seu .module.css)
│   │   ├── AppLink/            # Link interno (React Router) ou externo (<a>)
│   │   ├── Breadcrumb/
│   │   ├── BuyBox/
│   │   ├── CategoryList/
│   │   ├── FilterGroup/
│   │   ├── FilterPanel/
│   │   ├── Footer/
│   │   ├── FooterInformation/  # "Componente de informações" do rodapé
│   │   ├── Gallery/
│   │   ├── Header/
│   │   ├── Loading/
│   │   ├── Logo/
│   │   ├── ProductCard/
│   │   ├── ProductListing/
│   │   ├── ProductOptions/
│   │   ├── RedirectWithQuery/
│   │   ├── ScrollToTop/
│   │   ├── Section/
│   │   ├── SortSelect/
│   │   └── SpecialOffer/
│   ├── contexts/               # Context API do carrinho
│   ├── data/                   # Produtos e conteúdo fixo (menus, rodapé, banners)
│   ├── hooks/                  # Hooks customizados (useProducts, useProduct, useCart)
│   ├── pages/                  # Uma pasta por página + Layout
│   │   ├── HomePage/
│   │   ├── Layout/
│   │   ├── NotFoundPage/
│   │   ├── PlaceholderPage/
│   │   ├── ProductListingPage/
│   │   └── ProductViewPage/
│   ├── services/               # Acesso aos dados (simula uma API)
│   ├── styles/global.css       # Design tokens (cores) + reset
│   ├── utils/                  # Funções puras (formatar preço, filtrar produtos)
│   ├── App.jsx                 # Rotas
│   └── main.jsx                # Ponto de entrada (equivale ao index.js da documentação)
├── index.html
├── vite.config.js
├── eslint.config.js
└── vercel.json                 # Faz as rotas funcionarem ao recarregar a página na Vercel
```

## Componentes

| Componente | Props principais | Descrição |
| --- | --- | --- |
| `Layout` | `children`, `background` | Header + conteúdo + Footer |
| `Logo` | `variant` (`default` \| `white`) | Logomarca 253×44 |
| `Header` | — | Logo, busca, Cadastre-se, Entrar, carrinho e navegação |
| `Footer` | — | Logo branca, descrição, redes sociais, colunas de informações e copyright |
| `FooterInformation` | `title`, `informations` (`[{ text, link }]`) | Lista dinâmica de links do rodapé |
| `Section` | `title`, `titleAlign` (`left` \| `center`), `link` (`{ text, href }`), `children` | Padrão de seção |
| `ProductCard` | `image`, `name`, `price`, `priceDiscount`, `id`, `type` | Cartão de produto (preço riscado se houver desconto) |
| `ProductListing` | `products`, `columns` | Grade de `ProductCard` |
| `Gallery` | `images`, `width`, `height`, `radius`, `showThumbs`, `className` | Carrossel com setas e miniaturas |
| `FilterGroup` | `title`, `inputType` (`checkbox` \| `radio`), `options` (`[{ text, value? }]`) | Grupo de filtros |
| `ProductOptions` | `options`, `shape` (`square` \| `circle`), `radius`, `type` (`text` \| `color`) | Tamanhos ou cores |
| `BuyBox` | `name`, `reference`, `stars`, `rating`, `price`, `priceDiscount`, `description`, `children` | Informações + botão Comprar |

## Requisitos mínimos atendidos

<details>
<summary>Ver checklist completo</summary>

**Layout**
- [x] `Layout` em `src/pages` recebendo `children` entre `Header` e `Footer`
- [x] `Logo` 253×44 vindo de `src/assets`
- [x] Busca com lupa à direita, por clique ou Enter, com query string `?filter=`
- [x] "Cadastre-se" 16px `dark-gray-2` sublinhado
- [x] "Entrar" 114×40, `primary`, borda 4px, negrito, branco, 14px
- [x] Ícone de carrinho sem ação de clique (com indicador de quantidade)
- [x] Navegação com 4 links e destaque + linha no ativo (`NavLink`)
- [x] Rodapé `dark-gray`, textos brancos, logo branca, Lorem ipsum, redes sociais clicáveis
- [x] Componente de informações com `title` e `informations` renderizados dinamicamente
- [x] `<hr />` + "© {ano atual} Digital Store"

**Componentes compartilhados**
- [x] `Section` com `title` (24px `dark-gray-2`), `titleAlign` (padrão `left`), `link` (18px `primary`) e `children`
- [x] `ProductCard` 292×321, preço 24px `dark-gray`, preço original `light-gray` riscado quando há desconto
- [x] `ProductListing` com `products` em loop
- [x] `Gallery` com `className`, `width`, `height`, `radius`, `showThumbs` (117×95) e `images`
- [x] Primeira imagem visível, demais escondidas, deslize para a esquerda/direita
- [x] Seta esquerda desabilitada na primeira imagem e direita na última
- [x] Clique na miniatura troca a imagem; miniatura selecionada com borda 2px `primary`

**Páginas**
- [x] Home: `Gallery` 1440×681, "Coleções em destaque" (centro, 3 imagens com borda 4px), "Produtos em alta" (esquerda, 8 produtos)
- [x] Listagem: select 308×60 "Ordenar por" (Menor/Maior preço), caixa branca 308px "Filtrar por" com linha 1px `light-gray-2`
- [x] `FilterGroup` com inputs 22×22 na cor `primary`, `value` opcional
- [x] Título com total de produtos atualizado pelos filtros
- [x] Produto: `Gallery` com `showThumbs`, 700×570, `radius="4px"`, ao lado do `BuyBox`
- [x] `ProductOptions` square (46px de altura, borda 1px `light-gray-2`) e circle (31×31); `text` 24px; `color` como preenchimento; selecionado com borda 2px `primary`
- [x] `BuyBox` com `name` 32px, `reference` 12px, `stars` em caixa `warning` com estrela branca, `rating` 14px, preços, `description` 14px, `children` e botão Comprar `warning`
- [x] "Produtos recomendados" com link "Ver todos" para `/products`

</details>

## Decisões técnicas e boas práticas

- **Componentização:** cada componente tem uma responsabilidade e seu próprio CSS Module. As páginas apenas montam os componentes.
- **Design tokens:** as cores da documentação estão em variáveis CSS (`src/styles/global.css`), ex.: `var(--primary)`.
- **Separação de responsabilidades:** dados em `data/`, acesso aos dados em `services/`, lógica reutilizável em `hooks/`, funções puras em `utils/`.
- **Estado na URL:** filtros e ordenação ficam na query string. O link pode ser compartilhado e a busca do cabeçalho já chega com o filtro aplicado.
- **Valores derivados:** a lista filtrada é calculada a partir dos dados + filtros, em vez de duplicar estado.
- **Componentes controlados:** `FilterGroup` e `SortSelect` recebem o valor e avisam mudanças via `onChange`.
- **`key` para reiniciar estado:** na página de produto, `key={product.id}` faz a galeria e as opções voltarem ao início ao trocar de produto.
- **Limpeza de efeitos:** os hooks ignoram respostas que chegam depois de o componente sair da tela.
- **Acessibilidade:** HTML semântico (`header`, `nav`, `main`, `footer`, `fieldset`, `del`), `label` em todos os campos, `aria-label` nos botões de ícone, `aria-live` nas mensagens e foco visível.
- **Responsividade:** grid e flexbox com breakpoints em 1100px, 900px e 600px.

## Divergências encontradas na documentação

| Na documentação | Como foi resolvido |
| --- | --- |
| Rota `/produtos`, mas a busca e o "Ver todos" usam `/products` | `/produtos` é a rota principal e `/products` redireciona mantendo a query string |
| Imagens `public/product-image-*.png` | No repositório base elas se chamam `produc-image-*.jpeg`; foram renomeadas para `product-image-*.jpeg` |
| Pasta `compoments` | Usado o nome correto `components` |
| `App.js` / `index.js` | Com Vite os arquivos são `App.jsx` / `main.jsx` |
| Ícones em `assets/icons/` e logo em `src/assets` | Ícones em `src/assets/icons/` e logo/carrinho/estrela em `src/assets/` |
| "© 2024 Digital Store" | O ano é calculado automaticamente |
| Estrela do `BuyBox` com preenchimento branco | O SVG original tinha só contorno escuro; foi ajustado para branco |

## Deploy

**Vercel (recomendado)**
1. Acesse [vercel.com](https://vercel.com/) e entre com a conta do GitHub.
2. Clique em **Add New → Project** e importe o repositório `trabalho_gera-o_tech`.
3. A Vercel detecta o Vite sozinha (build: `npm run build`, saída: `dist`). Clique em **Deploy**.
4. O arquivo `vercel.json` já garante que rotas como `/produtos` funcionem ao recarregar a página.

**Netlify:** build `npm run build`, pasta `dist`. O arquivo `public/_redirects` já faz o mesmo papel do `vercel.json`.

## Telas

| Listagem com filtros | Produto | Celular |
| --- | --- | --- |
| ![Listagem](./docs/screenshots/listagem.jpg) | ![Produto](./docs/screenshots/produto.jpg) | ![Celular](./docs/screenshots/mobile.jpg) |

---

Feito por **Ian Kairo Lima Gonçalves** · [GitHub](https://github.com/iankairo06-netizen)
