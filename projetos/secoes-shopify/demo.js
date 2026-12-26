(function () {
  'use strict';

  const PRODUCTS = [
    { id: 'balsamo', name: 'Bálsamo Labial Luna Rosa', price: 22.9, color: '#F6D8D5' },
    { id: 'base', name: 'Base Líquida Luna Glow 30ml', price: 69.9, color: '#EED6C4' },
    { id: 'batom-rouge', name: 'Batom Cremoso Luna Rouge', price: 54.9, color: '#F3C1C6' },
    { id: 'batom-vinho', name: 'Batom Matte Luna Vinho', price: 49.9, color: '#E4B7C1' },
    { id: 'batom-rosa', name: 'Batom Rosa Luna', price: 60.0, color: '#F9D6E2' },
    { id: 'blush', name: 'Blush Marrom Luna', price: 59.9, color: '#E7C8B5' }
  ];

  const HOTSPOTS = [
    { tag: 'Ponto 1 · Skincare', title: 'Sérum Facial Concentrado Lumé', desc: 'Hidratação profunda com ativos botânicos e acabamento leve.', price: 'R$ 79,90' },
    { tag: 'Ponto 2 · Pele', title: 'Base Líquida Luna Glow 30ml', desc: 'Cobertura natural construtível com viço saudável durante todo o dia.', price: 'R$ 69,90' },
    { tag: 'Ponto 3 · Tratamento', title: 'Óleo Reparador Lumé', desc: 'Nutrição intensa para pele radiante sem deixar sensação oleosa.', price: 'R$ 84,90' },
    { tag: 'Ponto 4 · Lábios', title: 'Batom Cremoso Luna Rouge', desc: 'Alta pigmentação com manteiga de karité e vitamina E.', price: 'R$ 54,90' }
  ];

  const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // Abas
  const tabs = Array.from(document.querySelectorAll('.sp-tab'));
  const panels = {
    kit: document.getElementById('panel-kit'),
    hotspots: document.getElementById('panel-hotspots'),
    gallery: document.getElementById('panel-gallery')
  };
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(panels).forEach(([key, panel]) => {
        panel.hidden = key !== target;
      });
    });
  });

  // Montador de Kits
  const state = { size: 4, discountRate: 0.1, freq: 'once', qty: {} };
  const productsEl = document.getElementById('kit-products');
  const sizeBtns = Array.from(document.querySelectorAll('.kit-size-btn'));
  const freqRadios = Array.from(document.querySelectorAll('input[name="freq"]'));
  const countLabel = document.getElementById('kit-count-label');
  const progressFill = document.getElementById('kit-progress-fill');
  const subtotalEl = document.getElementById('kit-subtotal');
  const discountEl = document.getElementById('kit-discount');
  const totalEl = document.getElementById('kit-total');
  const ctaEl = document.getElementById('kit-cta');
  const toastEl = document.getElementById('kit-toast');

  function renderProducts() {
    productsEl.innerHTML = PRODUCTS.map((p) => {
      const q = state.qty[p.id] || 0;
      const action = q === 0
        ? `<button type="button" class="kit-add-btn" data-add="${p.id}">+ Adicionar</button>`
        : `<div class="kit-qty"><button type="button" data-dec="${p.id}" aria-label="Remover ${p.name}">−</button><span>${q}</span><button type="button" data-inc="${p.id}" aria-label="Adicionar ${p.name}">+</button></div>`;
      return `
        <article class="kit-item ${q > 0 ? 'in-kit' : ''}">
          <div class="kit-swatch" style="background:${p.color};">LUMÉ</div>
          <h3>${p.name}</h3>
          <span class="kit-price">${brl(p.price)}</span>
          ${action}
        </article>`;
    }).join('');
  }

  function renderSummary() {
    let totalQty = 0;
    let subtotal = 0;
    PRODUCTS.forEach((p) => {
      const q = state.qty[p.id] || 0;
      totalQty += q;
      subtotal += q * p.price;
    });

    const reached = totalQty >= state.size;
    const kitDiscount = reached ? subtotal * state.discountRate : 0;
    const afterKit = subtotal - kitDiscount;
    const subDiscount = state.freq === 'sub' ? afterKit * 0.1 : 0;
    const totalDiscount = kitDiscount + subDiscount;
    const total = subtotal - totalDiscount;

    countLabel.textContent = `${totalQty} / ${state.size} itens`;
    progressFill.style.width = `${Math.min(100, (totalQty / state.size) * 100)}%`;
    subtotalEl.textContent = brl(subtotal);
    discountEl.textContent = `− ${brl(totalDiscount)}`;
    totalEl.textContent = brl(total);

    if (reached) {
      ctaEl.disabled = false;
      ctaEl.textContent = `Adicionar kit ao carrinho (${brl(total)})`;
    } else {
      ctaEl.disabled = true;
      const missing = state.size - totalQty;
      ctaEl.textContent = `Adicione mais ${missing} ${missing === 1 ? 'item' : 'itens'} para concluir`;
    }
  }

  productsEl.addEventListener('click', (e) => {
    const addId = e.target.closest('[data-add]')?.dataset.add;
    const incId = e.target.closest('[data-inc]')?.dataset.inc;
    const decId = e.target.closest('[data-dec]')?.dataset.dec;
    if (addId) state.qty[addId] = 1;
    else if (incId) state.qty[incId] = (state.qty[incId] || 0) + 1;
    else if (decId) state.qty[decId] = Math.max(0, (state.qty[decId] || 0) - 1);
    else return;
    toastEl.textContent = '';
    renderProducts();
    renderSummary();
  });

  sizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.size = Number(btn.dataset.size);
      state.discountRate = Number(btn.dataset.discount);
      sizeBtns.forEach((b) => b.classList.toggle('is-selected', b === btn));
      toastEl.textContent = '';
      renderSummary();
    });
  });

  freqRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      state.freq = radio.value;
      freqRadios.forEach((r) => r.closest('label').classList.toggle('is-selected', r.checked));
      renderSummary();
    });
  });

  ctaEl.addEventListener('click', () => {
    toastEl.textContent = 'Kit adicionado ao carrinho na demonstração!';
  });

  renderProducts();
  renderSummary();

  // Hotspots
  const hsPins = Array.from(document.querySelectorAll('.hs-pin'));
  const hsTag = document.getElementById('hs-tag');
  const hsTitle = document.getElementById('hs-title');
  const hsDesc = document.getElementById('hs-desc');
  const hsPrice = document.getElementById('hs-price');

  hsPins.forEach((pin) => {
    pin.addEventListener('click', () => {
      const data = HOTSPOTS[Number(pin.dataset.hs)];
      if (!data) return;
      hsPins.forEach((p) => p.classList.toggle('is-active', p === pin));
      hsTag.textContent = data.tag;
      hsTitle.textContent = data.title;
      hsDesc.textContent = data.desc;
      hsPrice.textContent = data.price;
    });
  });
})();
