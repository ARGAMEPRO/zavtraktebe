(() => {
  const $ = s => document.querySelector(s);
  const b = $('#burger'), n = $('#nav'), h = $('#hdr');
  const close = () => { if (n) n.classList.remove('open'); if (b) b.setAttribute('aria-expanded','false'); };
  if (b && n) {
    b.addEventListener('click', () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', String(o)); });
    n.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    window.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }
  const on = () => h && h.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', on, { passive: true }); on();
})();
