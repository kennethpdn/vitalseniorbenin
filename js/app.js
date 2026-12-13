/**
 * Vital Senior Bénin — Logique UI & Interactions (index.html)
 * Préserve 100% du copywriting, du filtre PASTOR et des liens WhatsApp.
 */

(function () {
  const store = window.VitalStore.loadStore();
  let activeCategory = 'Tous';
  let selectedProblemKey = 'Énergie';

  const WA_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.83.5 3.55 1.38 5.03L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-5-4.35-5.15-4.55-.15-.2-1.23-1.63-1.23-3.11 0-1.48.77-2.21 1.05-2.51.28-.3.6-.38.8-.38h.58c.18 0 .44-.07.69.52.25.6.86 2.1.93 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.17.3.78 1.28 1.67 2.08 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.73-.17 1.43z"/></svg>';

  const CHECK_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><polyline points="20 6 9 17 4 12"/></svg>';

  // Thin-line SVG icons (no emojis)
  const PROBLEM_ICONS = {
    'Énergie': '<svg class="problem-tile-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    'Articulations': '<svg class="problem-tile-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v8l4 4v8"/><circle cx="12" cy="11" r="2.5"/></svg>',
    'Sommeil': '<svg class="problem-tile-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    'Vitalité masculine': '<svg class="problem-tile-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M6 8H5a4 4 0 0 0 0 8h1"/><line x1="6" y1="12" x2="18" y2="12"/></svg>',
    'Bien-être féminin': '<svg class="problem-tile-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="5"/><line x1="12" y1="15" x2="12" y2="22"/><line x1="9" y1="19" x2="15" y2="19"/></svg>',
    'Mémoire et concentration': '<svg class="problem-tile-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.04"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.04"/></svg>'
  };

  const PROBLEM_PASTOR_BLOCKS = [
    {
      key: 'Énergie',
      cardLabel: 'Je suis fatigué(e) toute la journée',
      problemShort: 'fatigue toute la journée',
      title: 'Fatigue toute la journée',
      p: 'Vous dormez, mais vous ne vous sentez jamais reposé(e). À midi, vous n\'avez déjà plus de force.',
      a: 'Vous faites moins, vous reportez tout, et la fatigue devient votre quotidien.',
      sTemplate: '{produit} a été choisi pour soutenir l\'énergie des adultes de plus de 40 ans.',
      t: 'Retrouver le goût de commencer la journée.',
      oTemplate: '{prix} FCFA, livraison et conseil gratuit.',
      rLabel: 'Je veux plus d\'énergie, je commande sur WhatsApp'
    },
    {
      key: 'Articulations',
      cardLabel: 'J\'ai mal aux genoux, au dos, aux articulations',
      problemShort: 'articulations raides ou douloureuses',
      title: 'Articulations raides ou douloureuses',
      p: 'Le matin, se lever demande un effort. Les escaliers, la marche, le marché : tout devient pénible.',
      a: 'On bouge moins, et on a peur de s\'arrêter complètement un jour.',
      sTemplate: '{produit} aide à soutenir le confort des articulations au quotidien.',
      t: 'Bouger plus librement, marcher sans y penser.',
      oTemplate: '{prix} FCFA, livraison et conseil gratuit.',
      rLabel: 'Je veux bouger librement, je commande sur WhatsApp'
    },
    {
      key: 'Sommeil',
      cardLabel: 'Je dors mal, je me réveille la nuit',
      problemShort: 'mauvais sommeil',
      title: 'Mauvais sommeil',
      p: 'Vous vous couchez tard, vous vous réveillez la nuit, vous vous levez épuisé(e).',
      a: 'Sans bon sommeil, tout est plus dur : l\'humeur, le travail, la patience.',
      sTemplate: '{produit} accompagne une meilleure détente le soir.',
      t: 'Des nuits plus calmes, des matins plus légers.',
      oTemplate: '{prix} FCFA, livraison et conseil gratuit.',
      rLabel: 'Je veux mieux dormir, je commande sur WhatsApp'
    },
    {
      key: 'Vitalité masculine',
      cardLabel: 'Je n\'ai plus la force d\'avant (homme)',
      problemShort: 'vitalité masculine',
      title: 'Vitalité masculine (discret)',
      p: 'Vous n\'avez plus la même énergie qu\'avant, et vous n\'osez pas en parler.',
      a: 'Le silence pèse sur la confiance en soi et sur le couple.',
      sTemplate: '{produit} est un complément conçu pour soutenir la vitalité de l\'homme après 40 ans. Votre commande est discrète, votre conseiller aussi.',
      t: 'Retrouver confiance et énergie.',
      oTemplate: '{prix} FCFA, emballage discret, conseil confidentiel.',
      rLabel: 'Je veux en parler discrètement sur WhatsApp'
    },
    {
      key: 'Bien-être féminin',
      cardLabel: 'Chaleurs, fatigue, humeur qui change (femme)',
      problemShort: 'bien-être féminin',
      title: 'Bien-être féminin',
      p: 'Chaleurs, fatigue, humeur qui change : vous vous sentez différente, et on vous dit que c\'est normal.',
      a: 'Vous avez l\'impression de ne plus vous reconnaître.',
      sTemplate: '{produit} accompagne le confort de la femme à cette période de la vie.',
      t: 'Se sentir à l\'aise dans son corps, avec plus de calme.',
      oTemplate: '{prix} FCFA, livraison et conseil gratuit par une conseillère.',
      rLabel: 'Je veux en parler avec une conseillère'
    },
    {
      key: 'Mémoire et concentration',
      cardLabel: 'J\'oublie vite, je n\'arrive plus à me concentrer',
      problemShort: 'mémoire et concentration',
      title: 'Mémoire et concentration',
      p: 'Vous oubliez des noms, des rendez-vous, ce que vous alliez dire.',
      a: 'Cela vous inquiète, et vous le cachez aux autres.',
      sTemplate: '{produit} soutient la concentration et la vivacité d\'esprit.',
      t: 'Garder l\'esprit clair et vif.',
      oTemplate: '{prix} FCFA, livraison et conseil gratuit.',
      rLabel: 'Je veux garder l\'esprit vif, je commande'
    }
  ];

  function initGlobalLinks() {
    const s = store.settings;
    const generalMsg = 'Bonjour Vital Senior, je souhaite être conseillé(e) pour choisir le complément adapté à mon problème.';
    const waGeneralUrl = window.VitalStore.buildWhatsAppUrl(s, generalMsg);

    ['header-wa-btn', 'final-wa-cta', 'sticky-wa-cta'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.href = waGeneralUrl;
    });

    const phoneEl = document.getElementById('footer-phone');
    if (phoneEl) phoneEl.textContent = 'Contact WhatsApp & Appel : ' + s.phoneDisplay;

    const zonesEl = document.getElementById('footer-zones');
    if (zonesEl) zonesEl.textContent = 'Zones de livraison : ' + s.deliveryZones;
  }

  function getEffectivePrice(p) {
    if (p.status === 'promotion' && p.promoPrice && Number(p.promoPrice) > 0) {
      return Number(p.promoPrice);
    }
    return Number(p.price) || 0;
  }

  function isProductExpired(p) {
    const days = window.VitalStore.daysUntilExpiry(p.expiryDate);
    return days !== null && days < 0;
  }

  function getVisibleProducts(categoryFilter) {
    return store.products.filter(function (p) {
      if (isProductExpired(p) && p.hideAfterExpiry) return false;
      if (categoryFilter && categoryFilter !== 'Tous' && p.category !== categoryFilter) return false;
      return true;
    });
  }

  function renderProblemFilter() {
    const grid = document.getElementById('problem-filter-grid');
    if (!grid) return;

    grid.innerHTML = PROBLEM_PASTOR_BLOCKS.map(function (b) {
      const isSelected = b.key === selectedProblemKey;
      const icon = PROBLEM_ICONS[b.key] || '';
      return (
        '<button type="button" class="problem-tile' + (isSelected ? ' is-selected' : '') + '" data-problem="' + escapeHtml(b.key) + '">' +
          icon +
          '<span class="problem-tile-check" aria-hidden="true">' + CHECK_ICON + '</span>' +
          '<span>' + escapeHtml(b.cardLabel) + '</span>' +
        '</button>'
      );
    }).join('');

    grid.querySelectorAll('.problem-tile').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedProblemKey = btn.getAttribute('data-problem');
        activeCategory = selectedProblemKey;
        renderProblemFilter();
        renderTargetedPastor(true);
        renderCategories();
        renderCatalog();
      });
    });
  }

  function renderTargetedPastor(shouldScroll) {
    const wrap = document.getElementById('targeted-pastor-wrap');
    if (!wrap) return;

    const block = PROBLEM_PASTOR_BLOCKS.find(function (b) { return b.key === selectedProblemKey; });
    if (!block) return;

    const matchingProducts = getVisibleProducts(block.key);
    const product = matchingProducts[0] || store.products[0];
    const price = product ? getEffectivePrice(product) : 0;
    const priceFormatted = price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const productName = product ? product.name : 'Notre complément recommandé';

    const sText = block.sTemplate.replace('{produit}', productName);
    const oText = block.oTemplate.replace('{prix}', priceFormatted);
    const msg = window.VitalStore.formatOrderMessage(store.settings, productName, 1, price, block.problemShort);
    const waUrl = window.VitalStore.buildWhatsAppUrl(store.settings, msg);

    wrap.innerHTML =
      '<article class="result-card">' +
        (product ? (
          '<div class="result-card-media">' +
            '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" loading="lazy" />' +
          '</div>'
        ) : '') +
        '<div class="result-card-body">' +
          '<span class="section-tag">Recommandation • ' + escapeHtml(block.title) + '</span>' +
          '<h3>' + escapeHtml(productName) + '</h3>' +
          '<div class="result-price">' + window.VitalStore.formatFCFA(price) + '</div>' +
          '<div class="result-summary">' +
            '<p><strong>Problème :</strong> ' + escapeHtml(block.p) + '</p>' +
            '<p><strong>Solution :</strong> ' + escapeHtml(sText) + '</p>' +
          '</div>' +
          '<details class="detail-accordion">' +
            '<summary><span>Voir le détail</span><span>▾</span></summary>' +
            '<div class="detail-accordion-content">' +
              '<p><strong>Si on laisse traîner :</strong> ' + escapeHtml(block.a) + '</p>' +
              '<p><strong>Objectif :</strong> ' + escapeHtml(block.t) + '</p>' +
              '<p><strong>Offre :</strong> ' + escapeHtml(oText) + '</p>' +
              (product ? '<p><strong>Péremption :</strong> ' + window.VitalStore.formatDateFR(product.expiryDate) + '</p>' : '') +
            '</div>' +
          '</details>' +
          '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' +
            WA_ICON + '<span>' + escapeHtml(block.rLabel) + '</span>' +
          '</a>' +
        '</div>' +
      '</article>';

    if (shouldScroll) {
      wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function renderCategories() {
    const wrap = document.getElementById('category-filters');
    if (!wrap) return;
    wrap.innerHTML = store.categories.map(function (cat) {
      const cls = cat === activeCategory ? 'category-tab is-active' : 'category-tab';
      return '<button type="button" class="' + cls + '" data-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
    }).join('');

    wrap.querySelectorAll('.category-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-cat');
        renderCategories();
        renderCatalog();
      });
    });
  }

  function renderCatalog() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    const list = getVisibleProducts(activeCategory);
    if (list.length === 0) {
      grid.innerHTML = '<p class="caption">Aucun produit disponible dans cette catégorie pour le moment.</p>';
      return;
    }

    grid.innerHTML = list.map(function (p) {
      const effectivePrice = getEffectivePrice(p);
      const isOut = p.status === 'rupture' || Number(p.stock) <= 0;
      const msg = window.VitalStore.formatOrderMessage(store.settings, p.name, 1, effectivePrice, p.category);
      const waUrl = window.VitalStore.buildWhatsAppUrl(store.settings, msg);

      const priceHtml = (p.status === 'promotion' && p.promoPrice)
        ? '<span class="product-card-price-old">' + window.VitalStore.formatFCFA(p.price) + '</span><span class="product-card-price">' + window.VitalStore.formatFCFA(p.promoPrice) + '</span>'
        : '<span class="product-card-price">' + window.VitalStore.formatFCFA(p.price) + '</span>';

      return (
        '<article class="product-card">' +
          '<div class="product-card-media">' +
            '<img src="' + escapeHtml(p.image || 'assets/images/complexe-articulations.jpg') + '" alt="' + escapeHtml(p.name) + '" loading="lazy" />' +
          '</div>' +
          '<div class="product-card-body">' +
            '<span class="section-tag" style="margin-bottom:2px;">' + escapeHtml(p.category) + '</span>' +
            '<h3>' + escapeHtml(p.name) + '</h3>' +
            '<p class="caption" style="margin-bottom:4px;">' + escapeHtml(p.shortBenefits) + '</p>' +
            '<div>' + priceHtml + '</div>' +
            '<div style="margin-top:auto;padding-top:8px;">' +
              (isOut
                ? '<button type="button" class="btn btn-outline btn-full" disabled>Momentanément en rupture</button>'
                : '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' + WA_ICON + '<span>Commander sur WhatsApp</span></a>'
              ) +
              '<button type="button" class="text-link js-open-detail" data-id="' + escapeHtml(p.id) + '">Voir la fiche</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('.js-open-detail').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openProductModal(btn.getAttribute('data-id'));
      });
    });
  }

  function openProductModal(id) {
    const p = store.products.find(function (item) { return item.id === id; });
    if (!p) return;

    const effectivePrice = getEffectivePrice(p);
    const isOut = p.status === 'rupture' || Number(p.stock) <= 0;
    const msg = window.VitalStore.formatOrderMessage(store.settings, p.name, 1, effectivePrice, p.category);
    const waUrl = window.VitalStore.buildWhatsAppUrl(store.settings, msg);

    const body = document.getElementById('product-modal-body');
    document.getElementById('modal-prod-title').textContent = p.name;

    body.innerHTML =
      '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '" style="width:100%;max-height:240px;object-fit:cover;border-radius:16px;margin-bottom:14px;" />' +
      '<p style="color:var(--green);font-weight:600;margin-bottom:8px;">' + escapeHtml(p.shortBenefits) + '</p>' +
      '<p>' + escapeHtml(p.description) + '</p>' +
      '<div class="detail-block"><strong>Mode d\'emploi</strong>' + escapeHtml(p.usage || 'Suivre la notice du flacon.') + '</div>' +
      '<div class="detail-block"><strong>Composition</strong>' + escapeHtml(p.composition || 'Ingrédients sélectionnés.') + '</div>' +
      '<div class="detail-block" style="border-bottom:none;margin-bottom:16px;"><strong>Traçabilité & Prix</strong>' + window.VitalStore.formatFCFA(effectivePrice) + ' • Lot : ' + escapeHtml(p.batchNumber || '—') + ' • Péremption : ' + window.VitalStore.formatDateFR(p.expiryDate) + '</div>' +
      (isOut
        ? '<button type="button" class="btn btn-outline btn-full" disabled>Momentanément en rupture</button>'
        : '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' + WA_ICON + '<span>Commander sur WhatsApp (' + window.VitalStore.formatFCFA(effectivePrice) + ')</span></a>'
      );

    document.getElementById('product-modal').classList.add('is-open');
  }

  function renderTestimonials() {
    const wrap = document.getElementById('testimonials-list');
    if (!wrap) return;
    wrap.innerHTML = store.testimonials.map(function (t) {
      const initials = (t.name || 'VS').replace(/[^A-Za-zÀ-ÿ]/g, '').slice(0, 2).toUpperCase();
      return (
        '<article class="testimonial-card">' +
          '<div class="testimonial-stars" aria-label="5 étoiles">★★★★★</div>' +
          '<p style="margin-bottom:0;">« ' + escapeHtml(t.text) + ' »</p>' +
          '<div class="testimonial-author">' +
            '<div class="testimonial-avatar" aria-hidden="true">' + escapeHtml(initials) + '</div>' +
            '<div><strong>' + escapeHtml(t.name) + '</strong>' + (t.age ? ', ' + escapeHtml(t.age) : '') + '<br><span class="caption">' + escapeHtml(t.neighborhood) + '</span></div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderOffer() {
    const box = document.getElementById('offer-container');
    const section = document.getElementById('offre');
    if (!box || !section) return;
    const o = store.offer;
    if (!o || !o.enabled) {
      section.style.display = 'none';
      return;
    }

    const msg = window.VitalStore.formatOrderMessage(store.settings, o.ctaProduct || o.title, 1, o.promoPrice, 'offre de lancement');
    const waUrl = window.VitalStore.buildWhatsAppUrl(store.settings, msg);

    box.innerHTML =
      '<span class="section-tag">' + escapeHtml(o.badge) + ' • Jusqu\'au ' + window.VitalStore.formatDateFR(o.endDate) + '</span>' +
      '<h2>Ce que vous recevez</h2>' +
      '<div class="offer-prices">' +
        '<span class="offer-price-old">' + window.VitalStore.formatFCFA(o.regularPrice) + '</span>' +
        '<span class="offer-price-new">' + window.VitalStore.formatFCFA(o.promoPrice) + '</span>' +
      '</div>' +
      '<ul class="offer-list">' +
        '<li>' + CHECK_ICON + '<span>Le produit adapté à votre problème</span></li>' +
        '<li>' + CHECK_ICON + '<span>Un conseil gratuit d\'un conseiller sur WhatsApp</span></li>' +
        '<li>' + CHECK_ICON + '<span>La date de péremption visible sur chaque produit</span></li>' +
        '<li>' + CHECK_ICON + '<span>La livraison à Cotonou et environs</span></li>' +
        '<li>' + CHECK_ICON + '<span>' + escapeHtml(o.title) + '</span></li>' +
      '</ul>' +
      '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' + WA_ICON + '<span>Commander sur WhatsApp</span></a>';

    const reminder = document.getElementById('final-offer-reminder');
    if (reminder) {
      reminder.textContent = o.title + ' à ' + window.VitalStore.formatFCFA(o.promoPrice) + ' — Livraison à Cotonou et environs.';
    }
  }

  function renderFaqs() {
    const wrap = document.getElementById('faq-list');
    if (!wrap) return;
    wrap.innerHTML = store.faqs.map(function (f, idx) {
      return (
        '<div class="faq-item' + (idx === 0 ? ' is-open' : '') + '">' +
          '<button type="button" class="faq-trigger" aria-expanded="' + (idx === 0 ? 'true' : 'false') + '">' +
            '<span>' + escapeHtml(f.question) + '</span>' +
            '<span class="faq-chevron" aria-hidden="true">▾</span>' +
          '</button>' +
          '<div class="faq-answer">' + escapeHtml(f.answer) + '</div>' +
        '</div>'
      );
    }).join('');

    wrap.querySelectorAll('.faq-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const currentItem = btn.closest('.faq-item');
        const wasOpen = currentItem.classList.contains('is-open');
        // One question open at a time
        wrap.querySelectorAll('.faq-item').forEach(function (item) {
          item.classList.remove('is-open');
          item.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          currentItem.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function setupScrollEffects() {
    const header = document.getElementById('site-header');
    const hero = document.getElementById('hero-section');
    const stickyBar = document.getElementById('bottom-wa-bar');

    function onScroll() {
      if (window.scrollY > 20) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');

      if (hero && stickyBar) {
        const heroBottom = hero.getBoundingClientRect().bottom;
        if (heroBottom < 80) stickyBar.classList.add('is-visible');
        else stickyBar.classList.remove('is-visible');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Gentle scroll reveal (500ms)
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function (el) { obs.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  function setupModal() {
    document.getElementById('close-product-modal').addEventListener('click', function () {
      document.getElementById('product-modal').classList.remove('is-open');
    });
    document.getElementById('product-modal').addEventListener('click', function (e) {
      if (e.target.id === 'product-modal') e.target.classList.remove('is-open');
    });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  initGlobalLinks();
  renderProblemFilter();
  renderTargetedPastor(false);
  renderCategories();
  renderCatalog();
  renderTestimonials();
  renderOffer();
  renderFaqs();
  setupModal();
  setupScrollEffects();
})();
