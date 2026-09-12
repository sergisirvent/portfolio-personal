(function () {
  'use strict';
  const root = document.documentElement;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safeUrl = (value) => {
    try {
      const url = new URL(value, document.baseURI);
      return /^(https?:|blob:|data:)/i.test(url.protocol) || url.origin === window.location.origin ? url.href : null;
    } catch { return null; }
  };

  [...document.querySelectorAll('#detailedWork img[data-original]')].forEach((media) => {
    const original = safeUrl(media.dataset.original);
    if (!original) return;
    media.dataset.original = original;
    media.src = original;
    media.setAttribute('loading', 'lazy');
    media.setAttribute('decoding', 'async');
  });
  if (reduced) root.classList.add('reduce-motion');
})();
