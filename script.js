(() => {
  'use strict';

  const ICONS = {
    bottle: '<path d="M10 2h4v3l2 4v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9l2-4V2z"/><path d="M8 13h8"/>',
    cake: '<path d="M4 14h16v6H4z"/><path d="M4 14c0-2 2-3 4-3s4 1 4 3c0-2 2-3 4-3s4 1 4 3"/><path d="M12 7v4"/><circle cx="12" cy="5" r="1.5"/>',
    nuts: '<path d="M12 3c4 4 6 7 6 11a6 6 0 0 1-12 0c0-4 2-7 6-11z"/>',
    bar: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M12 5v14M4 12h16"/>',
    beans: '<ellipse cx="9.5" cy="12" rx="4.5" ry="6.5"/><ellipse cx="16.5" cy="13" rx="3.5" ry="5"/>',
    citrus: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4"/>',
    apple: '<path d="M12 6c-3.5 0-6 2.7-6 6.4 0 4.3 2.8 7.6 5 7.6.7 0 1.3-.3 1.7-.3s1 .3 1.7.3c2.2 0 4.6-3.3 4.6-7.6 0-3.7-2.5-6.4-6-6.4z"/><path d="M12 6c0-2.2 1.5-3.8 3.5-4"/>',
    banana: '<path d="M5 17c7 0 12-5 14-12-2 8-7 14-15 14l1-2z"/>',
    tomato: '<circle cx="12" cy="13" r="7.5"/><path d="M12 5.5V3M9.5 5.5l2.5 2 2.5-2"/>',
    leaf: '<path d="M5 19C5 9 12 4 20 4c0 8-5 15-15 15z"/><path d="M5 19l9-9"/>',
    potato: '<ellipse cx="12" cy="12" rx="8" ry="6" transform="rotate(-18 12 12)"/><circle cx="9.5" cy="11" r="0.8"/><circle cx="14.5" cy="13" r="0.8"/>',
    cheese: '<path d="M3 18L19 6l2 12H3z"/><circle cx="13" cy="14" r="1.2"/><circle cx="17" cy="13" r="1"/>',
    milk: '<path d="M8 2h8l2 5v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7l2-5z"/><path d="M6 12h12"/>',
    egg: '<path d="M12 3c4.5 0 7.5 5.8 7.5 10.5a7.5 7.5 0 0 1-15 0C4.5 8.8 7.5 3 12 3z"/>',
    meat: '<path d="M6 18c-2-2-2-5 0-7l6-6c2-2 5-2 7 0s2 5 0 7l-6 6c-2 2-5 2-7 0z"/><circle cx="15" cy="9" r="1.5"/>',
    fish: '<path d="M3 12s3.5-5.5 9.5-5.5S21 12 21 12s-2.5 5.5-8.5 5.5S3 12 3 12z"/><circle cx="16.5" cy="11" r="1"/>',
    bread: '<path d="M4 12a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v6H4v-6z"/>',
    pasta: '<path d="M5 12h14M7 8v8M11 8v8M15 8v8M19 8v8"/>',
    jar: '<rect x="6" y="7" width="12" height="14" rx="2"/><rect x="8" y="3" width="8" height="4" rx="1"/><path d="M6 13h12"/>',
    coffee: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M17 11h2a2.5 2.5 0 0 1 0 5h-2"/>',
    grain: '<path d="M12 21V4M8 9l4 3 4-3M8 14l4 3 4-3"/>',
    cookie: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="14.5" cy="9.5" r="1"/><circle cx="12.5" cy="15" r="1"/>',
    drop: '<path d="M12 3c4.5 5.2 7 8.5 7 11.5a7 7 0 0 1-14 0C5 11.5 7.5 8.2 12 3z"/>',
    cup: '<path d="M5 5h14l-1.5 15h-11L5 5z"/><path d="M12 2v3"/>',
    wine: '<path d="M8 3h8v4a4 4 0 0 1-8 0V3z"/><path d="M12 11v9M8 20h8"/>',
    roll: '<ellipse cx="9" cy="12" rx="4" ry="7"/><path d="M9 5h9c2.2 0 4 3.1 4 7s-1.8 7-4 7H9"/><circle cx="9" cy="12" r="1.3"/>',
    soap: '<rect x="8" y="8" width="8" height="13" rx="2"/><path d="M10 8V5h4l3 2"/>',
    washer: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="14" r="4.5"/><circle cx="8" cy="6.5" r="0.8"/><circle cx="11" cy="6.5" r="0.8"/>',
    brush: '<path d="M4 18h10l6-6-3-3-6 6v3"/><path d="M14 6l4 4"/>',
    sponge: '<rect x="3" y="6" width="18" height="12" rx="4"/><circle cx="8" cy="11" r="0.8"/><circle cx="14" cy="14" r="0.8"/><circle cx="16" cy="10" r="0.8"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',
    shield: '<path d="M12 3l8 4v6c0 5-3.4 8.2-8 9-4.6-.8-8-4-8-9V7l8-4z"/><path d="M12 8v8M8 12h8"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    paw: '<circle cx="12" cy="15" r="4"/><circle cx="7.5" cy="10.5" r="1.6"/><circle cx="16.5" cy="10.5" r="1.6"/><circle cx="10" cy="7.5" r="1.5"/><circle cx="14" cy="7.5" r="1.5"/>'
  };

  const iconSvg = (key, cls = '') =>
    `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[key] || ICONS.jar}</svg>`;

  const reparti = {
    'Feste': 'bottle Spumante 750 ml,2.99,4.49;cake Panettone 1 kg,4.99,7.99;cake Pandoro 750 g,3.99,6.49;nuts Frutta secca 500 g,3.49,4.99;bar Torrone 200 g,2.49,3.79;beans Lenticchie 500 g,1.29,1.89',
    'Frutta e verdura': 'citrus Arance 2 kg,2.29,3.20;apple Mele 1 kg,1.79,0;banana Banane 1 kg,1.49,0;tomato Pomodori 1 kg,1.49,2.30;leaf Insalata 200 g,0.99,0;potato Patate 2 kg,2.19,2.90',
    'Banco fresco': 'cheese Mozzarella 250 g,1.99,2.79;milk Latte 1 l,1.35,0;egg Uova x6,1.79,0;meat Macinato 500 g,4.49,5.90;fish Salmone 200 g,3.99,5.49;bread Pane 1 kg,3.20,0',
    'Dispensa': 'pasta Pasta 500 g,0.69,1.09;jar Passata 700 g,0.89,1.29;bottle Olio extravergine 1 l,6.49,8.99;coffee Caffè 2x250 g,3.99,5.79;grain Riso 1 kg,2.19,0;cookie Biscotti 700 g,1.99,2.69',
    'Bevande': 'drop Acqua 6x1.5 l,1.74,0;cup Succo 1 l,1.09,1.59;cup Bibita 1.5 l,1.19,0;wine Vino 750 ml,3.49,4.99',
    'Casa e persona': 'roll Carta igienica x8,2.79,3.99;soap Detersivo piatti 1 l,1.19,1.79;washer Detersivo lavatrice 30 lavaggi,4.99,8.49;brush Dentifricio 100 ml,1.49,2.29;soap Sapone 500 ml,1.15,0;sponge Spugne x3,0.99,0'
  };

  const prodotti = Object.entries(reparti).flatMap(([cat, riga]) =>
    riga.split(';').map((voce, idx) => {
      const [testo, prezzo, prima] = voce.split(',');
      const i = testo.indexOf(' ');
      return {
        id: `${cat}-${idx}`,
        cat,
        iconKey: testo.slice(0, i),
        nome: testo.slice(i + 1),
        prezzo: Number(prezzo),
        prima: Number(prima)
      };
    })
  );

  const marchioConvi = [
    { id: 'pl-1', iconKey: 'pasta', nome: 'Convì Selezione Pasta 500 g', prezzo: 0.79, prima: 0 },
    { id: 'pl-2', iconKey: 'bottle', nome: 'Convì Olio EVO 100% Italiano 1 l', prezzo: 6.89, prima: 8.49 },
    { id: 'pl-3', iconKey: 'coffee', nome: 'Convì Miscela Bar 250 g', prezzo: 2.19, prima: 2.79 },
    { id: 'pl-4', iconKey: 'cookie', nome: 'Convì Frollini al Burro 500 g', prezzo: 1.59, prima: 0 }
  ];

  const lineeSpeciali = {
    NaturalBIO: [
      { id: 'bio-1', iconKey: 'leaf', nome: 'Bio Spinaci Novelli 250 g', prezzo: 1.49, prima: 1.99 },
      { id: 'bio-2', iconKey: 'grain', nome: 'Bio Riso Integrale 1 kg', prezzo: 2.39, prima: 0 },
      { id: 'bio-3', iconKey: 'jar', nome: 'Bio Miele Millefiori 400 g', prezzo: 4.59, prima: 5.89 }
    ],
    BabyCure: [
      { id: 'baby-1', iconKey: 'heart', nome: 'Salviettine Delicate x72', prezzo: 1.89, prima: 2.49 },
      { id: 'baby-2', iconKey: 'milk', nome: 'Crema Lenitiva Cambio 100 ml', prezzo: 3.99, prima: 4.99 },
      { id: 'baby-3', iconKey: 'apple', nome: 'Omogeneizzato Mela Bio x2', prezzo: 1.59, prima: 0 }
    ],
    PetLovers: [
      { id: 'pet-1', iconKey: 'paw', nome: 'Croccantini Manzo Cane 3 kg', prezzo: 7.49, prima: 9.99 },
      { id: 'pet-2', iconKey: 'fish', nome: 'Bocconcini Salmone Gatto x6', prezzo: 3.29, prima: 4.19 },
      { id: 'pet-3', iconKey: 'bone', nome: 'Snack Dentali Naturali', prezzo: 2.19, prima: 0 }
    ]
  };

  const parafarmacia = [
    { id: 'para-1', iconKey: 'shield', nome: 'Vitamina C + Zinco 30 cpr', prezzo: 7.90, prima: 10.50 },
    { id: 'para-2', iconKey: 'drop', nome: 'Soluzione Fisiologica Sterile x20', prezzo: 3.40, prima: 0 },
    { id: 'para-3', iconKey: 'soap', nome: 'Detergente Intimo pH 4.5 250 ml', prezzo: 4.80, prima: 6.20 },
    { id: 'para-4', iconKey: 'brush', nome: 'Collutorio Protettivo 500 ml', prezzo: 3.95, prima: 4.90 }
  ];

  const catalogoExtra = [...marchioConvi, ...Object.values(lineeSpeciali).flat(), ...parafarmacia];
  const productIndex = new Map([...prodotti, ...catalogoExtra].map(p => [p.id, p]));

  const avvisi = [
    {
      id: 'avv-1',
      tipo: 'warn',
      badge: 'Richiamo precauzionale',
      data: '22 Dicembre 2026',
      lotto: 'Lotto L26-180A • Scad. 04/2027',
      titolo: 'Snack salati croccanti 180 g',
      testo: 'Possibile presenza di allergene non dichiarato in etichetta. Non consumare il prodotto e riportarlo in qualsiasi punto vendita Convì per il rimborso immediato senza scontrino.'
    },
    {
      id: 'avv-2',
      tipo: 'info',
      badge: 'Aggiornamento etichetta',
      data: '18 Dicembre 2026',
      lotto: 'Tutti i lotti • Da Gennaio 2027',
      titolo: 'Acqua oligominerale Convì 1,5 l',
      testo: 'Aggiornamento grafico dell’etichetta con indicazione più chiara del residuo fisso e conferma del tappo solidale ancorato al collo della bottiglia.'
    }
  ];

  const negozi = [
    ['Convì Napoli', 'Via Esempio 1, Napoli'],
    ['Convì Caserta', 'Via Esempio 2, Caserta'],
    ['Convì Avellino', 'Via Esempio 3, Avellino'],
    ['Convì Benevento', 'Via Esempio 4, Benevento']
  ];

  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const euro = n => '€ ' + n.toFixed(2).replace('.', ',');
  const sconto = p => Math.round((1 - p.prezzo / p.prima) * 100);

  const btnTimers = new WeakMap();
  function flashAdded(btn, defaultLabel) {
    clearTimeout(btnTimers.get(btn));
    btn.classList.remove('added');
    void btn.offsetWidth;
    btn.classList.add('added');
    btn.textContent = '✓ Aggiunto';
    btnTimers.set(btn, setTimeout(() => {
      btn.classList.remove('added');
      btn.textContent = defaultLabel;
    }, 900));
  }

  // --- Marquee ---
  const marqueeItems = [
    ['citrus', 'Frutta e verdura'],
    ['leaf', 'NaturalBIO'],
    ['heart', 'BabyCure'],
    ['paw', 'PetLovers'],
    ['shield', 'Parafarmacia Convì'],
    ['snow', 'Surgelati']
  ];
  const marqueeHtml = `<div class="marquee-item">${
    marqueeItems.map(([k, label]) => `<span>${iconSvg(k, 'ui-icon')}${label}</span>`).join('')
  }</div>`;
  $('#marquee-track-a').innerHTML = marqueeHtml;
  $('#marquee-track-b').innerHTML = marqueeHtml;

  // --- Navigazione One-Page con Scroll Spy ---
  const navLinks = [...$$('nav a')];
  const sections = [...$$('main > section[id]:not(#fidelity-card-section)')];

  function setActiveLink(id) {
    navLinks.forEach(a =>
      a.hash === '#' + id
        ? a.setAttribute('aria-current', 'page')
        : a.removeAttribute('aria-current')
    );
  }

  navLinks.forEach(a => {
    a.addEventListener('click', () => {
      $('#nav').classList.remove('open');
      $('#menu').setAttribute('aria-expanded', 'false');
    });
  });

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveLink(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0.1, 0.25, 0.5] });
    sections.forEach(sec => spy.observe(sec));

    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    $$('.reveal').forEach(el => revealObs.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('is-visible'));
  }

  setActiveLink(location.hash.slice(1) || 'home');

  $('#menu').addEventListener('click', e => {
    const open = $('#nav').classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });

  // --- Sezione Fidelity Card dedicata ---
  const fidelitySection = $('#fidelity-card-section');
  const fidelityTrigger = $('#fidelity-trigger');
  const fidelityClose = $('#fidelity-close');

  function toggleFidelitySection(forceOpen) {
    if (!fidelitySection || !fidelityTrigger) return;
    const nextOpen = typeof forceOpen === 'boolean' ? forceOpen : fidelitySection.hidden;
    fidelitySection.hidden = !nextOpen;
    fidelityTrigger.setAttribute('aria-expanded', String(nextOpen));
    if (nextOpen) {
      fidelitySection.classList.add('is-visible');
      fidelitySection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  fidelityTrigger.addEventListener('click', () => toggleFidelitySection(true));
  if (fidelityClose) fidelityClose.addEventListener('click', () => toggleFidelitySection(false));

  // --- Lista della spesa (localStorage) ---
  const STORAGE_KEY = 'convi_lista_spesa_v2';
  let state = { lista: [], bonus: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.lista)) state = saved;
  } catch {
    state = { lista: [], bonus: 0 };
  }

  function salvaLista() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function aggiungiProdotto(id) {
    const prod = productIndex.get(id);
    if (!prod) return;
    const item = state.lista.find(x => x.id === id);
    if (item) item.qty += 1;
    else state.lista.push({ id: prod.id, iconKey: prod.iconKey, nome: prod.nome, prezzo: prod.prezzo, qty: 1 });
    salvaLista();
    renderLista();
  }

  function modificaQty(id, delta) {
    const item = state.lista.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.lista = state.lista.filter(x => x.id !== id);
    if (!state.lista.length) state.bonus = 0;
    salvaLista();
    renderLista();
  }

  function renderLista() {
    const { lista, bonus } = state;
    const totalePezzi = lista.reduce((s, x) => s + x.qty, 0);
    const lordo = lista.reduce((s, x) => s + x.prezzo * x.qty, 0);
    const scontoAttivo = lista.length ? Math.min(bonus, lordo) : 0;
    const totaleEuro = Math.max(0, lordo - scontoAttivo);

    $('#cart-count').textContent = totalePezzi;
    $('#cart-discount-row').hidden = scontoAttivo <= 0;
    $('#cart-discount').textContent = '- ' + euro(scontoAttivo);
    $('#cart-total').textContent = euro(totaleEuro);
    $('#cart-empty').hidden = lista.length > 0;
    $('#cart-clear').disabled = lista.length === 0;
    $('#cart-copy').disabled = lista.length === 0;

    $('#cart-items').innerHTML = lista.map(x => `
      <li class="cart-item">
        <div class="cart-item-info">
          <span class="cart-item-icon">${iconSvg(x.iconKey)}</span>
          <div>
            <strong>${x.nome}</strong><br>
            <span>${euro(x.prezzo * x.qty)}</span>
          </div>
        </div>
        <div class="qty-controls">
          <button type="button" data-action="dec" data-id="${x.id}" aria-label="Rimuovi un ${x.nome}">−</button>
          <span aria-live="polite">${x.qty}</span>
          <button type="button" data-action="inc" data-id="${x.id}" aria-label="Aggiungi un ${x.nome}">+</button>
        </div>
      </li>
    `).join('');
  }

  const drawer = $('#cart-drawer');
  const backdrop = $('#backdrop');
  const cartToggle = $('#cart-toggle');
  let lastFocused = null;

  function toggleCart(open) {
    if (open) lastFocused = document.activeElement;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    cartToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('drawer-open', open);
    backdrop.hidden = !open;
    if (open) $('#cart-close').focus({ preventScroll: true });
    else (lastFocused || cartToggle).focus({ preventScroll: true });
  }

  cartToggle.addEventListener('click', () => toggleCart(true));
  $('#cart-close').addEventListener('click', () => toggleCart(false));
  backdrop.addEventListener('click', () => toggleCart(false));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) toggleCart(false);
  });

  $('#cart-items').addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    modificaQty(btn.dataset.id, btn.dataset.action === 'inc' ? 1 : -1);
  });

  $('#cart-copy').addEventListener('click', async e => {
    if (!state.lista.length) return;
    const lines = [
      'Lista della spesa Convì (Fidelity Card):',
      ...state.lista.map(x => `- ${x.qty}x ${x.nome} (${euro(x.prezzo * x.qty)})`),
      ...(state.bonus ? [`Bonus Gratta & Vinci: -${euro(state.bonus)}`] : []),
      `Totale stimato: ${$('#cart-total').textContent}`
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      e.currentTarget.textContent = '✓ Lista copiata';
    } catch {
      e.currentTarget.textContent = 'Copia non riuscita';
    }
    setTimeout(() => { e.currentTarget.textContent = 'Copia lista'; }, 1400);
  });

  $('#cart-clear').addEventListener('click', () => {
    state = { lista: [], bonus: 0 };
    salvaLista();
    renderLista();
  });

  renderLista();

  // --- Helper griglia prodotti ---
  const cardProductHtml = (p, tag = '') => `
    <article class="product">
      ${tag ? `<span class="product-tag">${tag}</span>` : ''}
      <span class="product-icon">${iconSvg(p.iconKey)}</span>
      <strong>${p.nome}</strong>
      <div class="price-wrap">
        <span class="cost">${euro(p.prezzo)}</span>
        ${p.prima ? `<span class="discount-pill">-${sconto(p)}%</span><s>${euro(p.prima)}</s>` : ''}
      </div>
      <button class="add-btn" type="button" data-add="${p.id}">+ Aggiungi</button>
    </article>
  `;

  function wireAddButtons(container) {
    container.addEventListener('click', e => {
      const btn = e.target.closest('button[data-add]');
      if (!btn) return;
      aggiungiProdotto(btn.dataset.add);
      flashAdded(btn, '+ Aggiungi');
    });
  }

  // --- Catalogo principale ---
  let reparto = 'Tutti';
  function renderCatalogo() {
    const q = $('#cerca').value.trim().toLowerCase();
    const soloOfferte = $('#solo-offerte').checked;
    const filtrati = prodotti.filter(p =>
      (reparto === 'Tutti' || p.cat === reparto) &&
      (!soloOfferte || p.prima > 0) &&
      p.nome.toLowerCase().includes(q)
    );
    $('#catalogo-meta').textContent = `${filtrati.length} prodott${filtrati.length === 1 ? 'o' : 'i'} visualizzat${filtrati.length === 1 ? 'o' : 'i'}`;
    $('#catalogo').innerHTML = filtrati.map(p => cardProductHtml(p)).join('');
    $('#vuoto').hidden = filtrati.length > 0;
  }

  $('#reparti').innerHTML = ['Tutti', ...Object.keys(reparti)]
    .map(r => `<button type="button" aria-pressed="${r === reparto}">${r}</button>`).join('');

  $('#reparti').addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    reparto = btn.textContent;
    $$('#reparti button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    renderCatalogo();
  });

  $('#cerca').addEventListener('input', renderCatalogo);
  $('#solo-offerte').addEventListener('change', renderCatalogo);
  wireAddButtons($('#catalogo'));
  renderCatalogo();

  // --- Marchio Convì & Parafarmacia ---
  $('#brand-grid').innerHTML = marchioConvi.map(p => cardProductHtml(p, 'Marchio Convì')).join('');
  wireAddButtons($('#brand-grid'));

  $('#parafarmacia-grid').innerHTML = parafarmacia.map(p => cardProductHtml(p, 'Parafarmacia')).join('');
  wireAddButtons($('#parafarmacia-grid'));

  // --- Linee Speciali ---
  const lineMap = {
    NaturalBIO: $('#grid-naturalbio'),
    BabyCure: $('#grid-babycure'),
    PetLovers: $('#grid-petlovers')
  };
  Object.entries(lineeSpeciali).forEach(([key, items]) => {
    lineMap[key].innerHTML = items.map(p => cardProductHtml(p, key)).join('');
    wireAddButtons(lineMap[key]);
  });

  $$('.special-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.line;
      $$('.special-tab').forEach(t => t.setAttribute('aria-selected', String(t === tab)));
      $$('[data-line-panel]').forEach(box => {
        box.classList.toggle('dimmed', box.dataset.linePanel !== target);
      });
      $(`[data-line-panel="${target}"]`).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  // --- Volantino ---
  const pagine = Object.keys(reparti)
    .map(titolo => ({ titolo, offerte: prodotti.filter(p => p.cat === titolo && p.prima > 0) }))
    .filter(p => p.offerte.length > 0);

  let pagina = 0;
  function sfoglia(n, spostaFocus = false) {
    pagina = (n + pagine.length) % pagine.length;
    const { titolo, offerte } = pagine[pagina];
    $('#titolo').textContent = titolo;
    $('#num-offerte').textContent = `${offerte.length} offert${offerte.length === 1 ? 'a' : 'e'}`;
    $('#num').textContent = `Pagina ${pagina + 1} di ${pagine.length}`;
    $$('#pagine button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === pagina)));

    $('#cards').innerHTML = offerte.map(p => `
      <div class="card-wrap">
        <button class="card" type="button" aria-pressed="false" aria-label="${p.nome}, sconto del ${sconto(p)}%, tocca per scoprire il prezzo">
          <span>
            <span class="face front">
              <span class="product-icon">${iconSvg(p.iconKey)}</span>
              <strong>${p.nome}</strong>
            </span>
            <span class="face back">
              <strong>${p.nome}</strong>
              <span class="back-price-row">
                <span class="price">${euro(p.prezzo)}</span>
                <span class="discount-pill">-${sconto(p)}%</span>
              </span>
              <s>${euro(p.prima)}</s>
            </span>
          </span>
        </button>
        <button class="add-btn" type="button" data-add="${p.id}">+ Aggiungi alla lista</button>
      </div>
    `).join('');

    if (spostaFocus) $('#titolo').focus({ preventScroll: true });
  }

  $('#pagine').innerHTML = pagine.map((p, i) => `<button type="button" data-page="${i}">${p.titolo}</button>`).join('');
  $('#pagine').addEventListener('click', e => {
    const btn = e.target.closest('button[data-page]');
    if (btn) sfoglia(Number(btn.dataset.page), true);
  });
  $('#prima').addEventListener('click', () => sfoglia(pagina - 1, true));
  $('#dopo').addEventListener('click', () => sfoglia(pagina + 1, true));
  $('#stampa').addEventListener('click', () => print());

  $('#cards').addEventListener('click', e => {
    const addBtn = e.target.closest('button[data-add]');
    if (addBtn) {
      aggiungiProdotto(addBtn.dataset.add);
      flashAdded(addBtn, '+ Aggiungi alla lista');
      return;
    }
    const card = e.target.closest('.card');
    if (card) card.setAttribute('aria-pressed', String(card.getAttribute('aria-pressed') !== 'true'));
  });
  sfoglia(0);

  // --- Avvisi per il consumatore ---
  let alertFilter = 'all';
  const expandedAlerts = new Set();

  function renderAvvisi() {
    const lista = avvisi.filter(a => alertFilter === 'all' || a.tipo === alertFilter);
    $('#alerts-list').innerHTML = lista.map(a => {
      const open = expandedAlerts.has(a.id);
      return `
        <article class="alert-card ${a.tipo === 'info' ? 'info' : ''} reveal is-visible">
          <div class="alert-top">
            <span class="alert-badge">${a.badge}</span>
            <span class="alert-date">${a.data}</span>
          </div>
          <h3>${a.titolo}</h3>
          <div class="alert-lot">${a.lotto}</div>
          <p>${open ? a.testo : a.testo.slice(0, 88) + '…'}</p>
          <button type="button" class="alert-detail-btn" data-alert-id="${a.id}" aria-expanded="${open}">
            ${open ? 'Nascondi nota' : 'Leggi comunicazione'}
          </button>
        </article>
      `;
    }).join('');
  }

  $('#alert-filters').addEventListener('click', e => {
    const btn = e.target.closest('button[data-alert-filter]');
    if (!btn) return;
    alertFilter = btn.dataset.alertFilter;
    $$('#alert-filters button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    renderAvvisi();
  });

  $('#alerts-list').addEventListener('click', e => {
    const btn = e.target.closest('button[data-alert-id]');
    if (!btn) return;
    const id = btn.dataset.alertId;
    if (expandedAlerts.has(id)) expandedAlerts.delete(id);
    else expandedAlerts.add(id);
    renderAvvisi();
  });
  renderAvvisi();

  // --- Negozi ---
  function renderNegozi() {
    const q = $('#q').value.trim().toLowerCase();
    const trovati = negozi.filter(n => n.join(' ').toLowerCase().includes(q));
    $('#stores').innerHTML = trovati.map(([nome, via]) => `
      <li>
        <div><h3>${nome}</h3><p>${via}</p></div>
        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(via)}" target="_blank" rel="noopener noreferrer">Indicazioni</a>
      </li>
    `).join('');
    $('#none').hidden = trovati.length > 0;
  }
  $('#q').addEventListener('input', renderNegozi);
  renderNegozi();

  // --- Gratta e Vinci spesa Convì ---
  const premi = [
    { valore: 5, label: '-5,00 €', desc: 'sulla tua spesa Convì' },
    { valore: 10, label: '-10,00 €', desc: 'con Fidelity Card Convì' },
    { valore: 3, label: '-3,00 €', desc: 'su prodotti a marchio Convì' }
  ];
  let premioCorrente = premi[0];
  let ticketSbloccato = false;
  let scratching = false;

  const stage = $('.scratch-stage');
  const canvas = $('#scratch-canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  function setProgress(pct) {
    $('#scratch-bar').style.width = `${Math.min(100, Math.round(pct))}%`;
  }

  function preparaTicket() {
    premioCorrente = premi[Math.floor(Math.random() * premi.length)];
    $('#prize-value').textContent = premioCorrente.label;
    $('#prize-desc').textContent = premioCorrente.desc;
    ticketSbloccato = false;
    stage.classList.remove('won');
    setProgress(0);
    $('#scratch-claim').disabled = true;
    $('#scratch-status').textContent = 'Ticket attivo: gratta almeno il 45% dell’area.';

    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#00dacf');
    grad.addColorStop(0.55, '#008c85');
    grad.addColorStop(1, '#073f3c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 2;
    for (let x = -canvas.height; x < canvas.width; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + canvas.height, canvas.height);
      ctx.stroke();
    }

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('GRATTA QUI', canvas.width / 2, canvas.height / 2 - 4);
    ctx.fillStyle = '#00dacf';
    ctx.font = '700 14px system-ui, sans-serif';
    ctx.fillText('Spendi & Vinci con Convì', canvas.width / 2, canvas.height / 2 + 24);
    ctx.globalCompositeOperation = 'destination-out';
  }

  function posCanvas(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (canvas.width / r.width),
      y: (e.clientY - r.top) * (canvas.height / r.height)
    };
  }

  function sbloccaPremio() {
    ticketSbloccato = true;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stage.classList.add('won');
    setProgress(100);
    $('#scratch-claim').disabled = false;
    $('#scratch-status').textContent = `Complimenti! Hai sbloccato ${premioCorrente.label}.`;
  }

  function checkPercentuale() {
    if (ticketSbloccato) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let trasparenti = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] < 128) trasparenti++;
    }
    const pct = (trasparenti / (data.length / 16)) * 100;
    setProgress(pct);
    if (pct >= 45) sbloccaPremio();
  }

  function scratchAt(e) {
    if (!scratching) return;
    const { x, y } = posCanvas(e);
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
    checkPercentuale();
  }

  canvas.addEventListener('pointerdown', e => {
    scratching = true;
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    }
    scratchAt(e);
  });
  canvas.addEventListener('pointermove', scratchAt);
  canvas.addEventListener('pointerup', () => { scratching = false; });
  canvas.addEventListener('pointercancel', () => { scratching = false; });

  $('#scratch-reveal').addEventListener('click', sbloccaPremio);
  $('#scratch-reset').addEventListener('click', preparaTicket);
  $('#scratch-claim').addEventListener('click', () => {
    if (!ticketSbloccato) return;
    state.bonus = premioCorrente.valore;
    salvaLista();
    renderLista();
    $('#scratch-status').textContent = `Bonus ${premioCorrente.label} salvato nella lista della spesa.`;
    toggleCart(true);
  });
  preparaTicket();

  // --- Form Invia una mail ---
  const mailForm = $('#mail-form');
  if (mailForm) {
    mailForm.addEventListener('submit', e => {
      e.preventDefault();
      const nome = $('#mail-nome').value.trim();
      const oggetto = $('#mail-oggetto').value.trim();
      const testo = $('#mail-testo').value.trim();
      const subject = encodeURIComponent(`[Convì] ${oggetto}`);
      const body = encodeURIComponent(`Nome: ${nome}\n\n${testo}`);
      $('#mail-status').textContent = 'Apertura client email in corso...';
      location.href = `mailto:info@convi-esempio.it?subject=${subject}&body=${body}`;
    });
  }

  // --- Controllo animazioni ---
  const motionBtn = $('#motion');
  function setMotion(paused) {
    document.body.classList.toggle('paused', paused);
    if (motionBtn) {
      motionBtn.setAttribute('aria-pressed', String(paused));
      motionBtn.textContent = paused ? 'Riavvia le animazioni' : 'Ferma le animazioni';
    }
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) setMotion(true);
  if (motionBtn) {
    motionBtn.addEventListener('click', () => setMotion(!document.body.classList.contains('paused')));
  }
})();
