(function () {
  function init() {
    const b = document.getElementById('club-toggle');
    const m = document.getElementById('club-menu');
    if (!b || !m) return;
    b.type = 'button';
    function toggle(open) {
      m.removeAttribute('hidden');
      m.classList.toggle('is-open', open);
      if (open) m.removeAttribute('inert');
      else m.setAttribute('inert', '');
      b.setAttribute('aria-expanded', String(open));
      b.setAttribute('aria-label', open ? '關閉選單' : '開啟選單');
      b.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">' + (open ? '<path d="M5 5l14 14M19 5L5 19"/>' : '<path d="M3 6h18M3 12h18M3 18h18"/>') + '</svg>';
    }
    toggle(false);
    b.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      toggle(b.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('click', function (e) {
      if (!b.contains(e.target) && !m.contains(e.target)) toggle(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') {
        toggle(false); b.focus();
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
