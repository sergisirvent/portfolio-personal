class Navbar extends HTMLElement {
  connectedCallback() {
    const page = this.getAttribute('page') || '';
    const base = this.getAttribute('base') || './';
    const link = (href) => `${base}${href}`;
    const active = (name) => page === name ? ' aria-current="page"' : '';
    this.innerHTML = `
      <a class="skip-link" href="#main">Skip to content</a>
      <header class="portfolio-nav" data-nav>
        <div class="portfolio-nav__inner">
          <a class="portfolio-brand" href="${link('index.html')}">Sergi Sirvent</a>
          <button class="portfolio-nav__toggle" type="button" aria-expanded="false" aria-controls="portfolio-navigation">Menu</button>
          <nav id="portfolio-navigation" class="portfolio-nav__links" aria-label="Primary navigation">
            <a href="${link('index.html')}"${active('home')}>Home</a>
            <a href="${link('works.html')}"${active('projects')}>Projects</a>
            <a href="${link('about.html')}"${active('about')}>About</a>
            <a href="${link('contact.html')}"${active('contact')}>Contact</a>
            <a href="${link('pdf/CV-2026-SergiSirvent.pdf')}" target="_blank" rel="noopener">CV ↗</a>
          </nav>
        </div>
      </header>`;
    const toggle = this.querySelector('.portfolio-nav__toggle');
    const nav = this.querySelector('#portfolio-navigation');
    const close = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    this.addEventListener('keydown', (event) => { if (event.key === 'Escape') { close(); toggle.focus(); } });
    nav.addEventListener('click', close);
  }
}

customElements.define('navbar-component', Navbar);
