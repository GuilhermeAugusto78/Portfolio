# Portfólio — Guilherme Augusto Xavier Mota

Site de portfólio escuro, moderno e responsivo desenvolvido em **HTML5, CSS3 e JavaScript puro (Vanilla)**, sem etapa de build. O crachá 3D interativo (`Lanyard`) é carregado sob demanda com **Three.js** via CDN apenas quando a seção de contato se aproxima da tela.

## Como abrir localmente

1. **Opção mais simples**: dê um duplo clique em `index.html` para abrir direto no navegador.
2. **Servidor local com Node.js** (recomendado para testar exatamente como em produção):
   ```bash
   node serve.mjs
   ```
   Depois acesse `http://localhost:5500`.

## Onde editar seu conteúdo

- **Textos em português (PT)**: edite diretamente no `index.html` (cada texto traduzível possui o atributo `data-i18n`).
- **Textos em inglês (EN)**: edite o dicionário `window.I18N_EN` em `js/i18n.js`, mantendo as mesmas chaves do HTML.
- **Links sociais (GitHub, LinkedIn, YouTube e e-mail)**: já configurados na seção `socials-grid` de `index.html`.
- **Páginas individuais e links dos projetos**: cada botão **"Ver projeto"** aponta para `projetos/<nome>/index.html`. Basta substituir o conteúdo dessas pastas pelo código real de cada programa quando estiver pronto.
- **Certificados**: substitua os links e textos em `index.html` e `js/i18n.js` pelos seus certificados oficiais.
- **Foto do crachá 3D**:
  1. Para trocar a foto atual, substitua o arquivo `assets/avatar.jpg` (recomendado formato quadrado `512×512`).
  2. Ou aponte para outro arquivo em `js/main.js` na constante `LANYARD_PHOTO_URL`:
     ```js
     const LANYARD_PHOTO_URL = 'assets/avatar.jpg';
     ```
- **Thumbnails dos projetos**: todas as 7 capas estão em `assets/projects/`.
- **Cores e tipografia**: ajuste as variáveis CSS em `:root` no topo de `css/style.css`.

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

## Como publicar grátis

### GitHub Pages
1. Suba os arquivos para um repositório no GitHub (ex.: `portfolio`).
2. Vá em **Settings → Pages → Build and deployment**.
3. Selecione a branch `main` e a pasta `/ (root)`, depois salve.

### Netlify
1. Acesse o painel do Netlify e escolha **Add new site → Deploy manually**.
2. Arraste a pasta `portfolio-guilherme` para a área de upload (não precisa de build command).

## Créditos

- **Botão animado com seta**: [Uiverse.io by reshades](https://uiverse.io/reshades/dull-snake-38) — MIT License, Copyright (c) reshades (Lunar).
- **Lanyard 3D & Scroll Stack**: inspirados/adaptados de [React Bits](https://reactbits.dev) (MIT) para JavaScript puro.
- **Renderização 3D**: [Three.js](https://threejs.org/) (`0.170.0` via jsDelivr CDN, carregado sob demanda).
