(() => {
  const WHATSAPP = '5531990135638'; // WhatsApp oficial da campanha
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 820px)');

  $$('[data-zap]').forEach(a => {
    a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.zap || 'Olá! Quero saber mais sobre o Cartão Conecta.')}`;
    a.target = '_blank'; a.rel = 'noopener';
  });

  // menu mobile
  const mbtn = $('.menu-btn'), mnav = $('#mnav');
  const setMenu = open => { mnav.hidden = !open; mbtn.setAttribute('aria-expanded', open); hdrState(); };
  mbtn?.addEventListener('click', () => setMenu(mnav.hidden));
  $$('#mnav a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  // vídeos
  const ico = { pause: 'M7 5h4v14H7zM13 5h4v14h-4z', play: 'M8 5v14l11-7z' };
  const setupVideo = (v, btn, autoplay) => {
    v.src = mobile.matches ? v.dataset.sd : v.dataset.hd;
    const sync = () => {
      btn.setAttribute('aria-label', v.paused ? 'Reproduzir vídeo' : 'Pausar vídeo');
      btn.querySelector('path').setAttribute('d', v.paused ? ico.play : ico.pause);
    };
    btn.addEventListener('click', () => (v.paused ? v.play() : v.pause()));
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    if (autoplay && !reduce.matches) v.play().catch(() => {});
    sync();
  };
  const hv = $('#heroVideo');
  if (mobile.matches) hv.poster = 'assets/img/hero-poster-m.webp';
  setupVideo(hv, $('#heroVbtn'), true);
  const tv = $('#teleVideo'), dv = $('#docVideo');
  setupVideo(tv, $('#teleVbtn'), false);
  dv.src = mobile.matches ? dv.dataset.sd : dv.dataset.hd;
  dv.addEventListener('timeupdate', () => { if (dv.currentTime > 6.2) dv.currentTime = .3; }); // só o trecho da médica falando
  tv.addEventListener('play', () => dv.play().catch(() => {}));
  tv.addEventListener('pause', () => dv.pause());
  new IntersectionObserver(([e]) => {
    if (reduce.matches) return;
    e.isIntersecting ? tv.play().catch(() => {}) : tv.pause();
  }, { threshold: .35 }).observe(tv);
  reduce.addEventListener?.('change', () => (reduce.matches ? hv.pause() : hv.play().catch(() => {})));

  // header transparente sobre o hero; WhatsApp e barra só depois do hero
  const hdr = $('.hdr'), hero = $('.hero'), zap = $('.zap'), mbar = $('.mbar');
  let inPlans = false;
  new IntersectionObserver(([e]) => { inPlans = e.isIntersecting && mobile.matches; hdrState(); }, { threshold: .2 }).observe($('#planos'));
  const hdrState = () => {
    const y = scrollY, over = y < hero.offsetHeight - hdr.offsetHeight && mnav.hidden;
    hdr.classList.toggle('is-over', over);
    hdr.classList.toggle('is-scrolled', !over);
    const past = y > hero.offsetHeight * .85 && !inPlans;
    zap.classList.toggle('is-on', past || !box2.hidden);
    mbar.classList.toggle('is-on', past);
  };
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; hdrState(); }); } }, { passive: true });
  addEventListener('resize', hdrState);

  // WhatsApp
  const box2 = $('#zapBox');
  const toggleZap = (open = box2.hidden) => {
    box2.hidden = !open;
    $$('[aria-controls="zapBox"]').forEach(b => b.setAttribute('aria-expanded', open));
    if (open) $('.zap__opt', box2)?.focus({ preventScroll: true });
    hdrState();
  };
  $$('[aria-controls="zapBox"]').forEach(b => b.addEventListener('click', () => toggleZap()));
  $('.zap__x')?.addEventListener('click', () => toggleZap(false));
  addEventListener('keydown', ev => { if (ev.key === 'Escape' && !box2.hidden) toggleZap(false); });
  // planos no celular (abas)
  const tabs = $$('.pm__tabs [role=tab]');
  const pick = t => tabs.forEach(b => {
    const on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
    $('#' + b.getAttribute('aria-controls')).hidden = !on;
  });
  tabs.forEach((b, i) => {
    b.addEventListener('click', () => pick(b));
    b.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus(); }
    });
  });

  hdrState();
})();
