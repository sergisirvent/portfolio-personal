document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.contact-form');
  if (!form) return;
  const submit = form.querySelector('button[type="submit"]');
  const status = document.createElement('p');
  status.className = 'mono-label';
  status.setAttribute('aria-live', 'polite');
  status.hidden = true;
  form.appendChild(status);
  form.addEventListener('submit', async (event) => {
    if (!window.fetch || !window.FormData) return; // the native POST action remains the fallback.
    event.preventDefault();
    status.hidden = false;
    status.textContent = 'Sending your message…';
    form.setAttribute('aria-busy', 'true');
    if (submit) submit.disabled = true;
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Request failed');
      status.textContent = 'Message sent. Thank you.';
      form.reset();
    } catch (error) {
      status.textContent = 'The message could not be sent. Please try again.';
      if (submit) submit.disabled = false;
    } finally {
      form.removeAttribute('aria-busy');
    }
  });
});
