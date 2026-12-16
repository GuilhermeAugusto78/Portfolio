# SonoAlinhado — Página de Vendas Mobile-First

Página de vendas (carta de vendas visual) para um travesseiro ortopédico, desenvolvida como **projeto de portfólio de e-commerce**. É um conceito/protótipo: a loja, os preços e as avaliações são fictícios, criados para demonstrar estrutura de página de produto, UX mobile e técnicas de conversão.

## Sobre o projeto

Quem compra um travesseiro ortopédico online não consegue testar o produto antes. A página foi estruturada para responder, no celular e em poucos segundos de rolagem, às perguntas que decidem a compra: *isso resolve a minha dor no pescoço? Como funciona? Posso confiar? Quanto custa e como pago?* — quebrando as objeções na ordem em que elas aparecem.

## Funcionalidades

- **Primeira dobra completa:** barra de frete grátis e 5% de desconto no Pix em carrossel animado, galeria do produto, nota 4,9/5 com 2.847 avaliações, preço com desconto (de R$ 297,00 por R$ 189,90 no Pix) e CTA direto
- **Galeria de produto** com miniaturas clicáveis e troca de imagem
- **Seção de dores:** "Você acorda com…" — dor no pescoço, formigamento, sono leve, travesseiro esquentando
- **Como funciona:** 4 passos — descompacte e deixe expandir, ajuste a altura com as camadas, durma de lado ou de costas, teste por 30 noites
- **Tabela comparativa** SonoAlinhado × travesseiro comum (material, altura ajustável, capa removível, garantia, suporte)
- **Prova social:** avaliações com nome, cidade, estrelas e selo de compra verificada
- **Garantia de 30 noites** com devolução e reembolso
- **FAQ em acordeão:** altura, uso de costas/barriga, troca da capa, prazo de entrega, garantia
- **Barra fixa de compra no mobile** com preço e botão "Comprar agora", respeitando a área segura do aparelho
- **CTA de WhatsApp flutuante** para atendimento pré-venda
- **Contagem regressiva** de 15 minutos para a oferta
- **Animações de entrada** ao rolar a página (IntersectionObserver), com fallback de acessibilidade para quem prefere menos movimento

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, Flexbox, Grid, media queries — layout mobile-first)
- JavaScript puro (sem frameworks): carrossel, galeria, acordeão, contagem regressiva, animações de scroll

## Como rodar

Basta abrir o arquivo `index.html` no navegador — não há dependências nem build.

## Outros projetos

- [Checkout-Torra-Clara](https://github.com/GuilhermeAugusto78/Checkout-Torra-Clara) — página de checkout em HTML para e-commerce.
- [Email-Recuperacao-Carrinho-Abandonado](https://github.com/GuilhermeAugusto78/Email-Recuperacao-Carrinho-Abandonado) — e-mail de campanha focado em recuperação de carrinhos abandonados.
- [Pagina-Rastreador-de-Frete](https://github.com/GuilhermeAugusto78/Pagina-Rastreador-de-Frete) — página de rastreio de pedidos com detecção de transportadora, linha do tempo de status e backend Node.js com integração a APIs de rastreamento.

## Autor

Guilherme Augusto
