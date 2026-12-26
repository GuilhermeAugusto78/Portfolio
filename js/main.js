/* ==========================================================================
   Portfólio — Guilherme Augusto Xavier Mota
   Script principal (Vanilla JS, sem dependências)
   ========================================================================== */
(function () {
  'use strict';

  // Ativa estilos progressivos (reveal só oculta conteúdo quando JS está ativo)
  document.documentElement.classList.add('js');

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  // Configuração fácil: coloque a URL da sua foto aqui (ex.: 'assets/avatar.jpg')
  const LANYARD_PHOTO_URL = 'assets/avatar.jpg';

  /* ------------------------------------------------------------------------
     1. Internacionalização (PT padrão no DOM + EN em window.I18N_EN)
     ------------------------------------------------------------------------ */
  const i18nNodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const i18nAriaNodes = Array.from(document.querySelectorAll('[data-i18n-aria]'));
  const metaDescEl = document.querySelector('meta[name="description"]');
  const langToggle = document.getElementById('lang-toggle');
  const langOpts = langToggle ? Array.from(langToggle.querySelectorAll('.lang-opt')) : [];

  // Captura o texto original em PT diretamente do HTML
  const ptDict = {
    meta_title: document.title,
    meta_desc: metaDescEl ? metaDescEl.getAttribute('content') : ''
  };
  i18nNodes.forEach((el) => {
    const key = el.dataset.i18n;
    if (!(key in ptDict)) ptDict[key] = el.innerHTML;
  });
  i18nAriaNodes.forEach((el) => {
    const key = el.dataset.i18nAria;
    if (!(key in ptDict)) ptDict[key] = el.getAttribute('aria-label') || '';
  });

  const enDict = window.I18N_EN || {};
  let currentLang = 'pt';
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'pt') currentLang = saved;
  } catch {
    // Sem acesso a localStorage (ex.: modo privado restrito)
  }

  const translate = (lang, key) => {
    if (lang === 'en' && Object.prototype.hasOwnProperty.call(enDict, key)) {
      return enDict[key];
    }
    if (Object.prototype.hasOwnProperty.call(ptDict, key)) {
      return ptDict[key];
    }
    return '';
  };

  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt';
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';

    const title = translate(currentLang, 'meta_title');
    if (title) document.title = title;
    const desc = translate(currentLang, 'meta_desc');
    if (metaDescEl && desc) metaDescEl.setAttribute('content', desc);

    i18nNodes.forEach((el) => {
      const value = translate(currentLang, el.dataset.i18n);
      if (value) el.innerHTML = value;
    });

    i18nAriaNodes.forEach((el) => {
      const key = el.dataset.i18nAria;
      // Mantém rótulo correto do botão do menu caso ele esteja aberto
      if (el.id === 'menu-toggle' && el.getAttribute('aria-expanded') === 'true') {
        const closeLabel = translate(currentLang, 'menu_close_aria');
        if (closeLabel) el.setAttribute('aria-label', closeLabel);
        return;
      }
      const value = translate(currentLang, key);
      if (value) el.setAttribute('aria-label', value);
    });

    if (langToggle) {
      langToggle.setAttribute('aria-pressed', currentLang === 'en' ? 'true' : 'false');
    }
    langOpts.forEach((opt) => {
      opt.classList.toggle('is-active', opt.dataset.lang === currentLang);
    });

    try {
      localStorage.setItem('lang', currentLang);
    } catch {
      // Ignora erro de armazenamento
    }

    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: currentLang } }));
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      setLang(currentLang === 'pt' ? 'en' : 'pt');
    });
  }

  setLang(currentLang);

  /* ------------------------------------------------------------------------
     2. Header fixo, menu mobile e link ativo por seção
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[data-section]'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      translate(currentLang, open ? 'menu_close_aria' : 'menu_open_aria')
    );
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.section === id);
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((sec) => activeObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. Reveal ao rolar
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: '100px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Contadores animados das estatísticas
     ------------------------------------------------------------------------ */
  const counterEls = Array.from(document.querySelectorAll('[data-count]'));
  const animateCounter = (el) => {
    const target = Number(el.dataset.count) || 0;
    if (reduced) {
      el.textContent = String(target);
      return;
    }
    const duration = 1200;
    const startTime = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      el.textContent = String(Math.round(eased * target));
      if (t < 1) requestAnimationFrame(step);
    };
    el.textContent = '0';
    requestAnimationFrame(step);
  };

  if (counterEls.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      counterEls.forEach(animateCounter);
    } else {
      const statsObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.4 }
      );
      counterEls.forEach((el) => statsObserver.observe(el));
    }
  }

  /* ------------------------------------------------------------------------
     5. Spotlight nos cards .glass (delegado, rAF throttle)
     ------------------------------------------------------------------------ */
  let spotRaf = 0;
  let lastPointer = null;

  document.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'touch' || reduced) return;
      const card = event.target.closest('.glass');
      if (!card) return;
      lastPointer = { card, x: event.clientX, y: event.clientY };
      if (spotRaf) return;
      spotRaf = requestAnimationFrame(() => {
        spotRaf = 0;
        if (!lastPointer) return;
        const rect = lastPointer.card.getBoundingClientRect();
        lastPointer.card.style.setProperty('--mx', `${lastPointer.x - rect.left}px`);
        lastPointer.card.style.setProperty('--my', `${lastPointer.y - rect.top}px`);
      });
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     6. Scroll Stack (inspirado no React Bits ScrollStack)
     ------------------------------------------------------------------------ */
  const stackEl = document.getElementById('projects-stack');
  const stackCards = stackEl ? Array.from(stackEl.querySelectorAll('.stack-card')) : [];

  if (stackEl && stackCards.length > 1 && !reduced) {
    let starts = [];
    let end = 0;
    let stackRaf = 0;

    const measure = () => {
      const stackTop = stackEl.getBoundingClientRect().top + window.scrollY;
      starts = stackCards.map((card) => {
        const stickyTop = parseFloat(getComputedStyle(card).top) || 0;
        return stackTop + card.offsetTop - stickyTop;
      });
      end = starts[starts.length - 1];
      updateStack();
    };

    const updateStack = () => {
      stackRaf = 0;
      const y = window.scrollY;
      const count = stackCards.length;
      const scaleStep = count > 4 ? 0.032 : 0.05;
      for (let i = 0; i < count; i++) {
        const card = stackCards[i];
        if (i === count - 1) {
          card.style.transform = '';
          card.style.setProperty('--dim', '0');
          continue;
        }
        const span = Math.max(1, end - starts[i]);
        const progress = clamp((y - starts[i]) / span, 0, 1);
        const targetScale = 1 - (count - 1 - i) * scaleStep;
        const scale = 1 - progress * (1 - targetScale);
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.setProperty('--dim', (progress * 0.45).toFixed(3));
      }
    };

    const requestUpdate = () => {
      if (!stackRaf) stackRaf = requestAnimationFrame(updateStack);
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure);

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(measure);
      ro.observe(stackEl);
    }

    measure();
  }

  /* ------------------------------------------------------------------------
     7. Lazy-load do crachá 3D (Lanyard + Three.js sob demanda)
     ------------------------------------------------------------------------ */
  const lanyardEl = document.getElementById('lanyard');
  const lanyardFallback = document.getElementById('lanyard-fallback');

  const hasWebGL = () => {
    try {
      const canvas = document.createElement('canvas');
      return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
    } catch {
      return false;
    }
  };

  let lanyardInstance = null;
  let lanyardStarted = false;

  const loadLanyard = () => {
    if (lanyardStarted || !lanyardEl || !hasWebGL()) return;
    lanyardStarted = true;

    const script = document.createElement('script');
    script.src = 'js/lanyard.js';
    script.async = true;

    script.onload = async () => {
      if (!window.PortfolioLanyard || typeof window.PortfolioLanyard.mount !== 'function') {
        return;
      }
      try {
        lanyardInstance = await window.PortfolioLanyard.mount(lanyardEl, {
          lang: currentLang,
          photoUrl: LANYARD_PHOTO_URL,
          onReady: () => {
            if (lanyardFallback) lanyardFallback.classList.add('is-hidden');
          }
        });
      } catch (err) {
        console.warn('Não foi possível inicializar o crachá 3D; mantendo fallback estático.', err);
      }
    };

    script.onerror = () => {
      console.warn('Falha ao carregar js/lanyard.js; mantendo fallback estático.');
    };

    document.body.appendChild(script);
  };

  document.addEventListener('langchange', (event) => {
    if (lanyardInstance && typeof lanyardInstance.setLang === 'function') {
      lanyardInstance.setLang(event.detail.lang);
    }
  });

  if (lanyardEl && hasWebGL()) {
    if ('IntersectionObserver' in window) {
      const lanyardObserver = new IntersectionObserver(
        (entries, obs) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            obs.disconnect();
            loadLanyard();
          }
        },
        { rootMargin: '1200px' }
      );
      lanyardObserver.observe(lanyardEl);
    } else {
      loadLanyard();
    }

    // Pré-carrega o módulo 3D em segundo plano quando o navegador estiver ocioso
    const idleLoad = () => {
      if (!lanyardStarted) loadLanyard();
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(idleLoad, { timeout: 1800 });
    } else {
      setTimeout(idleLoad, 1200);
    }
  }

  /* ------------------------------------------------------------------------
     8. Modal de visualização do certificado
     ------------------------------------------------------------------------ */
  const certModal = document.getElementById('cert-modal');
  const certFrame = document.getElementById('cert-modal-frame');
  const certClose = document.getElementById('cert-modal-close');

  if (certModal && certFrame) {
    const openCert = (src) => {
      if (!src) return;
      if (!certFrame.getAttribute('src')) {
        certFrame.setAttribute('src', `${src}#view=FitH&toolbar=0`);
      }
      if (typeof certModal.showModal === 'function') {
        certModal.showModal();
      } else {
        window.open(src, '_blank', 'noopener');
      }
    };

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-cert]');
      if (!trigger) return;
      event.preventDefault();
      openCert(trigger.dataset.openCert);
    });

    if (certClose) {
      certClose.addEventListener('click', () => certModal.close());
    }

    certModal.addEventListener('click', (event) => {
      if (event.target === certModal) certModal.close();
    });

    certModal.addEventListener('close', () => {
      certFrame.removeAttribute('src');
    });
  }
})();
