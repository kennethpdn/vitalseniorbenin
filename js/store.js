/**
 * Vital Senior Bénin — Shared Data Store (localStorage + Default Seed)
 * Permet à l'administration (admin.html) de mettre à jour le catalogue,
 * les dates de péremption, les offres, témoignages, FAQ et réglages WhatsApp.
 */

(function (global) {
  const STORAGE_KEY = 'vital_senior_benin_store_v1';

  const DEFAULT_STORE = {
    settings: {
      brandName: 'Vital Senior Bénin',
      whatsappNumber: '2290197000000', // Format international sans +
      phoneDisplay: '+229 01 97 00 00 00',
      defaultMessageTemplate: 'Bonjour Vital Senior, je souhaite commander {produit} à {prix} FCFA. Mon problème : {probleme}. Pouvez-vous me conseiller ?',
      freeShippingThreshold: 25000,
      deliveryZones: 'Cotonou, Abomey-Calavi, Porto-Novo, Ouidah, Parakou et tout le Bénin',
      clientCountText: '1 240+ clients accompagnés au Bénin',
      adminPassword: 'vital2026'
    },
    offer: {
      enabled: true,
      badge: 'Offre de lancement',
      title: 'Pack Énergie & Articulations 40+',
      description: 'Profitez de la livraison gratuite dès 25 000 FCFA d\'achat à Cotonou, Calavi et Porto-Novo, avec un suivi personnalisé offert sur WhatsApp.',
      promoPrice: 27500,
      regularPrice: 33000,
      startDate: '2026-12-01',
      endDate: '2026-12-31',
      ctaProduct: 'Pack Énergie & Articulations 40+'
    },
    categories: [
      'Tous',
      'Énergie',
      'Articulations',
      'Sommeil',
      'Vitalité masculine',
      'Bien-être féminin',
      'Mémoire et concentration'
    ],
    products: [
      {
        id: 'prod-magnesium-bisglycinate',
        name: 'Vitastrong Magnésium Bisglycinate',
        category: 'Énergie',
        shortBenefits: 'Énergie • Sérénité • Muscles',
        description: 'Formule haute absorption avec Vitamine B6 (450 mg de Magnésium par dose quotidienne, grand format 240 gélules). Idéal pour soutenir votre tonus et votre confort musculaire au quotidien.',
        usage: 'Prendre 2 à 3 gélules par jour avec un grand verre d\'eau, de préférence au cours du repas du soir.',
        composition: 'Magnésium Bisglycinate (450 mg), Vitamine B6, gélule végétale. Sans gluten, sans OGM, testé en laboratoire.',
        price: 18500,
        promoPrice: 15500,
        status: 'promotion', // disponible | rupture | promotion
        stock: 24,
        batchNumber: 'LOT-VSB-2611',
        expiryDate: '2027-08-15',
        hideAfterExpiry: true,
        image: 'assets/images/magnesium-bisglycinate.jpg'
      },
      {
        id: 'prod-complexe-articulations',
        name: 'Complexe Articulations Collagène + Curcuma',
        category: 'Articulations',
        shortBenefits: 'Souplesse • Mobilité • Confort',
        description: 'Association de collagène marin, curcuma concentré et vitamine C pour accompagner le confort des genoux, du dos et des articulations dès le réveil.',
        usage: 'Prendre 2 gélules le matin avec un verre d\'eau pendant le petit-déjeuner.',
        composition: 'Collagène hydrolysé (600 mg), Extrait de Curcuma (300 mg), Pipérine, Vitamine C.',
        price: 25000,
        promoPrice: null,
        status: 'disponible',
        stock: 16,
        batchNumber: 'LOT-ART-2609',
        expiryDate: '2027-05-20',
        hideAfterExpiry: true,
        image: 'assets/images/complexe-articulations.jpg'
      },
      {
        id: 'prod-sommeil-serenite',
        name: 'Nuit Paisible Mélisse & Passiflore',
        category: 'Sommeil',
        shortBenefits: 'Endormissement • Calme • Réveil frais',
        description: 'Complexe doux à base de plantes apaisantes pour favoriser un endormissement naturel et des nuits reposantes sans somnolence au réveil.',
        usage: 'Prendre 2 gélules 30 minutes avant le coucher avec une infusion ou de l\'eau.',
        composition: 'Extrait de Mélisse (250 mg), Passiflore (200 mg), Magnésium marin, Vitamine B1.',
        price: 14500,
        promoPrice: null,
        status: 'disponible',
        stock: 12,
        batchNumber: 'LOT-SOM-2604',
        expiryDate: '2027-01-25', // < 60 days from Dec 13, 2026 -> triggers admin alert!
        hideAfterExpiry: false,
        image: 'assets/images/complexe-articulations.jpg'
      },
      {
        id: 'prod-vitalite-masculine',
        name: 'Vitalité Homme 45+ Maca & Zinc',
        category: 'Vitalité masculine',
        shortBenefits: 'Endurance • Tonus • Confiance',
        description: 'Soutient naturellement l\'énergie physique, l\'endurance et l\'équilibre masculin après 40 ans grâce à la Maca, au Gingembre et au Zinc.',
        usage: 'Prendre 2 gélules le matin au petit-déjeuner en programme de 30 jours renouvelable.',
        composition: 'Extrait de Maca (500 mg), Gingembre, Zinc bisglycinate (15 mg), Vitamine D3.',
        price: 19500,
        promoPrice: 17500,
        status: 'promotion',
        stock: 18,
        batchNumber: 'LOT-HOM-2610',
        expiryDate: '2027-10-30',
        hideAfterExpiry: true,
        image: 'assets/images/magnesium-bisglycinate.jpg'
      },
      {
        id: 'prod-bien-etre-feminin',
        name: 'Équilibre Féminin 40+ Onagre & Sauge',
        category: 'Bien-être féminin',
        shortBenefits: 'Équilibre • Confort • Éclat',
        description: 'Formulé pour accompagner les femmes de 40 ans et plus au quotidien, favoriser le confort thermique et préserver l\'énergie.',
        usage: 'Prendre 2 capsules par jour au cours d\'un repas.',
        composition: 'Huile d\'Onagre vierge (500 mg), Extrait de Sauge, Vitamine E naturelle, Vitamine B6.',
        price: 18000,
        promoPrice: null,
        status: 'disponible',
        stock: 14,
        batchNumber: 'LOT-FEM-2608',
        expiryDate: '2027-06-15',
        hideAfterExpiry: true,
        image: 'assets/images/complexe-articulations.jpg'
      },
      {
        id: 'prod-memoire-concentration',
        name: 'Clarté & Mémoire Ginkgo + Oméga 3',
        category: 'Mémoire et concentration',
        shortBenefits: 'Attention • Mémoire • Vivacité',
        description: 'Aide à maintenir la concentration au travail, la vivacité d\'esprit et la mémoire au quotidien grâce au Ginkgo Biloba et aux acides gras essentiels.',
        usage: 'Prendre 1 capsule le matin et 1 capsule le midi avec un repas.',
        composition: 'Extrait de Ginkgo Biloba (120 mg), Oméga-3 EPA/DHA, Vitamine B12.',
        price: 21000,
        promoPrice: null,
        status: 'disponible',
        stock: 9,
        batchNumber: 'LOT-MEM-2607',
        expiryDate: '2027-09-10',
        hideAfterExpiry: true,
        image: 'assets/images/magnesium-bisglycinate.jpg'
      }
    ],
    testimonials: [
      {
        id: 'test-1',
        name: 'M. Koffi A.',
        age: '52 ans',
        neighborhood: 'Akpakpa, Cotonou',
        text: 'J\'avais toujours un coup de barre vers 16h. Le conseiller m\'a orienté vers le Magnésium Bisglycinate sur WhatsApp, livré le jour même. Je me sens beaucoup plus alerte pour mes activités.'
      },
      {
        id: 'test-2',
        name: 'Mme Mireille D.',
        age: '47 ans',
        neighborhood: 'Abomey-Calavi',
        text: 'Ce qui m\'a rassurée, c\'est de voir la date de péremption clairement et de payer seulement à la livraison. Le Complexe Articulations m\'aide vraiment à marcher plus confortablement le matin.'
      },
      {
        id: 'test-3',
        name: 'M. Théophile H.',
        age: '58 ans',
        neighborhood: 'Porto-Novo',
        text: 'Livraison rapide à Porto-Novo et conseils en Goun et en Français pour ma maman. Service sérieux et produits bien emballés.'
      }
    ],
    faqs: [
      {
        id: 'faq-1',
        question: 'Est-ce que c\'est sûr ?',
        answer: 'Nous vérifions chaque produit et sa date de péremption. Vous pouvez poser toutes vos questions gratuitement sur WhatsApp avant d\'acheter.'
      },
      {
        id: 'faq-2',
        question: 'Comment je paie ?',
        answer: 'Sur WhatsApp, un conseiller vous explique : paiement en espèces à la livraison ou par Mobile Money (MTN / Moov).'
      },
      {
        id: 'faq-3',
        question: 'Livrez-vous à Porto-Novo / Abomey-Calavi ?',
        answer: 'Oui, nous livrons à Cotonou, Abomey-Calavi, Porto-Novo et partout au Bénin. Écrivez-nous simplement votre quartier.'
      },
      {
        id: 'faq-4',
        question: 'Et si j\'ai déjà un traitement ?',
        answer: 'Parlez-en à votre médecin ou professionnel de santé avant de prendre un complément alimentaire.'
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = clone(DEFAULT_STORE);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
        return seeded;
      }
      const parsed = JSON.parse(raw);
      return {
        settings: Object.assign({}, DEFAULT_STORE.settings, parsed.settings || {}),
        offer: Object.assign({}, DEFAULT_STORE.offer, parsed.offer || {}),
        categories: Array.isArray(parsed.categories) ? parsed.categories : clone(DEFAULT_STORE.categories),
        products: Array.isArray(parsed.products) ? parsed.products : clone(DEFAULT_STORE.products),
        testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : clone(DEFAULT_STORE.testimonials),
        faqs: Array.isArray(parsed.faqs) ? parsed.faqs : clone(DEFAULT_STORE.faqs)
      };
    } catch (e) {
      return clone(DEFAULT_STORE);
    }
  }

  function saveStore(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function resetStore() {
    const seeded = clone(DEFAULT_STORE);
    saveStore(seeded);
    return seeded;
  }

  function formatFCFA(amount) {
    const n = Number(amount) || 0;
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' FCFA';
  }

  function daysUntilExpiry(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date(dateStr + 'T00:00:00');
    if (isNaN(exp.getTime())) return null;
    return Math.ceil((exp - today) / (1000 * 60 * 60 * 24));
  }

  function formatDateFR(dateStr) {
    if (!dateStr) return 'Non précisée';
    const d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  function buildWhatsAppUrl(settings, message) {
    const cleanPhone = String(settings.whatsappNumber || '').replace(/[^0-9]/g, '');
    return 'https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent(message);
  }

  function formatOrderMessage(settings, productName, quantity, unitPrice, problemLabel) {
    const total = (Number(unitPrice) || 0) * (Number(quantity) || 1);
    const template = settings.defaultMessageTemplate || DEFAULT_STORE.settings.defaultMessageTemplate;
    return template
      .replace('{produit}', productName)
      .replace('{quantite}', String(quantity))
      .replace('{prix}', total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' '))
      .replace('{probleme}', problemLabel || 'bien-être général');
  }

  global.VitalStore = {
    STORAGE_KEY,
    DEFAULT_STORE,
    loadStore,
    saveStore,
    resetStore,
    formatFCFA,
    daysUntilExpiry,
    formatDateFR,
    buildWhatsAppUrl,
    formatOrderMessage
  };
})(window);
