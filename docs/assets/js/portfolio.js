(function () {
  'use strict';

  const legacyProjects = [
    { id: 'LT', title: 'Lasered Toad', language: 'Portal 2 · Level design', image: 'miniaturaportal.jpg', filter: 'prototype legacy games', route: 'works/work_LT.html' },
    { id: 'SUDOKU', title: 'Sudoku solver', language: 'Unity · Wave Function Collapse', image: 'sudokuMini.jpg', filter: 'prototype legacy', route: 'works/work_Sudoku.html' }
  ];
  const previewGifs = {
    MENTAT: 'mentat_editor.gif', NOHMEN: 'combatSystem.gif', MN: 'MovieNinja_game.gif', UEP: 'UEP_dynamic_minimap.gif',
    CM: 'CM_generation_modes.gif', IT: 'PathGif.gif', Jetpac: 'assemblyGifJet.gif', MC: 'shootingMC.gif',
    TLOA: 'sonarGifTLOA.gif', CG: 'tutorialGifCG.gif', SM: 'actionGifSM.gif', RD: 'RD_enemies.gif',
    CHESS: 'CH_Enemies.gif', JIMBO: 'JIM_Persp.gif', IAP: 'IAE_E1.gif', IAT: 'mapGeneration.gif', asteroids: 'singleGif.gif'
  };

  function getDatabase() {
    try { return typeof database !== 'undefined' ? database : null; } catch (error) { return null; }
  }
  function getMedia(name) {
    return (window.PortfolioMedia && window.PortfolioMedia[`assets/gif/${name}`]) || null;
  }

  function catalog() {
    const data = getDatabase();
    const gameIds = new Set(['RD', 'JIMBO', 'COM', 'MN', 'NOHMEN', 'YNK', 'asteroids', 'CHESS', 'IT', 'Jetpac', 'MC', 'TLOA', 'CG', 'SM']);
    const source = (data && data.home && data.home.items) || [];
    const seen = new Set();
    const current = source.filter(item => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    }).map(item => ({ ...item, route: `work.html?id=${encodeURIComponent(item.id)}`, filter: `${(item.filter || '').replace('protoype', 'prototype')}${gameIds.has(item.id) ? ' games' : ''}`.trim() }));
    return current.concat(legacyProjects);
  }

  function imagePath(name) { return `assets/img/${name}`; }
  function posterPath(name) { if (!name) return ''; if (!/\.gif$/i.test(name)) return imagePath(name); const entry = getMedia(name); return entry?.poster || `assets/previews/${name.replace(/\.gif$/i, '')}-poster.webp`; }
  function animatedPath(name) { if (!name) return ''; const entry = getMedia(name); return entry?.preview || `assets/gif/${name}`; }
  function routePath(item) { return item.route; }
  function categoryList(items) {
    const labels = [{ key: '*', label: 'All' }, { key: 'mainProjects', label: 'Main projects' }, { key: 'games', label: 'Games' }, { key: 'prototype', label: 'Prototypes' }, { key: 'developing', label: 'In progress' }];
    return labels.filter(label => label.key === '*' || items.some(item => item.filter.split(' ').includes(label.key)));
  }

  function renderCard(item, index) {
    return `<a class="catalog-card" href="${routePath(item)}" data-filter="${item.filter}" data-id="${item.id}">
      <img class="catalog-card__image" src="${imagePath(item.image)}" alt="${item.title} preview" loading="lazy" decoding="async">
      <div class="catalog-card__content"><span class="catalog-card__num">${String(index + 1).padStart(2, '0')}</span><h3>${item.title}</h3><p>${item.language}</p><span class="catalog-card__route">Open project ↗</span></div>
    </a>`;
  }

  function mount(app) {
    const items = catalog();
    const isHome = app.dataset.page === 'home';
    let activeFilter = '*';
    let selected = 0;
    let stage;
    let announcement;

    app.innerHTML = `${isHome ? `<section class="selection" aria-labelledby="selection-heading">
      <div class="selection__index" id="selection-index" role="list" aria-label="Project selection"></div>
      <div class="selection__stage" id="selection-stage"><img class="selection__media" alt="" decoding="async"><div class="selection__overlay"><span class="eyebrow">Selected project</span><h2 id="selection-heading"></h2><p id="selection-description"></p><div class="selection__meta"><span id="selection-tech"></span><span id="selection-position"></span></div><div class="inline-actions" style="margin-top:1rem"><a class="button button--primary" id="selection-open" href="#">Open project</a><div class="preview-controls"><button class="icon-button" type="button" id="selection-prev" aria-label="Previous project">←</button><button class="icon-button" type="button" id="selection-next" aria-label="Next project">→</button></div></div></div></div>
    </section>` : ''}<section class="catalog-section" aria-labelledby="catalog-heading"><div class="catalog-heading"><div><span class="eyebrow">${isHome ? 'Project index' : 'Selected work'}</span><h2 id="catalog-heading">Projects</h2></div><div class="filters" id="portfolio-filters" aria-label="Filter projects"></div></div><p id="catalog-announcement" class="mono-label" aria-live="polite"></p><div class="catalog-grid" id="catalog-grid"></div></section>`;
    stage = app.querySelector('#selection-stage');
    announcement = app.querySelector('#catalog-announcement');

    function visibleItems() { return activeFilter === '*' ? items : items.filter(item => item.filter.split(' ').includes(activeFilter)); }
    function renderFilters() {
      const filters = app.querySelector('#portfolio-filters');
      filters.innerHTML = categoryList(items).map((filter, index) => `<button class="filter-button" type="button" data-filter="${filter.key}" aria-pressed="${index === 0}">${filter.label}</button>`).join('');
      filters.addEventListener('click', event => {
        const button = event.target.closest('[data-filter]');
        if (!button) return;
        activeFilter = button.dataset.filter;
        filters.querySelectorAll('.filter-button').forEach(el => el.setAttribute('aria-pressed', String(el === button)));
        const visible = visibleItems();
        selected = Math.max(0, items.indexOf(visible[0]));
        renderGrid();
        if (isHome) renderSelection();
      });
    }
    function renderGrid() {
      const visible = visibleItems();
      app.querySelector('#catalog-grid').innerHTML = visible.map(item => renderCard(item, items.indexOf(item))).join('');
      announcement.textContent = `${visible.length} project${visible.length === 1 ? '' : 's'} shown`;
    }
    function renderIndex() {
      const index = app.querySelector('#selection-index');
      index.innerHTML = visibleItems().map((item) => {
        const sourceIndex = items.indexOf(item);
        return `<button type="button" class="selection__row" aria-pressed="${sourceIndex === selected}" data-index="${sourceIndex}"><span class="selection__number">${String(sourceIndex + 1).padStart(2, '0')}</span><span class="selection__title">${item.title}</span><span class="selection__tech">${item.language}</span></button>`;
      }).join('');
      index.querySelectorAll('[data-index]').forEach(button => {
        button.addEventListener('click', () => { selected = Number(button.dataset.index); renderSelection(true); if (window.matchMedia('(max-width: 800px)').matches) stage.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); });
        button.addEventListener('keydown', event => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
          event.preventDefault();
          const visible = visibleItems();
          const current = visible.findIndex(item => items.indexOf(item) === Number(button.dataset.index));
          const next = visible[(current + (event.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length];
          selected = items.indexOf(next); renderSelection(true);
        });
      });
    }
    function renderSelection(restoreFocus = false) {
      const item = items[selected] || items[0];
      const data = getDatabase();
      const detail = (data && data.works || []).find(work => work.id === item.id);
      const media = stage.querySelector('.selection__media');
      stage.dataset.project = item.id;
      media.src = previewGifs[item.id] ? animatedPath(previewGifs[item.id]) : imagePath(item.image);
      media.alt = `${item.title} preview`;
      stage.querySelector('#selection-heading').textContent = item.title;
      stage.querySelector('#selection-description').textContent = detail ? detail.head.description : 'A project from the portfolio archive.';
      stage.querySelector('#selection-tech').textContent = item.language;
      stage.querySelector('#selection-position').textContent = `${String(selected + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
      stage.querySelector('#selection-open').href = routePath(item);
      renderIndex();
      if (restoreFocus) app.querySelector(`.selection__row[data-index="${selected}"]`)?.focus();
    }
    if (isHome) {
      app.querySelector('#selection-prev').addEventListener('click', () => { const visible = visibleItems(); const pos = visible.findIndex(item => items.indexOf(item) === selected); selected = items.indexOf(visible[(pos - 1 + visible.length) % visible.length]); renderSelection(); });
      app.querySelector('#selection-next').addEventListener('click', () => { const visible = visibleItems(); const pos = visible.findIndex(item => items.indexOf(item) === selected); selected = items.indexOf(visible[(pos + 1) % visible.length]); renderSelection(); });
    }
    renderFilters(); renderGrid(); if (isHome) renderSelection();
  }

  window.Portfolio = { catalog, mount };
  document.addEventListener('DOMContentLoaded', async () => {
    try { window.PortfolioMedia = await fetch('assets/media-index.json').then(response => response.ok ? response.json() : {}); } catch (error) { window.PortfolioMedia = {}; }
    document.querySelectorAll('[data-portfolio-app]').forEach(mount);
  });
})();
