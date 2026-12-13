# SonoAlinhado — Página de vendas mobile-first

Página de vendas (carta de vendas visual) para um travesseiro ortopédico, construída como **projeto de portfólio** de e-commerce. É um conceito/protótipo: a loja, os preços e as avaliações são fictícios, criados para demonstrar estrutura, UX e técnicas de conversão de uma página de produto.


## Problema que resolve

Quem compra travesseiro ortopédico online não consegue testar o produto. A página precisa responder, no celular e em poucos segundos de rolagem: isso resolve a minha dor no pescoço? Como funciona? Posso confiar? Quanto custa e como pago? A estrutura foi pensada para quebrar essas objeções na ordem em que elas aparecem.

## Estrutura da página

- **Primeira dobra:** barra de frete grátis e 5% de desconto no Pix, galeria de imagens com vídeo dentro da própria galeria, título focado no benefício (alívio cervical), prova social e kits com preços (1 unidade e Kit Casal).
- **Dor e solução:** bloco que nomeia o problema (dor cervical, noites mal dormidas) e mostra a solução com demonstrações animadas espalhadas ao longo da página.
- **Comparativo:** tabela "SonoAlinhado vs. Comum", para o visitante se convencer sem sair da página.
- **Garantia:** teste por 30 noites, reduzindo o risco percebido da compra.
- **Avaliações com foto:** prova social visual, não só texto.
- **FAQ e rodapé completo:** dúvidas frequentes, políticas e informações da loja.

## Decisões de UX e conversão

- **Mobile-first:** a maior parte do tráfego de e-commerce no Brasil vem do celular, então a página foi desenhada primeiro para tela pequena — imagem principal em retrato grande, sem retângulo achatado, e leitura em uma coluna.
- **Barra do topo em carrossel animado:** as frases de frete grátis e desconto no Pix se repetem em loop, mantendo o incentivo visível sem ocupar espaço fixo.
- **Vídeo dentro da galeria:** demonstração do produto no mesmo lugar das fotos, onde o olhar já está, em vez de um bloco separado que muita gente pula.
- **Demonstrações animadas ao longo da página:** em vez de um único vídeo, pequenas animações mostram o funcionamento em vários pontos da rolagem, reforçando o benefício sem exigir clique.
- **Pix em destaque:** desconto de 5% no Pix comunicado já na primeira dobra, alinhado ao hábito de pagamento brasileiro.
- **Kits na primeira dobra:** preço e opção de Kit Casal visíveis de imediato, para aumentar o ticket sem esconder o custo.

## Tecnologias

- HTML5 semântico
- CSS (layout responsivo mobile-first, animações)
- JavaScript (galeria, carrossel da barra do topo, interações da página)

O arquivo `index.html` é a página completa em um único arquivo, com os assets embutidos, pronta para abrir no navegador.
