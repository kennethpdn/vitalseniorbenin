/**
 * Vital Senior Bénin — Logique de la page de vente (index.html)
 * Inclut le filtre « Quel est votre problème numéro 1 ? » et les blocs PASTOR ciblés.
 */

(function () {
  const store = window.VitalStore.loadStore();
  let activeCategory = 'Tous';
  let selectedProblemKey = 'Énergie';
  let cart = [];

  const WA_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.83.5 3.55 1.38 5.03L2 22l5.12-1.34A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.3-5-4.35-5.15-4.55-.15-.2-1.23-1.63-1.23-3.11 0-1.48.77-2.21 1.05-2.51.28-.3.6-.38.8-.38h.58c.18 0 .44-.07.69.52.25.6.86 2.1.93 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.3.31-.13.61.17.3.78 1.28 1.67 2.08 1.15 1.03 2.12 1.35 2.42 1.5.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.73-.17 1.43z"/></svg>';

  const PROBLEM_PASTOR_BLOCKS = [
    {
      key: 'Énergie',
      emoji: '😩',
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
      emoji: '🦵',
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
      emoji: '🌙',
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
      emoji: '💪',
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
      emoji: '🌸',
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
      emoji: '🧠',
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
      return (
        '<button type="button" class="problem-card' + (isSelected ? ' is-selected' : '') + '" data-problem="' + escapeHtml(b.key) + '">' +
          '<span class="problem-emoji" aria-hidden="true">' + b.emoji + '</span>' +
          '<span>' + escapeHtml(b.cardLabel) + '</span>' +
        '</button>'
      );
    }).join('');

    grid.querySelectorAll('.problem-card').forEach(function (btn) {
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
      '<div class="targeted-pastor-card">' +
        '<div class="targeted-pastor-head">' +
          '<h3 style="margin:0;">' + block.emoji + ' ' + escapeHtml(block.title) + '</h3>' +
          '<span class="badge badge--available">Recommandation personnalisée</span>' +
        '</div>' +

        (product ? (
          '<div class="targeted-product-preview">' +
            '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" />' +
            '<div>' +
              '<strong>' + escapeHtml(product.name) + '</strong><br>' +
              '<span style="color:var(--green-nature);font-weight:700;font-size:0.9rem;">' + window.VitalStore.formatFCFA(price) + '</span>' +
              ' • <span style="font-size:0.84rem;color:var(--text-muted);">Péremption : ' + window.VitalStore.formatDateFR(product.expiryDate) + '</span>' +
            '</div>' +
          '</div>'
        ) : '') +

        '<div class="pastor-rows">' +
          '<div class="pastor-row"><strong>Ce que vous ressentez :</strong> ' + escapeHtml(block.p) + '</div>' +
          '<div class="pastor-row"><strong>Si on laisse traîner :</strong> ' + escapeHtml(block.a) + '</div>' +
          '<div class="pastor-row"><strong>La solution :</strong> ' + escapeHtml(sText) + '</div>' +
          '<div class="pastor-row"><strong>Votre objectif :</strong> ' + escapeHtml(block.t) + '</div>' +
          '<div class="pastor-row"><strong>L\'offre :</strong> ' + escapeHtml(oText) + '</div>' +
        '</div>' +

        '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' +
          WA_ICON + '<span>' + escapeHtml(block.rLabel) + '</span>' +
        '</a>' +
        '<span class="cta-helper">Produits authentiques • Date de péremption visible • Réponse rapide sur WhatsApp</span>' +
      '</div>';

    if (shouldScroll) {
      wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function getStatusBadge(p) {
    const expired = isProductExpired(p);
    if (expired && !p.hideAfterExpiry) {
      return '<span class="badge badge--limited">Stock limité</span>';
    }
    if (p.status === 'rupture' || Number(p.stock) <= 0) {
      return '<span class="badge badge--out">Rupture</span>';
    }
    if (p.status === 'promotion') {
      return '<span class="badge badge--promo">Promotion</span>';
    }
    return '<span class="badge badge--available">Disponible</span>';
  }

  function renderCategories() {
    const wrap = document.getElementById('category-filters');
    if (!wrap) return;
    wrap.innerHTML = store.categories.map(function (cat) {
      const cls = cat === activeCategory ? 'filter-chip is-active' : 'filter-chip';
      return '<button type="button" class="' + cls + '" data-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + '</button>';
    }).join('');

    wrap.querySelectorAll('.filter-chip').forEach(function (btn) {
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
      grid.innerHTML = '<div class="testimonial-card"><p style="margin:0;">Aucun produit disponible dans cette catégorie pour le moment.</p></div>';
      return;
    }

    grid.innerHTML = list.map(function (p) {
      const effectivePrice = getEffectivePrice(p);
      const isOut = p.status === 'rupture' || Number(p.stock) <= 0;
      const msg = window.VitalStore.formatOrderMessage(store.settings, p.name, 1, effectivePrice, p.category);
      const waUrl = window.VitalStore.buildWhatsAppUrl(store.settings, msg);

      const priceHtml = (p.status === 'promotion' && p.promoPrice)
        ? '<span class="product-price-old">' + window.VitalStore.formatFCFA(p.price) + '</span><span class="product-price">' + window.VitalStore.formatFCFA(p.promoPrice) + '</span>'
        : '<span class="product-price">' + window.VitalStore.formatFCFA(p.price) + '</span>';

      return (
        '<article class="product-card">' +
          '<div class="product-card-media">' +
            '<img src="' + escapeHtml(p.image || 'assets/images/complexe-articulations.jpg') + '" alt="' + escapeHtml(p.name) + '" loading="lazy" />' +
            '<div class="product-badges">' +
              '<span class="badge badge--need">' + escapeHtml(p.category) + '</span>' +
              getStatusBadge(p) +
            '</div>' +
          '</div>' +
          '<div class="product-card-body">' +
            '<h3>' + escapeHtml(p.name) + '</h3>' +
            '<p class="product-benefits">' + escapeHtml(p.shortBenefits) + '</p>' +
            '<div class="product-meta-row">' +
              '<div>' + priceHtml + '</div>' +
              '<span class="product-expiry">Péremption : ' + window.VitalStore.formatDateFR(p.expiryDate) + '</span>' +
            '</div>' +
            '<div class="product-actions">' +
              (isOut
                ? '<button type="button" class="btn btn-outline btn-full" disabled>Momentanément en rupture</button>'
                : '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' + WA_ICON + '<span>Commander sur WhatsApp</span></a>' +
                  '<span class="cta-helper" style="margin-top:-4px;">Produits authentiques • Date de péremption visible • Réponse rapide sur WhatsApp</span>'
              ) +
              '<div class="product-actions-secondary">' +
                '<button type="button" class="btn btn-outline btn-sm js-open-detail" data-id="' + escapeHtml(p.id) + '">Voir la fiche</button>' +
                '<button type="button" class="btn btn-primary btn-sm js-add-cart" data-id="' + escapeHtml(p.id) + '"' + (isOut ? ' disabled' : '') + '>+ Panier</button>' +
              '</div>' +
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

    grid.querySelectorAll('.js-add-cart').forEach(function (btn) {
      btn.addEventListener('click', function () {
        addToCart(btn.getAttribute('data-id'));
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
      '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '" style="width:100%;max-height:240px;object-fit:cover;border-radius:12px;margin-bottom:14px;" />' +
      '<p class="product-benefits">' + escapeHtml(p.shortBenefits) + '</p>' +
      '<p>' + escapeHtml(p.description) + '</p>' +
      '<div class="detail-list">' +
        '<div class="detail-block"><strong>Mode d\'emploi</strong>' + escapeHtml(p.usage || 'Suivre la notice du flacon.') + '</div>' +
        '<div class="detail-block"><strong>Composition</strong>' + escapeHtml(p.composition || 'Ingrédients sélectionnés.') + '</div>' +
        '<div class="detail-block"><strong>Traçabilité & Prix</strong>Prix : <strong>' + window.VitalStore.formatFCFA(effectivePrice) + '</strong> • Lot : ' + escapeHtml(p.batchNumber || '—') + ' • Péremption : ' + window.VitalStore.formatDateFR(p.expiryDate) + '</div>' +
      '</div>' +
      (isOut
        ? '<button type="button" class="btn btn-outline btn-full" disabled>Momentanément en rupture</button>'
        : '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' + WA_ICON + '<span>Commander sur WhatsApp (' + window.VitalStore.formatFCFA(effectivePrice) + ')</span></a>' +
          '<span class="cta-helper">Vous serez redirigé vers WhatsApp pour finaliser avec un conseiller</span>'
      );

    document.getElementById('product-modal').classList.add('is-open');
  }

  function addToCart(id) {
    const p = store.products.find(function (item) { return item.id === id; });
    if (!p) return;
    const existing = cart.find(function (c) { return c.id === id; });
    if (existing) existing.qty += 1;
    else cart.push({ id: p.id, name: p.name, price: getEffectivePrice(p), qty: 1 });
    updateCartBadge();
    openCartModal();
  }

  function updateCartBadge() {
    const totalQty = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.textContent = String(totalQty);
  }

  function openCartModal() {
    const body = document.getElementById('cart-modal-body');
    if (cart.length === 0) {
      body.innerHTML = '<p>Votre panier est vide. Ajoutez un complément depuis le catalogue pour préparer votre commande WhatsApp.</p>';
    } else {
      const total = cart.reduce(function (sum, item) { return sum + (item.price * item.qty); }, 0);
      const summaryLines = cart.map(function (item) {
        return '- ' + item.name + ' (x' + item.qty + ') : ' + window.VitalStore.formatFCFA(item.price * item.qty);
      }).join('\n');
      const waMsg = 'Bonjour Vital Senior, je souhaite commander :\n' + summaryLines + '\nTotal : ' + window.VitalStore.formatFCFA(total) + '\nPouvez-vous me conseiller ?';
      const waUrl = window.VitalStore.buildWhatsAppUrl(store.settings, waMsg);

      body.innerHTML =
        cart.map(function (item, idx) {
          return (
            '<div class="cart-item">' +
              '<div><strong>' + escapeHtml(item.name) + '</strong><br><span style="font-size:0.88rem;color:var(--text-muted);">' + window.VitalStore.formatFCFA(item.price) + '</span></div>' +
              '<div class="qty-controls">' +
                '<button type="button" class="qty-btn js-qty" data-idx="' + idx + '" data-delta="-1" aria-label="Diminuer">−</button>' +
                '<strong>' + item.qty + '</strong>' +
                '<button type="button" class="qty-btn js-qty" data-idx="' + idx + '" data-delta="1" aria-label="Augmenter">+</button>' +
              '</div>' +
            '</div>'
          );
        }).join('') +
        '<div style="margin-top:16px;">' +
          '<p style="font-size:1.15rem;font-weight:800;color:var(--navy);">Total : ' + window.VitalStore.formatFCFA(total) + '</p>' +
          '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' + WA_ICON + '<span>Valider sur WhatsApp</span></a>' +
          '<span class="cta-helper">Vous serez redirigé vers WhatsApp pour finaliser avec un conseiller</span>' +
        '</div>';

      body.querySelectorAll('.js-qty').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const idx = Number(btn.getAttribute('data-idx'));
          const delta = Number(btn.getAttribute('data-delta'));
          cart[idx].qty += delta;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
          updateCartBadge();
          openCartModal();
        });
      });
    }
    document.getElementById('cart-modal').classList.add('is-open');
  }

  function renderTestimonials() {
    const wrap = document.getElementById('testimonials-list');
    if (!wrap) return;
    wrap.innerHTML = store.testimonials.map(function (t) {
      const initials = (t.name || 'VS').replace(/[^A-Za-zÀ-ÿ]/g, '').slice(0, 2).toUpperCase();
      return (
        '<article class="testimonial-card" style="color:var(--text-body);">' +
          '<div class="testimonial-header">' +
            '<div class="testimonial-avatar" aria-hidden="true">' + escapeHtml(initials) + '</div>' +
            '<div><strong>' + escapeHtml(t.name) + '</strong>' + (t.age ? ', ' + escapeHtml(t.age) : '') + '<br><span style="font-size:0.85rem;color:var(--text-muted);">' + escapeHtml(t.neighborhood) + '</span></div>' +
          '</div>' +
          '<p class="testimonial-quote">« ' + escapeHtml(t.text) + ' »</p>' +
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
      '<span class="offer-timer">' + escapeHtml(o.badge) + ' • Jusqu\'au ' + window.VitalStore.formatDateFR(o.endDate) + '</span>' +
      '<h2>Ce que vous recevez</h2>' +
      '<ul class="offer-checklist" style="color:rgba(255,255,255,0.95);">' +
        '<li><span>✔</span><span>Le produit adapté à votre problème</span></li>' +
        '<li><span>✔</span><span>Un conseil gratuit d\'un conseiller sur WhatsApp</span></li>' +
        '<li><span>✔</span><span>La date de péremption visible sur chaque produit</span></li>' +
        '<li><span>✔</span><span>La livraison à Cotonou et environs</span></li>' +
        '<li><span>✔</span><span>' + escapeHtml(o.title) + ' à ' + window.VitalStore.formatFCFA(o.promoPrice) + ' (au lieu de ' + window.VitalStore.formatFCFA(o.regularPrice) + ')</span></li>' +
      '</ul>' +
      '<a href="' + waUrl + '" target="_blank" rel="noopener" class="btn btn-whatsapp btn-full">' + WA_ICON + '<span>Commander sur WhatsApp</span></a>' +
      '<span class="cta-helper cta-helper--light">Vous serez redirigé vers WhatsApp pour finaliser avec un conseiller.</span>';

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
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  function setupModals() {
    document.getElementById('close-product-modal').addEventListener('click', function () {
      document.getElementById('product-modal').classList.remove('is-open');
    });
    document.getElementById('close-cart-modal').addEventListener('click', function () {
      document.getElementById('cart-modal').classList.remove('is-open');
    });
    document.getElementById('open-cart-btn').addEventListener('click', openCartModal);

    ['product-modal', 'cart-modal'].forEach(function (id) {
      document.getElementById(id).addEventListener('click', function (e) {
        if (e.target.id === id) e.target.classList.remove('is-open');
      });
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
  setupModals();
})();
