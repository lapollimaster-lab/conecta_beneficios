(() => {
  const WHATSAPP = '5500000000000'; // TODO: número oficial com DDI + DDD
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 820px)');

  // links de WhatsApp com mensagem pronta
  $$('[data-zap]').forEach(a => {
    a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(a.dataset.zap || 'Olá! Quero saber mais sobre o Cartão Conecta.')}`;
    a.target = '_blank'; a.rel = 'noopener';
  });

  // header
  const hdr = $('.hdr');
  const onScrollHdr = () => hdr.classList.toggle('is-scrolled', scrollY > 8);

  // menu mobile
  const mbtn = $('.menu-btn'), mnav = $('#mnav');
  mbtn?.addEventListener('click', () => {
    const open = mnav.hidden; mnav.hidden = !open; mbtn.setAttribute('aria-expanded', open);
  });
  $$('#mnav a').forEach(a => a.addEventListener('click', () => { mnav.hidden = true; mbtn.setAttribute('aria-expanded', false); }));

  // vídeos: escolhe resolução, botão pausar
  const setupVideo = (v, btn, autoplay) => {
    const src = mobile.matches ? v.dataset.sd : v.dataset.hd;
    if (!v.src) v.src = src;
    const ico = { pause: 'M7 5h4v14H7zM13 5h4v14h-4z', play: 'M8 5v14l11-7z' };
    const sync = () => {
      const paused = v.paused;
      btn.setAttribute('aria-label', paused ? 'Reproduzir vídeo' : 'Pausar vídeo');
      btn.querySelector('path').setAttribute('d', paused ? ico.play : ico.pause);
    };
    btn.addEventListener('click', () => { v.paused ? v.play() : v.pause(); });
    v.addEventListener('play', sync); v.addEventListener('pause', sync);
    if (autoplay && !reduce.matches) v.play().catch(() => {});
    sync();
  };
  const hv = $('#heroVideo'); setupVideo(hv, $('#heroVbtn'), true);
  const tv = $('#teleVideo'); setupVideo(tv, $('#teleVbtn'), false);
  new IntersectionObserver(([e]) => {
    if (reduce.matches) return;
    e.isIntersecting ? tv.play().catch(() => {}) : tv.pause();
  }, { threshold: .35 }).observe(tv);

  // hero: vídeo expande para tela cheia no scroll
  const hero = $('.hero'), media = $('.hero__media'), copy = $('.hero__copy'),
    card = $('.hero__card'), chip = $('.hero__chip'), stmt = $('.hero__statement'), hb = $('#heroVbtn');
  let box = null;
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const measure = () => {
    const W = innerWidth, H = innerHeight, hdrH = hdr.offsetHeight;
    if (mobile.matches) {
      const t = copy.offsetTop + copy.offsetHeight + 20;
      box = { t, r: 16, b: 92, l: 16, rad: 22 };
    } else {
      const l = Math.round(W * .47);
      box = { t: hdrH + 8, r: 32, b: 32, l, rad: 28 };
    }
    box.W = W; box.H = H;
    place();
  };
  const place = () => {
    const { t, r, b, l, W, H } = box;
    const ch = card.getBoundingClientRect().height || card.offsetHeight;
    if (mobile.matches) {
      card.style.left = (l + 12) + 'px'; card.style.top = (H - b - 12 - ch) + 'px';
      chip.style.left = (l + 12) + 'px'; chip.style.top = (t + 12) + 'px';
      hb.style.right = (r + 12) + 'px'; hb.style.top = (t + 12) + 'px'; hb.style.bottom = 'auto';
    } else {
      card.style.left = (l + 28) + 'px'; card.style.top = (H - b - 28 - ch) + 'px';
      chip.style.left = (l + 28) + 'px'; chip.style.top = (t + 28) + 'px';
      hb.style.right = (r + 20) + 'px'; hb.style.top = (t + 20) + 'px'; hb.style.bottom = 'auto';
    }
  };
  let ticking = false;
  const render = () => {
    ticking = false;
    if (!box) return;
    const p = reduce.matches ? 0 : clamp((scrollY - hero.offsetTop) / (hero.offsetHeight - innerHeight));
    const e = 1 - Math.pow(1 - clamp(p / .7), 3); // ease-out, completa em 70%
    const k = 1 - e;
    media.style.clipPath = `inset(${box.t * k}px ${box.r * k}px ${box.b * k}px ${box.l * k}px round ${box.rad * k}px)`;
    const fade = clamp(1 - p * 3);
    copy.style.opacity = fade; copy.style.transform = `translateY(${-p * 80}px)`;
    copy.style.visibility = fade === 0 ? 'hidden' : 'visible';
    card.style.opacity = chip.style.opacity = fade;
    card.style.transform = `translateY(${p * 120}px)`;
    const s = clamp((p - .62) / .2);
    stmt.style.opacity = s; stmt.style.transform = `translateY(${(1 - s) * 24}px)`;
    onScrollHdr();
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(render); } }, { passive: true });
  addEventListener('resize', () => { measure(); render(); });
  reduce.addEventListener?.('change', () => { reduce.matches ? hv.pause() : hv.play().catch(() => {}); render(); });
  measure(); render();
  document.fonts?.ready.then(() => { measure(); render(); });
  addEventListener('load', () => { measure(); render(); });

  // whatsapp flutuante
  const box2 = $('#zapBox'), teaser = $('.zap__teaser');
  const toggleZap = (open = box2.hidden) => {
    box2.hidden = !open; if (teaser) teaser.hidden = true;
    $$('[aria-controls="zapBox"]').forEach(b => b.setAttribute('aria-expanded', open));
    if (open) $('.zap__opt', box2)?.focus({ preventScroll: true });
  };
  $$('[aria-controls="zapBox"]').forEach(b => b.addEventListener('click', () => toggleZap()));
  $('.zap__x')?.addEventListener('click', () => toggleZap(false));
  addEventListener('keydown', ev => { if (ev.key === 'Escape' && !box2.hidden) toggleZap(false); });
  if (teaser) setTimeout(() => { if (box2.hidden) teaser.hidden = false; }, 9000);
})();
