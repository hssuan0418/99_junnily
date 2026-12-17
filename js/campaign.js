(() => {
  const list = Array.isArray(window.homeSlides)
    ? window.homeSlides.filter(x => typeof x === 'string' && /^images\//.test(x))
    : [];
  const stage = document.getElementById('campaign-stage');
  const imgs = [document.getElementById('campaign-a'), document.getElementById('campaign-b')];
  const dots = document.getElementById('campaign-dots');
  const count = document.getElementById('campaign-count');
  const pause = document.getElementById('campaign-pause');
  const prev = document.getElementById('campaign-prev');
  const next = document.getElementById('campaign-next');
  const controls = document.querySelector('.campaign-controls');
  const empty = document.getElementById('campaign-empty');
  const failed = new Set();
  let index = 0, layer = 0, timer;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let hover = false, focus = false, busy = false;

  const wrap = i => ((i % list.length) + list.length) % list.length;
  const remaining = () => list.length - failed.size;

  function schedule() {
    clearTimeout(timer);
    if (!busy && !paused && !hover && !focus && !document.hidden && remaining() > 1) {
      timer = setTimeout(() => show(index + 1, 1), 5000);
    }
  }

  function update() {
    let position = 0, current = 0;
    [...dots.children].forEach((b, i) => {
      const unavailable = failed.has(i);
      b.hidden = unavailable;
      b.style.display = unavailable ? 'none' : '';
      if (!unavailable) {
        position++;
        b.setAttribute('aria-label', '第 ' + position + ' 張照片');
        if (i === index) current = position;
      }
      b.setAttribute('aria-current', String(!unavailable && i === index));
    });
    count.textContent = `${String(current).padStart(2, '0')} / ${String(remaining()).padStart(2, '0')}`;
    pause.textContent = paused ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', paused ? '播放輪播' : '暫停輪播');
    prev.disabled = next.disabled = pause.disabled = remaining() <= 1;
  }

  function showEmpty(allFailed = false) {
    clearTimeout(timer);
    busy = false;
    stage.hidden = true;
    controls.hidden = true;
    if (allFailed) empty.textContent = '目前輪播照片無法載入';
    empty.hidden = false;
  }

  function show(i, direction = 1) {
    if (!list.length || busy || !remaining()) return;
    clearTimeout(timer);
    busy = true;
    const target = imgs[1 - layer];
    let candidate = wrap(i);
    let checked = 0;

    function finish() {
      target.onload = target.onerror = null;
      busy = false;
      update();
      schedule();
    }

    function attempt() {
      // Visit each configured slide at most once per transition.
      while (checked < list.length) {
        const selected = candidate;
        candidate = wrap(candidate + direction);
        checked++;
        if (failed.has(selected)) continue;
        if (selected === index && imgs[layer].classList.contains('active')) {
          finish();
          return;
        }

        target.onload = () => {
          target.classList.add('active');
          target.alt = '精選底片作品 ' + (selected + 1);
          target.removeAttribute('aria-hidden');
          imgs[layer].classList.remove('active');
          imgs[layer].setAttribute('aria-hidden', 'true');
          layer = 1 - layer;
          index = selected;
          finish();
        };
        target.onerror = () => {
          target.onload = target.onerror = null;
          failed.add(selected);
          update();
          // Keep the current photo visible and try the next candidate immediately.
          attempt();
        };
        target.src = list[selected];
        return;
      }

      finish();
      if (!remaining()) showEmpty(true);
    }

    attempt();
  }

  if (!list.length) {
    showEmpty();
    return;
  }

  list.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', '第 ' + (i + 1) + ' 張照片');
    b.onclick = () => show(i, 1);
    dots.append(b);
  });
  prev.onclick = () => show(index - 1, -1);
  next.onclick = () => show(index + 1, 1);
  pause.onclick = () => { paused = !paused; update(); schedule(); };
  stage.onmouseenter = () => { hover = true; schedule(); };
  stage.onmouseleave = () => { hover = false; schedule(); };
  stage.onfocus = () => { focus = true; schedule(); };
  stage.onblur = () => { focus = false; schedule(); };
  stage.onkeydown = e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const direction = e.key === 'ArrowRight' ? 1 : -1;
      show(index + direction, direction);
    }
  };
  let x = 0, y = 0;
  stage.addEventListener('touchstart', e => {
    x = e.changedTouches[0].clientX;
    y = e.changedTouches[0].clientY;
  }, {passive: true});
  stage.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - x;
    const dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      const direction = dx < 0 ? 1 : -1;
      show(index + direction, direction);
    }
  }, {passive: true});
  document.addEventListener('visibilitychange', schedule);
  update();
  show(0);
})();
