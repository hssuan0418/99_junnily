(() => {
  'use strict';
  if (location.hostname !== 'hssuan0418.github.io' || !/^\/99_junnily(?:\/|$)/.test(location.pathname)) return;
  const id = 'G-RC6LSFS437', key = '99-ga4-consent-v1';
  let choice = '';
  try { choice = localStorage.getItem(key) || ''; } catch {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  const gtag = window.gtag;
  gtag('consent', 'default', {analytics_storage: choice === 'yes' ? 'granted' : 'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
  gtag('set', 'ads_data_redaction', true);
  gtag('js', new Date());
  gtag('config', id, {allow_google_signals:false, allow_ad_personalization_signals:false, page_location:location.origin+location.pathname, page_referrer:document.referrer ? document.referrer.split(/[?#]/)[0] : ''});
  const script = document.createElement('script');
  script.async = true; script.src = 'https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(script);
  window.junnilyEvent = name => { if (choice === 'yes') gtag('event', name); };
  document.addEventListener('DOMContentLoaded', () => {
    const panel = document.createElement('section');
    panel.className = 'analytics-consent'; panel.setAttribute('aria-label','隱私設定');
    const text = document.createElement('p');
    text.textContent = '本站使用 Google Analytics 統計流量。未同意時僅傳送不使用分析 Cookie 的有限訊號；同意後才啟用完整分析。';
    panel.append(text);
    for (const [label,value] of [['允許統計','yes'],['拒絕 Cookie','no']]) {
      const b = document.createElement('button'); b.type='button'; b.textContent=label;
      b.onclick=()=>{ choice=value; try {localStorage.setItem(key,value);} catch {} gtag('consent','update',{analytics_storage:value==='yes'?'granted':'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'}); panel.hidden=true; };
      panel.append(b);
    }
    panel.hidden = choice === 'yes' || choice === 'no'; document.body.append(panel);
    const settings=document.createElement('button'); settings.type='button'; settings.className='analytics-settings'; settings.textContent='隱私設定'; settings.onclick=()=>{panel.hidden=!panel.hidden;};
    (document.querySelector('.club-footer')||document.body).append(settings);
    document.addEventListener('click',e=>{const a=e.target.closest?.('a[download]'); if(a && !a.href.startsWith('blob:')) window.junnilyEvent('photo_download');});
  });
})();
