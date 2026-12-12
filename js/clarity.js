(() => {
  if (location.hostname !== 'hssuan0418.github.io' || !location.pathname.startsWith('/99_junnily/')) return;
  const key = '99-clarity-consent-v1';
  let choice = '';
  try { choice = localStorage.getItem(key) || ''; } catch {}
  function start() {
    if (document.getElementById('junnily-clarity-tag')) return;
    window.clarity = window.clarity || function(){ (window.clarity.q = window.clarity.q || []).push(arguments); };
    const script = document.createElement('script');
    script.id = 'junnily-clarity-tag';
    script.async = true;
    script.src = 'https://www.clarity.ms/tag/zrr891yjpf';
    window.clarity('consentv2', {analytics_Storage:'granted', ad_Storage:'denied'});
    document.head.appendChild(script);
  }
  const panel = document.createElement('section');
  panel.className = 'clarity-consent';
  panel.setAttribute('data-clarity-mask', 'true');
  panel.setAttribute('aria-label', '隱私設定');
  const text = document.createElement('p');
  text.textContent = '本站使用 Microsoft Clarity 分析瀏覽、點擊及操作錄製，以改善網站。拒絕仍可正常瀏覽。';
  panel.append(text);
  function button(label, value) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    b.addEventListener('click', () => {
      const wasAllowed = choice === 'yes';
      choice = value;
      try { localStorage.setItem(key, value); } catch {}
      panel.hidden = true;
      if (value === 'yes') start();
      else if (wasAllowed) {
        if (window.clarity) window.clarity('consentv2', {analytics_Storage:'denied', ad_Storage:'denied'});
        location.reload();
      }
    });
    panel.append(b);
  }
  button('允許統計', 'yes'); button('拒絕統計', 'no');
  panel.hidden = choice === 'yes' || choice === 'no';
  document.body.append(panel);
  const settings = document.createElement('button');
  settings.type = 'button'; settings.className = 'clarity-settings';
  settings.textContent = '隱私設定';
  settings.addEventListener('click', () => { panel.hidden = !panel.hidden; });
  (document.querySelector('.club-footer') || document.body).append(settings);
  if (choice === 'yes') start();
})();
