class Work extends HTMLElement {
  constructor() { super(); this.work = null; }

  connectedCallback() { this.readAttribute(); }
  attributeChangedCallback(name) { if (name === 'work') this.readAttribute(); }
  static get observedAttributes() { return ['work']; }
  readAttribute() {
    const value = this.getAttribute('work');
    if (!value) return;
    try { this.work = JSON.parse(value); this.render(); } catch (error) { this.work = null; this.renderError(); }
  }
  renderError() { this.innerHTML = '<div class="empty-state"><span class="eyebrow">Project data unavailable</span><h1>Nothing to load</h1><p>Return to the project index and choose a valid project.</p><a class="button button--primary" href="works.html">Back to projects</a></div>'; }
  action(link, label, className = '') { return link ? `<a class="button ${className}" href="${link}" target="_blank" rel="noopener">${label} ↗</a>` : ''; }
  chapterMedia(section, title) {
    if (section.table) {
      const { caption, headers, rows } = section.table;
      return `<table class="chapter__table">
        <caption>${caption}</caption>
        <thead><tr>${headers.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([label, ...values]) => `<tr><th scope="row">${label}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
    }
    const source = `assets/gif/${section.image}`;
    const isGif = /\.gif$/i.test(section.image);
    const alt = section.alt || `${section.title} from ${title}`;
    const image = `<img src="${source}"${isGif ? ` data-original="${source}"` : ''} alt="${alt}" loading="lazy" decoding="async">`;
    return section.still
      ? `<picture><source media="(prefers-reduced-motion: reduce)" srcset="assets/gif/${section.still}">${image}</picture>`
      : image;
  }
  render() {
    if (!this.work) return this.renderError();
    const { head = {}, body = {}, sections = [] } = this.work;
    this.dataset.project = this.work.id;
    const links = body.links || {};
    const contribution = body.contribution || [];
    const description = head.description || '';
    const chapters = sections.map((section, index) => {
      return `<article class="chapter" id="chapter-${index + 1}">
        <div class="chapter__media">${this.chapterMedia(section, head.title)}</div>
        <div><span class="chapter__num">${String(index + 1).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')}</span><h3>${section.title}</h3>${(section.paragraphs || []).map(text => `<p>${text}</p>`).join('')}</div>
      </article>`;
    }).join('');
    const chapterIndex = sections.length ? `<nav class="chapter-index" aria-label="Project chapters"><h2>Chapters</h2>${sections.map((section, index) => `<a href="#chapter-${index + 1}">${String(index + 1).padStart(2, '0')} / ${section.title}</a>`).join('')}</nav>` : '';
    this.innerHTML = `<section class="detail-hero"><div><a class="mono-label" href="works.html">← All projects</a><h1>${head.title || 'Untitled project'}</h1><p class="detail-hero__summary">${description}</p><div class="detail-meta"><span>${body.technology || 'Project details'}</span><span>${body.title || ''}</span></div><div class="inline-actions">${this.action(links.videoYoutubeEmbedLink, links.videoBtnLabel || 'Watch video', 'button--primary')}${this.action(links.playTheGame, 'Play the game')}${this.action(links.download, 'Download')}${this.action(links.demonstration, 'Video tour')}</div></div><img class="detail-hero__media" src="assets/img/${body.image || ''}" alt="${head.title || 'Project'} preview" decoding="async"></section><section class="detail-body"><aside class="detail-body__aside">${contribution.length ? `<div class="contribution"><h3>My contribution</h3><ul>${contribution.map(item => `<li>${item}</li>`).join('')}</ul></div>` : ''}${chapterIndex}</aside><div class="detail-copy"><h2>Overview</h2>${(body.content || []).map(text => `<p>${text}</p>`).join('')} ${links.videoYoutubeEmbedLink && links.videoSectionTitle ? `<section class="video-facade" id="videoYoutubeSM"><span class="eyebrow">${links.videoSectionTitle}</span><p>Load the embedded video when you are ready.</p><button class="button button--primary" type="button" data-load-video>Load video</button></section>` : ''}</div></section>${sections.length ? `<section class="chapters" id="detailedWork"><div class="portfolio-main"><h2>Project details</h2>${chapters}</div></section>` : ''}`;
    const videoButton = this.querySelector('[data-load-video]');
    if (videoButton) videoButton.addEventListener('click', () => { const facade = videoButton.closest('.video-facade'); facade.innerHTML = `<span class="eyebrow">${links.videoSectionTitle}</span><iframe src="${links.videoYoutubeEmbedLink}" title="${links.videoSectionTitle}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`; });
    document.title = `${head.title || 'Project'} — Sergi Sirvent`;
    this.renderNextPrevious();
  }
  renderNextPrevious() {
    this.parentElement?.querySelector('.detail-next')?.remove();
    const catalog = window.Portfolio ? Portfolio.catalog() : [];
    const current = catalog.findIndex(item => item.id === this.work.id);
    if (current < 0 || !catalog.length) return;
    const previous = catalog[(current - 1 + catalog.length) % catalog.length];
    const next = catalog[(current + 1) % catalog.length];
    this.insertAdjacentHTML('afterend', `<nav class="detail-next portfolio-main" aria-label="Project navigation"><a class="button button--quiet" href="${previous.route}">← ${previous.title}</a><a class="button button--primary" href="works.html">All projects</a><a class="button button--quiet" href="${next.route}">${next.title} →</a></nav>`);
  }
}

customElements.define('work-component', Work);
