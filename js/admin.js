/**
 * Vital Senior Bénin — Logique Administration (admin.html)
 */

(function () {
  const AUTH_KEY = 'vsb_admin_authed';
  let store = window.VitalStore.loadStore();

  const loginSection = document.getElementById('login-section');
  const dashboardSection = document.getElementById('dashboard-section');
  const logoutBtn = document.getElementById('logout-btn');

  function showToast(msg) {
    const toast = document.getElementById('save-toast');
    toast.textContent = msg || 'Modifications enregistrées et publiées sur la boutique.';
    toast.classList.remove('hidden');
    setTimeout(function () { toast.classList.add('hidden'); }, 3000);
  }

  function checkAuth() {
    if (sessionStorage.getItem(AUTH_KEY) === '1') {
      loginSection.classList.add('hidden');
      dashboardSection.classList.remove('hidden');
      logoutBtn.classList.remove('hidden');
      renderAll();
    } else {
      loginSection.classList.remove('hidden');
      dashboardSection.classList.add('hidden');
      logoutBtn.classList.add('hidden');
    }
  }

  document.getElementById('login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const pwd = document.getElementById('admin-password-input').value;
    if (pwd === store.settings.adminPassword) {
      sessionStorage.setItem(AUTH_KEY, '1');
      document.getElementById('login-error').classList.add('hidden');
      checkAuth();
    } else {
      document.getElementById('login-error').classList.remove('hidden');
    }
  });

  logoutBtn.addEventListener('click', function () {
    sessionStorage.removeItem(AUTH_KEY);
    checkAuth();
  });

  // Tabs
  document.querySelectorAll('.admin-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.admin-tab').forEach(function (t) { t.classList.remove('is-active'); });
      document.querySelectorAll('.tab-panel').forEach(function (p) { p.classList.add('hidden'); });
      tab.classList.add('is-active');
      document.getElementById('tab-' + tab.getAttribute('data-tab')).classList.remove('hidden');
    });
  });

  function renderExpiryAlerts() {
    const container = document.getElementById('expiry-alerts');
    const expiring = [];
    const expired = [];

    store.products.forEach(function (p) {
      const days = window.VitalStore.daysUntilExpiry(p.expiryDate);
      if (days === null) return;
      if (days < 0) expired.push(p.name + ' (' + p.batchNumber + ')');
      else if (days <= 60) expiring.push(p.name + ' — ' + days + ' j (' + p.batchNumber + ')');
    });

    let html = '';
    if (expired.length > 0) {
      html += '<div class="alert-banner alert-danger">Produits expirés : ' + escapeHtml(expired.join(', ')) + '</div>';
    }
    if (expiring.length > 0) {
      html += '<div class="alert-banner alert-warning">Alerte péremption (&lt; 60 jours) : ' + escapeHtml(expiring.join(' | ')) + '</div>';
    }
    container.innerHTML = html;
  }

  function renderCategorySelect() {
    const select = document.getElementById('prod-category');
    select.innerHTML = store.categories
      .filter(function (c) { return c !== 'Tous'; })
      .map(function (c) { return '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>'; })
      .join('');
  }

  function renderProductsList() {
    document.getElementById('prod-count').textContent = String(store.products.length);
    const list = document.getElementById('admin-products-list');
    list.innerHTML = store.products.map(function (p) {
      const days = window.VitalStore.daysUntilExpiry(p.expiryDate);
      let cls = 'admin-item';
      let expiryBadge = 'Péremption : ' + window.VitalStore.formatDateFR(p.expiryDate);
      if (days !== null && days < 0) {
        cls += ' admin-item--expired';
        expiryBadge += ' (EXPIRÉ)';
      } else if (days !== null && days <= 60) {
        cls += ' admin-item--expiring';
        expiryBadge += ' (Expire dans ' + days + ' j)';
      }

      return (
        '<div class="' + cls + '">' +
          '<div>' +
            '<strong>' + escapeHtml(p.name) + '</strong> • <span style="font-size:0.85rem;">' + escapeHtml(p.category) + '</span><br>' +
            '<span style="font-size:0.86rem;color:var(--text-muted);">' +
              window.VitalStore.formatFCFA(p.price) +
              (p.promoPrice ? ' (Promo : ' + window.VitalStore.formatFCFA(p.promoPrice) + ')' : '') +
              ' • Stock : ' + p.stock + ' • Statut : ' + escapeHtml(p.status) +
            '</span><br>' +
            '<span style="font-size:0.84rem;font-weight:700;">Lot : ' + escapeHtml(p.batchNumber || '—') + ' • ' + expiryBadge + '</span>' +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-outline btn-sm js-edit-prod" data-id="' + escapeHtml(p.id) + '">Modifier</button>' +
            '<button type="button" class="btn btn-danger btn-sm js-del-prod" data-id="' + escapeHtml(p.id) + '">Supprimer</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    list.querySelectorAll('.js-edit-prod').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const p = store.products.find(function (item) { return item.id === btn.getAttribute('data-id'); });
        if (!p) return;
        document.getElementById('product-form-title').textContent = 'Modifier : ' + p.name;
        document.getElementById('prod-id').value = p.id;
        document.getElementById('prod-name').value = p.name;
        document.getElementById('prod-category').value = p.category;
        document.getElementById('prod-benefits').value = p.shortBenefits;
        document.getElementById('prod-image').value = p.image || '';
        document.getElementById('prod-description').value = p.description;
        document.getElementById('prod-usage').value = p.usage || '';
        document.getElementById('prod-composition').value = p.composition || '';
        document.getElementById('prod-price').value = p.price;
        document.getElementById('prod-promo-price').value = p.promoPrice || '';
        document.getElementById('prod-status').value = p.status;
        document.getElementById('prod-stock').value = p.stock;
        document.getElementById('prod-batch').value = p.batchNumber || '';
        document.getElementById('prod-expiry').value = p.expiryDate || '';
        document.getElementById('prod-hide-expiry').checked = Boolean(p.hideAfterExpiry);
        document.getElementById('cancel-prod-edit').classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    list.querySelectorAll('.js-del-prod').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-id');
        store.products = store.products.filter(function (p) { return p.id !== id; });
        window.VitalStore.saveStore(store);
        renderAll();
        showToast('Produit supprimé.');
      });
    });
  }

  document.getElementById('cancel-prod-edit').addEventListener('click', resetProductForm);

  function resetProductForm() {
    document.getElementById('product-form').reset();
    document.getElementById('prod-id').value = '';
    document.getElementById('prod-image').value = 'assets/images/complexe-articulations.jpg';
    document.getElementById('product-form-title').textContent = 'Ajouter un produit';
    document.getElementById('cancel-prod-edit').classList.add('hidden');
  }

  document.getElementById('product-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = document.getElementById('prod-id').value || ('prod-' + Date.now());
    const promoVal = document.getElementById('prod-promo-price').value;
    const item = {
      id: id,
      name: document.getElementById('prod-name').value.trim(),
      category: document.getElementById('prod-category').value,
      shortBenefits: document.getElementById('prod-benefits').value.trim(),
      image: document.getElementById('prod-image').value.trim() || 'assets/images/complexe-articulations.jpg',
      description: document.getElementById('prod-description').value.trim(),
      usage: document.getElementById('prod-usage').value.trim(),
      composition: document.getElementById('prod-composition').value.trim(),
      price: Number(document.getElementById('prod-price').value),
      promoPrice: promoVal ? Number(promoVal) : null,
      status: document.getElementById('prod-status').value,
      stock: Number(document.getElementById('prod-stock').value),
      batchNumber: document.getElementById('prod-batch').value.trim(),
      expiryDate: document.getElementById('prod-expiry').value,
      hideAfterExpiry: document.getElementById('prod-hide-expiry').checked
    };

    const idx = store.products.findIndex(function (p) { return p.id === id; });
    if (idx >= 0) store.products[idx] = item;
    else store.products.unshift(item);

    window.VitalStore.saveStore(store);
    resetProductForm();
    renderAll();
    showToast('Produit enregistré.');
  });

  // Offer
  function renderOfferForm() {
    const o = store.offer;
    document.getElementById('offer-enabled').checked = Boolean(o.enabled);
    document.getElementById('offer-badge').value = o.badge || '';
    document.getElementById('offer-title').value = o.title || '';
    document.getElementById('offer-desc').value = o.description || '';
    document.getElementById('offer-regular').value = o.regularPrice || 0;
    document.getElementById('offer-promo').value = o.promoPrice || 0;
    document.getElementById('offer-start').value = o.startDate || '';
    document.getElementById('offer-end').value = o.endDate || '';
  }

  document.getElementById('offer-form').addEventListener('submit', function (e) {
    e.preventDefault();
    store.offer = {
      enabled: document.getElementById('offer-enabled').checked,
      badge: document.getElementById('offer-badge').value.trim(),
      title: document.getElementById('offer-title').value.trim(),
      description: document.getElementById('offer-desc').value.trim(),
      regularPrice: Number(document.getElementById('offer-regular').value),
      promoPrice: Number(document.getElementById('offer-promo').value),
      startDate: document.getElementById('offer-start').value,
      endDate: document.getElementById('offer-end').value,
      ctaProduct: document.getElementById('offer-title').value.trim()
    };
    window.VitalStore.saveStore(store);
    showToast('Offre mise à jour.');
  });

  // Testimonials
  function renderTestimonialsList() {
    const list = document.getElementById('admin-testimonials-list');
    list.innerHTML = store.testimonials.map(function (t) {
      return (
        '<div class="admin-item">' +
          '<div style="flex:1;"><strong>' + escapeHtml(t.name) + '</strong> (' + escapeHtml(t.neighborhood) + ')<br><span style="font-size:0.88rem;">« ' + escapeHtml(t.text) + ' »</span></div>' +
          '<button type="button" class="btn btn-danger btn-sm js-del-test" data-id="' + escapeHtml(t.id) + '">Supprimer</button>' +
        '</div>'
      );
    }).join('');
    list.querySelectorAll('.js-del-test').forEach(function (btn) {
      btn.addEventListener('click', function () {
        store.testimonials = store.testimonials.filter(function (t) { return t.id !== btn.getAttribute('data-id'); });
        window.VitalStore.saveStore(store);
        renderTestimonialsList();
        showToast('Témoignage supprimé.');
      });
    });
  }

  document.getElementById('testimonial-form').addEventListener('submit', function (e) {
    e.preventDefault();
    store.testimonials.unshift({
      id: 'test-' + Date.now(),
      name: document.getElementById('test-name').value.trim(),
      age: document.getElementById('test-age').value.trim(),
      neighborhood: document.getElementById('test-neighborhood').value.trim(),
      text: document.getElementById('test-text').value.trim()
    });
    window.VitalStore.saveStore(store);
    e.target.reset();
    renderTestimonialsList();
    showToast('Témoignage ajouté.');
  });

  // FAQs
  function renderFaqsList() {
    const list = document.getElementById('admin-faqs-list');
    list.innerHTML = store.faqs.map(function (f) {
      return (
        '<div class="admin-item">' +
          '<div style="flex:1;"><strong>' + escapeHtml(f.question) + '</strong><br><span style="font-size:0.88rem;">' + escapeHtml(f.answer) + '</span></div>' +
          '<button type="button" class="btn btn-danger btn-sm js-del-faq" data-id="' + escapeHtml(f.id) + '">Supprimer</button>' +
        '</div>'
      );
    }).join('');
    list.querySelectorAll('.js-del-faq').forEach(function (btn) {
      btn.addEventListener('click', function () {
        store.faqs = store.faqs.filter(function (f) { return f.id !== btn.getAttribute('data-id'); });
        window.VitalStore.saveStore(store);
        renderFaqsList();
        showToast('Question supprimée.');
      });
    });
  }

  document.getElementById('faq-form').addEventListener('submit', function (e) {
    e.preventDefault();
    store.faqs.push({
      id: 'faq-' + Date.now(),
      question: document.getElementById('faq-q').value.trim(),
      answer: document.getElementById('faq-a').value.trim()
    });
    window.VitalStore.saveStore(store);
    e.target.reset();
    renderFaqsList();
    showToast('Question FAQ ajoutée.');
  });

  // Settings
  function renderSettingsForm() {
    const s = store.settings;
    document.getElementById('set-wa-number').value = s.whatsappNumber || '';
    document.getElementById('set-phone-display').value = s.phoneDisplay || '';
    document.getElementById('set-wa-template').value = s.defaultMessageTemplate || '';
    document.getElementById('set-free-shipping').value = s.freeShippingThreshold || 25000;
    document.getElementById('set-clients-text').value = s.clientCountText || '';
    document.getElementById('set-zones').value = s.deliveryZones || '';
    document.getElementById('set-password').value = s.adminPassword || 'vital2026';
  }

  document.getElementById('settings-form').addEventListener('submit', function (e) {
    e.preventDefault();
    store.settings.whatsappNumber = document.getElementById('set-wa-number').value.replace(/[^0-9]/g, '');
    store.settings.phoneDisplay = document.getElementById('set-phone-display').value.trim();
    store.settings.defaultMessageTemplate = document.getElementById('set-wa-template').value.trim();
    store.settings.freeShippingThreshold = Number(document.getElementById('set-free-shipping').value);
    store.settings.clientCountText = document.getElementById('set-clients-text').value.trim();
    store.settings.deliveryZones = document.getElementById('set-zones').value.trim();
    store.settings.adminPassword = document.getElementById('set-password').value.trim() || 'vital2026';
    window.VitalStore.saveStore(store);
    showToast('Réglages WhatsApp & Boutique enregistrés.');
  });

  document.getElementById('export-json-btn').addEventListener('click', function () {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vital-senior-benin-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('reset-store-btn').addEventListener('click', function () {
    if (confirm('Réinitialiser toutes les données avec les valeurs par défaut ?')) {
      store = window.VitalStore.resetStore();
      renderAll();
      showToast('Données réinitialisées.');
    }
  });

  function renderAll() {
    renderExpiryAlerts();
    renderCategorySelect();
    renderProductsList();
    renderOfferForm();
    renderTestimonialsList();
    renderFaqsList();
    renderSettingsForm();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  checkAuth();
})();
