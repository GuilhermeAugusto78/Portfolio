# SonoAlinhado — Página de Vendas Mobile-First

Página de vendas (carta de vendas visual) para um travesseiro ortopédico, desenvolvida como **projeto de portfólio de e-commerce**. É um conceito/protótipo: a loja, os preços e as avaliações são fictícios, criados para demonstrar estrutura de página de produto, UX mobile e técnicas de conversão.

## Sobre o projeto

Quem compra um travesseiro ortopédico online não consegue testar o produto antes. A página foi estruturada para responder, no celular e em poucos segundos de rolagem, às perguntas que decidem a compra: *isso resolve a minha dor no pescoço? Como funciona? Posso confiar? Quanto custa e como pago?* — quebrando as objeções na ordem em que elas aparecem.

## Funcionalidades

- **Primeira dobra completa:** barra de frete grátis e 5% de desconto no Pix em carrossel animado, galeria de imagens com vídeo dentro da própria galeria, título focado no benefício (alívio cervical), prova social e seleção de kits (1 unidade e Kit Casal) com preço atualizado em tempo real.
- **Bloco de dor e solução:** nomeia o problema (dor cervical, noites mal dormidas) e apresenta a solução com demonstrações animadas ao longo da página.
- **Tabela comparativa** "SonoAlinhado vs. travesseiro comum", para o visitante se convencer sem sair da página.
- **Garantia de teste por 30 noites**, reduzindo o risco percebido da compra.
- **Avaliações com foto** e carregamento de mais avaliações sob demanda.
- **Barra fixa de compra (sticky)** que acompanha a rolagem com kit e preço selecionados.
- **Checkout simulado em modal** (`<dialog>`): resumo do pedido, forma de pagamento (Pix com desconto ou cartão), máscara e validação de CEP com estimativa de entrega, tela de confirmação e botão para copiar o resumo do pedido.
- **FAQ** em acordeão e rodapé completo com políticas da loja.
- **Vídeos inteligentes:** tocam apenas quando estão visíveis na tela (`IntersectionObserver`), economizando dados e bateria no celular.
- **Tema claro/escuro** automático conforme a preferência do sistema (`prefers-color-scheme`).

## Estrutura do projeto

```
.
├── index.html      # marcação da página
├── css/
│   └── style.css   # estilos (layout mobile-first, animações, tema escuro)
├── js/
│   └── script.js   # interações (kits, galeria, vídeos, checkout, CEP)
└── README.md
```

## Tecnologias

- **HTML5** semântico
- **CSS3** — layout responsivo mobile-first, variáveis CSS, animações e tema escuro
- **JavaScript** puro (vanilla) — sem frameworks nem dependências

## Decisões de UX e conversão

- **Mobile-first:** a maior parte do tráfego de e-commerce no Brasil vem do celular, então a página foi desenhada primeiro para tela pequena — imagem principal em retrato grande e leitura em uma coluna.
- **Barra do topo em carrossel animado:** as frases de frete grátis e desconto no Pix se repetem em loop, mantendo o incentivo visível sem ocupar espaço fixo.
- **Vídeo dentro da galeria:** a demonstração do produto fica no mesmo lugar das fotos, onde o olhar já está, em vez de um bloco separado que muita gente pula.
- **Demonstrações animadas ao longo da página:** pequenas animações mostram o funcionamento do produto em vários pontos da rolagem, reforçando o benefício sem exigir clique.
- **Pix em destaque:** desconto de 5% no Pix comunicado já na primeira dobra, alinhado ao hábito de pagamento brasileiro.
- **Kits na primeira dobra:** preço e opção de Kit Casal visíveis de imediato, para aumentar o ticket médio sem esconder o custo.

## Como rodar localmente

Não precisa instalar nada. Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/GuilhermeAugusto78/Portfolio.git
cd Portfolio
```

Ou, para servir com um servidor estático local:

```bash
python3 -m http.server 8000
# depois acesse http://localhost:8000
```

## Outros projetos

- [Checkout-Torra-Clara](https://github.com/GuilhermeAugusto78/Checkout-Torra-Clara) — página de checkout em HTML criada para e-commerce.
- [Rubik-s-Cube-email-campanha](https://github.com/GuilhermeAugusto78/Rubik-s-Cube-email-campanha) — e-mail de campanha focado em recuperação de carrinhos abandonados.
- [Sistema-simples](https://github.com/GuilhermeAugusto78/Sistema-simples) — sistema de pedidos para loja, com formulário e quadro de status.
- [lista-de-filme](https://github.com/GuilhermeAugusto78/lista-de-filme) — lista de filmes em HTML, CSS e JavaScript, projeto de estudo de front-end.

## Autor

**Guilherme Augusto** — desenvolvedor de e-commerce em formação, com experiência prática operando loja própria na Shopify e como seller em marketplace.

- GitHub: [@GuilhermeAugusto78](https://github.com/GuilhermeAugusto78)
