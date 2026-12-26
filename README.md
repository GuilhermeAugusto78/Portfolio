# Portfólio — Guilherme Augusto Xavier Mota

Site de portfólio escuro, moderno e responsivo desenvolvido em **HTML5, CSS3 e JavaScript puro (Vanilla)**, sem etapa de build. O crachá 3D interativo (`Lanyard`) é carregado sob demanda com **Three.js** via CDN apenas quando a seção de contato se aproxima da tela.
## Estrutura do projeto

```text
portfolio-guilherme/
├── index.html          # Estrutura semântica e conteúdo em PT
├── css/style.css       # Design system, layout responsivo, Scroll Stack e animações
├── js/
│   ├── i18n.js         # Traduções para inglês (EN)
│   ├── main.js         # i18n, menu mobile, reveal, contadores, Scroll Stack e lazy-load do 3D
│   └── lanyard.js      # Crachá 3D interativo em Three.js + texturas em canvas
├── assets/
│   └── favicon.svg     # Ícone GA.
├── serve.mjs           # Servidor local simples (Node.js)
└── README.md           # Este guia
```

## Créditos

- **Botão animado com seta**: [Uiverse.io by reshades](https://uiverse.io/reshades/dull-snake-38) — MIT License, Copyright (c) reshades (Lunar).
- **Lanyard 3D & Scroll Stack**: inspirados/adaptados de [React Bits](https://reactbits.dev) (MIT) para JavaScript puro.
- **Renderização 3D**: [Three.js](https://threejs.org/) (`0.170.0` via jsDelivr CDN, carregado sob demanda).
