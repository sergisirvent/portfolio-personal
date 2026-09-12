class Footer extends HTMLElement {
  connectedCallback() {
    const base = this.getAttribute('base') || './';
    this.innerHTML = `
      <footer class="portfolio-footer" role="contentinfo">
        <div class="portfolio-footer__inner">
          <div><p class="mono-label">Personal portfolio</p><strong>Sergi Sirvent</strong></div>
          <nav class="portfolio-footer__links" aria-label="Social links">
            <a href="${base}contact.html">Email</a>
            <a href="https://www.linkedin.com/in/sergi-sirvent-sempere-a3b633229/" target="_blank" rel="noopener">LinkedIn ↗</a>
            <a href="https://github.com/sergisirvent" target="_blank" rel="noopener">GitHub ↗</a>
            <a href="https://sergi-sirvent.itch.io/" target="_blank" rel="noopener">Itch.io ↗</a>
          </nav>
        </div>
      </footer>`;
  }
}

customElements.define('footer-component', Footer);
