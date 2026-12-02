(() => {
  const print = document.getElementById('print-brief');
  const share = document.getElementById('share-brief');
  const status = document.getElementById('brief-share-status');
  const dialog = document.getElementById('brief-share-dialog');
  const input = document.getElementById('brief-share-url');
  const canonical = document.querySelector('link[rel="canonical"]').href;
  const shareUrl = () => {
    const url = new URL(canonical);
    const lang = new URL(location.href).searchParams.get('lang');
    if (lang) url.searchParams.set('lang', lang);
    return url.href;
  };
  print.addEventListener('click', () => window.print());
  document.getElementById('close-brief-share').addEventListener('click', () => dialog.close());
  share.addEventListener('click', async () => {
    const url = shareUrl();
    status.textContent = '';
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Textiles, explained | ActivateDigital', url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(url);
      status.textContent = 'Link copied. Ready to share.';
      share.lastChild.textContent = 'Copied';
      window.setTimeout(() => { share.lastChild.textContent = 'Share'; }, 3000);
    } catch {
      input.value = url;
      dialog.showModal();
      input.focus();
      input.select();
    }
  });
})();


(() => {
  const demo = document.querySelector('.brief-demo');
  if (!demo) return;
  const frames = [...demo.querySelectorAll('[data-demo-frame]')];
  const passport = frames[3], screen = demo.querySelector('.brief-phone-screen');
  const toggle = demo.querySelector('.demo-toggle'), label = demo.querySelector('[data-demo-label]');
  const domain = demo.querySelector('[data-demo-domain]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed = 0, previous = 0, visible = false, paused = false, raf = 0;
  const duration = 24500;
  function render(time) {
    const stage = time < 2600 ? 0 : time < 5100 ? 1 : time < 9000 ? 2 : 3;
    frames.forEach((frame, i) => frame.classList.toggle('is-current', i === stage));
    demo.dataset.stage = String(stage);
    demo.dataset.tapping = String(stage === 1 && time > 4100);
    domain.textContent = stage === 3 ? 'dppcode.org' : 'activatedigital.ai';
    label.textContent = ['01 / Your Workspace', '02 / {Activate} Passport', '03 / Start with what you have', '04 / Live on DPPcode.org'][stage];
    const progress = Math.max(0, Math.min(1, (time - 11500) / 7500));
    const ease = progress * progress * (3 - 2 * progress);
    const max = Math.max(0, Math.min(passport.offsetHeight - screen.clientHeight, screen.clientWidth * 3.1));
    passport.style.transform = `translateY(-${max * ease}px)`;
  }
  function loop(now) {
    if (previous) elapsed = (elapsed + now - previous) % duration;
    previous = now; render(elapsed); raf = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(raf); previous = 0;
    if (visible && !paused && !document.hidden && !motion.matches) raf = requestAnimationFrame(loop);
  }
  function motionChanged() {
    toggle.hidden = motion.matches;
    if (motion.matches) { elapsed = 9000; render(elapsed); }
    else { elapsed = 0; render(elapsed); }
    sync();
  }
  toggle.addEventListener('click', () => {
    paused = !paused; toggle.textContent = paused ? '▶' : 'Ⅱ';
    toggle.setAttribute('aria-label', paused ? 'Play product walkthrough' : 'Pause product walkthrough'); sync();
  });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', motionChanged);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries => {visible = entries[0].isIntersecting; sync();}, {threshold:.15}).observe(demo);
  else visible = true;
  motionChanged();
})();


(() => {
  const source = document.getElementById('brief-i18n');
  const picker = document.querySelector('.brief-lang');
  if (!source || !picker) return;
  const data = JSON.parse(source.textContent);
  const main = document.querySelector('main.textile-brief');
  const blocks = [...main.querySelectorAll('[data-i18n]')];
  const english = blocks.map(el => el.innerHTML);
  const texts = [];
  const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.nodeValue.trim() && !node.parentElement.closest('[data-i18n],script,.brief-lang')) texts.push([node, node.nodeValue]);
  }
  const pdf = main.querySelector('.brief-action.download');
  const buttons = [...picker.querySelectorAll('[data-lang]')];
  function set(lang) {
    const table = data[lang];
    blocks.forEach((el, i) => { el.innerHTML = table ? table.blocks[el.dataset.i18n] ?? english[i] : english[i]; });
    texts.forEach(([node, value]) => {
      const key = value.trim();
      node.nodeValue = table && table.text[key] ? value.replace(key, table.text[key]) : value;
    });
    document.documentElement.lang = lang === 'en' ? 'en-GB' : lang;
    picker.dataset.lang = lang;
    buttons.forEach(b => b.setAttribute('aria-checked', String(b.dataset.lang === lang)));
    if (pdf) pdf.href = pdf.dataset['pdf' + lang[0].toUpperCase() + lang.slice(1)];
    const url = new URL(location.href);
    if (lang === 'en') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  }
  buttons.forEach(b => b.addEventListener('click', () => set(b.dataset.lang)));
  const start = new URL(location.href).searchParams.get('lang');
  if (start && data[start]) set(start);
})();
