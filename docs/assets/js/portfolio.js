(function () {
  'use strict';

  const legacyProjects = [
    { id: 'LT', title: 'Lasered Toad', language: 'Portal 2 · Level design', image: 'miniaturaportal.jpg', filter: 'prototype legacy games', route: 'works/work_LT.html' },
    { id: 'SUDOKU', title: 'Sudoku solver', language: 'Unity · Wave Function Collapse', image: 'sudokuMini.jpg', filter: 'prototype legacy', route: 'works/work_Sudoku.html' }
  ];

  const number = value => String(value).padStart(2, '0');
  const previewImage = (item, playing) => `assets/previews/${item.featured.preview}-${playing ? 'preview' : 'poster'}.webp`;

  function catalog() {
    return database.home.items.map(item => ({
      ...item,
      route: `work.html?id=${encodeURIComponent(item.id)}`,
      filter: item.featured ? `mainProjects ${item.filter}` : item.filter
    })).concat(legacyProjects);
  }

  function mountFeatured(app, catalogItems) {
    const items = catalogItems.filter(item => item.featured);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let playing = !reducedMotion.matches;
    let selected = 0;

    app.innerHTML = `
      <div class="featured-heading">
        <h2 id="featured-heading">Featured projects</h2>
        <a href="works.html">All ${catalogItems.length} projects ↗</a>
      </div>
      <div class="selection">
        <div class="selection__index" id="selection-index" role="group" aria-label="Project previews">
          ${items.map((item, index) => `
            <div class="selection__entry">
              <button type="button" class="selection__row" data-index="${index}" aria-controls="selection-stage">
                <span class="selection__number">${number(index + 1)}</span>
                <span><span class="selection__title">${item.title}</span><span class="selection__role">${item.featured.role}</span></span>
              </button>
              <a href="${item.route}" aria-label="Open ${item.title}">↗</a>
            </div>`).join('')}
        </div>
        <article class="selection__stage" id="selection-stage" aria-labelledby="selection-heading">
          <div class="selection__visual">
            <a class="selection__image-link" aria-labelledby="selection-heading"><img class="selection__media" alt="" fetchpriority="high"></a>
            <button type="button" class="icon-button selection__motion" id="selection-motion"></button>
          </div>
          <div class="selection__overlay">
            <div aria-live="polite" aria-atomic="true">
              <div class="selection__meta"><span id="selection-tech"></span><span id="selection-position"></span></div>
              <h3 id="selection-heading"></h3>
              <p id="selection-description"></p>
            </div>
            <div class="selection__actions">
              <a class="button button--primary" id="selection-open">View project ↗</a>
              <div class="preview-controls">
                <button class="icon-button" type="button" id="selection-prev" aria-label="Previous featured project">←</button>
                <button class="icon-button" type="button" id="selection-next" aria-label="Next featured project">→</button>
              </div>
            </div>
          </div>
        </article>
      </div>`;

    const stage = app.querySelector('#selection-stage');
    const buttons = app.querySelectorAll('.selection__row');
    const motion = stage.querySelector('#selection-motion');

    function updateMedia() {
      stage.querySelector('.selection__media').src = previewImage(items[selected], playing);
      motion.setAttribute('aria-label', playing ? 'Show still image' : 'Play preview');
      motion.classList.toggle('is-playing', playing);
    }

    function select(index) {
      selected = (index + items.length) % items.length;
      const item = items[selected];
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
      stage.dataset.project = item.id;
      stage.querySelector('#selection-heading').textContent = item.title;
      stage.querySelector('#selection-description').textContent = item.featured.summary;
      stage.querySelector('#selection-tech').textContent = item.language;
      stage.querySelector('#selection-position').textContent = `${number(selected + 1)} / ${number(items.length)}`;
      stage.querySelector('#selection-open').href = item.route;
      stage.querySelector('.selection__image-link').href = item.route;
      updateMedia();
    }

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        select(index);
        if (window.matchMedia('(max-width: 800px)').matches) {
          stage.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
        }
      });
      button.addEventListener('keydown', event => {
        if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
        event.preventDefault();
        select(index + (event.key === 'ArrowDown' ? 1 : -1));
        buttons[selected].focus();
      });
    });
    stage.querySelector('#selection-prev').addEventListener('click', () => select(selected - 1));
    stage.querySelector('#selection-next').addEventListener('click', () => select(selected + 1));
    motion.addEventListener('click', () => { playing = !playing; updateMedia(); });
    reducedMotion.addEventListener('change', () => { playing = !reducedMotion.matches; updateMedia(); });
    select(0);
  }

  function renderCard(item, index) {
    return `<a class="catalog-card" href="${item.route}" data-filter="${item.filter}" data-id="${item.id}">
      <img class="catalog-card__image" src="assets/img/${item.image}" alt="" loading="lazy" decoding="async">
      <div class="catalog-card__content">
        <span class="catalog-card__num">${number(index + 1)}${item.featured ? ' / ' + item.featured.role : ''}</span>
        <h3>${item.title}</h3><p>${item.language}</p><span class="catalog-card__route">Open project ↗</span>
      </div>
    </a>`;
  }

  function mountCatalog(app, items) {
    const categories = [
      ['*', 'All'], ['mainProjects', 'Featured'], ['games', 'Games'], ['tools', 'Engines & tools'],
      ['apps', 'Apps'], ['prototype', 'Prototypes'], ['developing', 'In progress']
    ];
    app.innerHTML = `<section class="catalog-section" aria-labelledby="catalog-heading">
      <div class="catalog-heading">
        <h1 id="catalog-heading">Projects</h1>
        <div class="filters" id="portfolio-filters" role="group" aria-label="Filter projects">
          ${categories.map(([key, label]) => `<button class="filter-button" type="button" data-filter="${key}">${label}</button>`).join('')}
        </div>
      </div>
      <p id="catalog-announcement" class="mono-label" aria-live="polite"></p>
      <div id="catalog-grid"></div>
    </section>`;
    const buttons = app.querySelectorAll('.filter-button');
    function render(filter) {
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
      const visible = items.filter(item => filter === '*' || item.filter.split(' ').includes(filter));
      const featured = visible.filter(item => item.featured);
      const groups = [
        ['Featured projects', featured],
        [featured.length ? 'More projects' : 'Projects', visible.filter(item => !item.featured)]
      ];
      app.querySelector('#catalog-announcement').textContent = `${visible.length} project${visible.length === 1 ? '' : 's'} shown`;
      app.querySelector('#catalog-grid').innerHTML = groups.filter(([, group]) => group.length).map(([label, group]) => `
        <section class="catalog-group">
          <h2>${label}</h2>
          <div class="catalog-grid">${group.map(item => renderCard(item, items.indexOf(item))).join('')}</div>
        </section>`).join('');
    }
    buttons.forEach(button => button.addEventListener('click', () => render(button.dataset.filter)));
    render('*');
  }

  function mount(app) {
    if (app.dataset.page === 'home') mountFeatured(app, catalog());
    else mountCatalog(app, catalog());
  }

  window.Portfolio = { catalog, mount };
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-portfolio-app]').forEach(mount);
  });
})();
