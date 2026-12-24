/* ==========================================================================
   XII TKJ 2 — Website Kenangan (Interaksi Utama)
   ========================================================================== */

(function () {
  'use strict';

  const SITE = window.SITE || {};
  const PHOTOS = Array.isArray(SITE.photos) ? SITE.photos : [];
  const ALBUMS = Array.isArray(SITE.albums) ? SITE.albums : [{ id: 'all', label: 'Semua' }];
  const ALBUM_MAP = Object.fromEntries(ALBUMS.map((a) => [a.id, a.label]));

  const STYLES = [
    { id: 'gold',      name: 'Gold Luxe',  desc: 'Elegan mewah beraksen emas',    sw: 'sw-gold' },
    { id: 'comic',     name: 'Komik 3D',   desc: 'Putih-kuning pop art 3D',       sw: 'sw-comic', badge: '3D' },
    { id: 'aurora',    name: 'Aurora',     desc: 'Kaca buram & cahaya lembut',    sw: 'sw-aurora' },
    { id: 'neon',      name: 'Cyber TKJ',  desc: 'Futuristik neon & grid 3D',     sw: 'sw-neon' },
    { id: 'editorial', name: 'Editorial',  desc: 'Majalah modern minimalis',      sw: 'sw-editorial' },
    { id: 'polaroid',  name: 'Polaroid',   desc: 'Scrapbook foto instan hangat',  sw: 'sw-polaroid' }
  ];
  const STYLE_MAP = Object.fromEntries(STYLES.map((s) => [s.id, s]));

  const THEME_COLORS = {
    'gold:dark': '#07080d',      'gold:light': '#fbf7ee',
    'comic:dark': '#0c0c0f',     'comic:light': '#ffd400',
    'aurora:dark': '#06091a',    'aurora:light': '#ecf2ff',
    'neon:dark': '#050311',      'neon:light': '#f8f1ff',
    'editorial:dark': '#0b0c0e', 'editorial:light': '#f4f3ef',
    'polaroid:dark': '#1a1511',  'polaroid:light': '#efe2c8'
  };

  const CONFETTI_PALETTES = {
    gold:      ['#e9c46a', '#f4a261', '#fff3c4', '#ffffff', '#d4a017'],
    comic:     ['#ffd400', '#ffffff', '#ff3b2f', '#111111', '#ffe866'],
    aurora:    ['#8b6cff', '#22d6e0', '#ff6bd6', '#ffffff', '#a5b4fc'],
    neon:      ['#ff2fd6', '#00f0ff', '#a855f7', '#ffffff', '#ffe066'],
    editorial: ['#3b82f6', '#ff5d3d', '#ffffff', '#111214', '#93c5fd'],
    polaroid:  ['#ffb347', '#ff6f61', '#fffdf6', '#e09b00', '#f6d5a3']
  };

  const root = document.documentElement;
  const body = document.body;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const state = {
    mode: root.dataset.mode === 'light' ? 'light' : 'dark',
    style: STYLE_MAP[root.dataset.style] ? root.dataset.style : 'gold',
    layout: ['masonry', 'bento', 'grid', 'strip'].includes(root.dataset.layout) ? root.dataset.layout : 'masonry',
    fx: root.dataset.fx !== 'off',
    album: 'all',
    visibleIndices: PHOTOS.map((_, i) => i),
    lbPos: 0,
    lbOpen: false,
    lbZoom: false,
    lbPlaying: false,
    quoteIndex: 0,
    quotes: []
  };

  const reduceMotion = () =>
    !state.fx || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'style' && typeof v === 'object') {
        for (const [sk, sv] of Object.entries(v)) {
          if (sk.startsWith('--')) node.style.setProperty(sk, String(sv));
          else node.style[sk] = sv;
        }
      }
      else node.setAttribute(k, v === true ? '' : String(v));
    }
    for (const child of [].concat(children)) {
      if (child === null || child === undefined || child === false) continue;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    }
    return node;
  }

  function svgUse(id) {
    const ns = 'http://www.w3.org/2000/svg';
    const s = document.createElementNS(ns, 'svg');
    const u = document.createElementNS(ns, 'use');
    u.setAttribute('href', `#${id}`);
    s.appendChild(u);
    return s;
  }

  function save(key, val) {
    try { localStorage.setItem(`xiitkj2:${key}`, val); } catch (_) {}
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  /* ---------- TOAST ---------- */
  const toastEl = $('#toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  /* ---------- PRELOADER ---------- */
  const preloader = $('#preloader');
  let preDone = false;
  function hidePreloader() {
    if (preDone || !preloader) return;
    preDone = true;
    preloader.classList.add('done');
    setTimeout(() => preloader.remove(), 700);
  }
  if (!state.fx) {
    hidePreloader();
  } else {
    window.addEventListener('load', () => setTimeout(hidePreloader, 180), { once: true });
    setTimeout(hidePreloader, 850);
  }

  /* ---------- BINTANG LANGIT ---------- */
  function initStars() {
    const sky = $('#sky');
    if (!sky) return;
    const frag = document.createDocumentFragment();
    const count = 68;
    for (let i = 0; i < count; i++) {
      const size = (1.2 + ((i * 37) % 24) / 10).toFixed(1);
      const star = el('i', {
        class: 'star',
        style: {
          left: `${(i * 19.7 + (i % 7) * 5.3) % 100}%`,
          top: `${(i * 13.1 + (i % 5) * 9.1) % 100}%`,
          '--s': `${size}px`,
          '--d': `${(2.4 + (i % 6) * 0.7).toFixed(1)}s`,
          '--dl': `${-((i % 9) * 0.55).toFixed(2)}s`
        }
      });
      frag.appendChild(star);
    }
    sky.appendChild(frag);
  }

  /* ---------- TEMA, MODE & LAYOUT ---------- */
  const modeBtn = $('#modeBtn');
  const metaTheme = $('#metaTheme');
  const fxToggle = $('#fxToggle');
  const activeThemeLabel = $('#activeThemeLabel');

  function syncThemeUI() {
    root.dataset.mode = state.mode;
    root.dataset.style = state.style;
    root.dataset.layout = state.layout;
    root.dataset.fx = state.fx ? 'on' : 'off';

    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_COLORS[`${state.style}:${state.mode}`] || '#07080d');
    }
    if (modeBtn) {
      const nextLabel = state.mode === 'dark' ? 'Aktifkan mode terang (cahaya)' : 'Aktifkan mode gelap (bulan)';
      modeBtn.setAttribute('aria-label', nextLabel);
      modeBtn.setAttribute('title', nextLabel);
    }
    if (fxToggle) fxToggle.checked = state.fx;

    const styleObj = STYLE_MAP[state.style] || STYLES[0];
    if (activeThemeLabel) {
      activeThemeLabel.textContent = `${styleObj.name} · ${state.mode === 'dark' ? 'Gelap' : 'Terang'}`;
    }

    $$('.mode-seg button').forEach((b) => {
      const on = b.dataset.mode === state.mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $$('.style-card, .t-pill').forEach((b) => {
      const on = b.dataset.style === state.style;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    $$('.layout-switch button, .panel-layouts button').forEach((b) => {
      const on = b.dataset.layout === state.layout;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function withRippleTransition(originEl, updateFn) {
    if (!document.startViewTransition || reduceMotion()) {
      updateFn();
      return;
    }
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    if (originEl && originEl.getBoundingClientRect) {
      const r = originEl.getBoundingClientRect();
      x = r.left + r.width / 2;
      y = r.top + r.height / 2;
    }
    const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    try {
      const vt = document.startViewTransition(updateFn);
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
          { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    } catch (_) {
      updateFn();
    }
  }

  function setMode(nextMode, originEl, notify = true) {
    if (nextMode !== 'dark' && nextMode !== 'light') return;
    if (state.mode === nextMode) return;
    withRippleTransition(originEl, () => {
      state.mode = nextMode;
      save('mode', nextMode);
      syncThemeUI();
    });
    if (notify) {
      showToast(nextMode === 'light' ? 'Mode Terang · Cahaya' : 'Mode Gelap · Bulan');
    }
  }

  function setStyle(nextStyle, originEl, notify = true) {
    if (!STYLE_MAP[nextStyle]) return;
    if (state.style === nextStyle) return;
    withRippleTransition(originEl, () => {
      state.style = nextStyle;
      save('style', nextStyle);
      syncThemeUI();
    });
    if (notify) {
      if (nextStyle === 'comic' && state.mode === 'dark') {
        showToast('Komik 3D · Coba mode Terang untuk putih-kuning!');
      } else {
        showToast(`Gaya ${STYLE_MAP[nextStyle].name} aktif`);
      }
    }
  }

  function setLayout(nextLayout) {
    if (!['masonry', 'bento', 'grid', 'strip'].includes(nextLayout)) return;
    state.layout = nextLayout;
    save('layout', nextLayout);
    syncThemeUI();
  }

  function initThemePickers() {
    const quick = $('#quickStyles');
    const grid = $('#styleGrid');

    if (quick) {
      const frag = document.createDocumentFragment();
      STYLES.forEach((s) => {
        const btn = el('button', {
          type: 'button',
          class: 't-pill',
          'data-style': s.id
        }, [
          el('span', { class: `t-dot t-dot-${s.id}`, 'aria-hidden': 'true' }),
          el('span', { text: s.name })
        ]);
        btn.addEventListener('click', () => setStyle(s.id, btn));
        frag.appendChild(btn);
      });
      quick.appendChild(frag);
    }

    if (grid) {
      const frag = document.createDocumentFragment();
      STYLES.forEach((s) => {
        const prev = el('span', { class: `sw-prev ${s.sw}`, 'aria-hidden': 'true' },
          s.badge ? [el('span', { class: 'sw-badge', text: s.badge })] : []
        );
        const tick = el('span', { class: 'tick', 'aria-hidden': 'true' }, [svgUse('i-check')]);
        const card = el('button', {
          type: 'button',
          class: 'style-card',
          'data-style': s.id
        }, [
          prev,
          tick,
          el('span', { class: 'sw-name', text: s.name }),
          el('span', { class: 'sw-desc', text: s.desc })
        ]);
        card.addEventListener('click', () => setStyle(s.id, card));
        frag.appendChild(card);
      });
      grid.appendChild(frag);
    }

    modeBtn?.addEventListener('click', () => setMode(state.mode === 'dark' ? 'light' : 'dark', modeBtn));
    $$('.mode-seg button').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode, b)));
    $$('.layout-switch button, .panel-layouts button').forEach((b) =>
      b.addEventListener('click', () => setLayout(b.dataset.layout))
    );

    fxToggle?.addEventListener('change', () => {
      state.fx = fxToggle.checked;
      save('fx', state.fx ? 'on' : 'off');
      syncThemeUI();
      if (!state.fx) {
        const stack = $('#heroStack');
        if (stack) { stack.style.setProperty('--rx', '0deg'); stack.style.setProperty('--ry', '0deg'); }
      }
      showToast(state.fx ? 'Animasi & efek 3D aktif' : 'Animasi & efek 3D dimatikan');
    });

    $('#resetBtn')?.addEventListener('click', (e) => {
      withRippleTransition(e.currentTarget, () => {
        state.mode = 'dark';
        state.style = 'gold';
        state.layout = 'masonry';
        state.fx = true;
        try {
          localStorage.removeItem('xiitkj2:mode');
          localStorage.removeItem('xiitkj2:style');
          localStorage.removeItem('xiitkj2:layout');
          localStorage.removeItem('xiitkj2:fx');
        } catch (_) {}
        syncThemeUI();
      });
      showToast('Tampilan dikembalikan ke bawaan');
    });

    syncThemeUI();
  }

  /* ---------- PANEL TAMPILAN ---------- */
  const panel = $('#panel');
  const styleBtn = $('#styleBtn');
  function openPanel() {
    body.classList.add('panel-open');
    panel?.setAttribute('aria-hidden', 'false');
    styleBtn?.setAttribute('aria-expanded', 'true');
    closeMobileNav();
  }
  function closePanel() {
    body.classList.remove('panel-open');
    panel?.setAttribute('aria-hidden', 'true');
    styleBtn?.setAttribute('aria-expanded', 'false');
  }
  styleBtn?.addEventListener('click', openPanel);
  $('#styleBtn2')?.addEventListener('click', openPanel);
  $('#panelClose')?.addEventListener('click', closePanel);
  $('#panelBackdrop')?.addEventListener('click', closePanel);

  /* ---------- NAVBAR, BURGER, SCROLL ---------- */
  const nav = $('#nav');
  const navLinks = $('#navLinks');
  const burger = $('#burger');
  const toTop = $('#toTop');
  const scrollProg = $('#scrollProgress');

  function closeMobileNav() {
    navLinks?.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
  }
  burger?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('#navLinks a').forEach((a) => a.addEventListener('click', closeMobileNav));
  document.addEventListener('click', (e) => {
    if (navLinks?.classList.contains('open') && !nav.contains(e.target)) {
      closeMobileNav();
    }
  });
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' }));

  const spyLinks = $$('#navLinks a');
  let scrollTick = false;
  function updateScroll() {
    scrollTick = false;
    const y = window.scrollY;
    nav?.classList.toggle('scrolled', y > 24);
    toTop?.classList.toggle('show', y > 480);

    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollProg) scrollProg.style.width = `${Math.min(100, (y / max) * 100).toFixed(2)}%`;

    let activeHref = '#top';
    const offset = y + 180;
    for (const link of spyLinks) {
      if (link.hidden) continue;
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#') || href === '#top') continue;
      const target = $(href);
      if (target && !target.hidden && target.offsetTop <= offset) {
        activeHref = href;
      }
    }
    spyLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === activeHref));
  }
  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  /* ---------- CURSOR GLOW ---------- */
  function initCursorGlow() {
    const glow = $('#cursorGlow');
    if (!glow || !window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;
    let tx = -500, ty = -500, cx = -500, cy = -500, raf = null;
    function loop() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      glow.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      if (Math.hypot(tx - cx, ty - cy) > 0.5) raf = requestAnimationFrame(loop);
      else raf = null;
    }
    window.addEventListener('pointermove', (e) => {
      if (!state.fx) return;
      body.classList.add('has-cursor');
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.addEventListener('pointerleave', () => body.classList.remove('has-cursor'));
  }

  /* ---------- HERO 3D TILT & KLIK FOTO ---------- */
  function initHero() {
    const visual = $('#heroVisual');
    const stack = $('#heroStack');
    if (visual && stack && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      visual.addEventListener('pointermove', (e) => {
        if (reduceMotion()) return;
        const r = visual.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        stack.style.setProperty('--ry', `${(px * 12).toFixed(2)}deg`);
        stack.style.setProperty('--rx', `${(-py * 12).toFixed(2)}deg`);
      });
      visual.addEventListener('pointerleave', () => {
        stack.style.setProperty('--rx', '0deg');
        stack.style.setProperty('--ry', '0deg');
      });
    }

    if (Array.isArray(SITE.heroPhotos) && SITE.heroPhotos.length) {
      const heroBtns = $$('#heroStack .pic');
      SITE.heroPhotos.slice(0, heroBtns.length).forEach((hp, i) => {
        const b = heroBtns[i];
        const im = b && $('img', b);
        if (!b || !im || !hp.src) return;
        b.dataset.heroSrc = hp.src;
        if (hp.alt) im.alt = hp.alt;
        if (hp.pos) im.style.objectPosition = hp.pos;
        if (im.getAttribute('src') !== hp.src) im.src = hp.src;
      });
    }

    $$('[data-hero-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const src = btn.dataset.heroSrc;
        const idx = PHOTOS.findIndex((p) => p.src === src);
        if (idx < 0) return;
        if (!state.visibleIndices.includes(idx)) filterGallery('all');
        const pos = state.visibleIndices.indexOf(idx);
        openLightbox(pos >= 0 ? pos : 0);
      });
    });

    const statPhotos = $('#statPhotos');
    if (statPhotos) {
      statPhotos.dataset.count = String(PHOTOS.length);
      statPhotos.textContent = String(PHOTOS.length);
    }

    initCountdown();
  }

  function initCountdown() {
    const box = $('#countdown');
    if (!box || !SITE.graduationDate) return;
    const target = new Date(`${SITE.graduationDate}T08:00:00`);
    if (Number.isNaN(target.getTime())) return;
    box.hidden = false;

    function render() {
      const diff = target.getTime() - Date.now();
      box.textContent = '';
      if (diff <= 0) {
        box.appendChild(el('div', { class: 'cd-box' }, [
          el('b', { text: 'LULUS!' }),
          el('span', { text: 'Selamat XII TKJ 2' })
        ]));
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hrs = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      [
        [days, 'Hari'],
        [pad2(hrs), 'Jam'],
        [pad2(mins), 'Menit'],
        [pad2(secs), 'Detik']
      ].forEach(([val, lbl]) => {
        box.appendChild(el('div', { class: 'cd-box' }, [
          el('b', { text: String(val) }),
          el('span', { text: lbl })
        ]));
      });
    }
    render();
    setInterval(render, 1000);
  }

  /* ---------- MARQUEE ---------- */
  function initMarquee() {
    const track = $('#marquee');
    const items = Array.isArray(SITE.marquee) && SITE.marquee.length ? SITE.marquee : ['XII TKJ 2'];
    if (!track) return;
    const frag = document.createDocumentFragment();
    for (let rep = 0; rep < 2; rep++) {
      items.forEach((txt) => {
        frag.appendChild(el('span', { class: 'marquee-item' }, [
          el('span', { text: txt }),
          svgUse('i-sparkle')
        ]));
      });
    }
    track.appendChild(frag);
  }

  /* ---------- GALERI ---------- */
  const galleryEl = $('#gallery');
  const chipsEl = $('#chips');
  let shotNodes = [];

  function initGallery() {
    if (!galleryEl) return;

    if (chipsEl) {
      const cFrag = document.createDocumentFragment();
      ALBUMS.forEach((a) => {
        const count = a.id === 'all' ? PHOTOS.length : PHOTOS.filter((p) => p.album === a.id).length;
        if (a.id !== 'all' && count === 0) return;
        const chip = el('button', {
          type: 'button',
          class: `chip${a.id === 'all' ? ' active' : ''}`,
          role: 'tab',
          'aria-selected': String(a.id === 'all'),
          'data-album': a.id
        }, [
          a.label,
          el('small', { text: String(count) })
        ]);
        chip.addEventListener('click', () => filterGallery(a.id));
        cFrag.appendChild(chip);
      });
      chipsEl.appendChild(cFrag);
    }

    const gFrag = document.createDocumentFragment();
    shotNodes = PHOTOS.map((p, idx) => {
      const thumb = el('img', {
        src: p.src,
        alt: p.caption || `Foto kenangan XII TKJ 2 #${idx + 1}`,
        width: p.w || '',
        height: p.h || '',
        loading: idx < 4 ? 'eager' : 'lazy',
        decoding: 'async',
        style: p.pos ? { objectPosition: p.pos } : {}
      });
      const zoomBadge = el('span', { class: 'shot-zoom', 'aria-hidden': 'true' }, [svgUse('i-zoom-in')]);
      const imgWrap = el('div', {
        class: 'shot-img',
        style: p.w && p.h ? { '--ar': `${p.w} / ${p.h}` } : {}
      }, [thumb, zoomBadge]);
      const cap = el('div', { class: 'shot-cap' }, [
        el('span', { class: 'num', text: pad2(idx + 1) }),
        el('span', { class: 'txt', text: p.caption || `Kenangan #${idx + 1}` }),
        el('span', { class: 'alb', text: ALBUM_MAP[p.album] || '' })
      ]);
      const btn = el('button', {
        type: 'button',
        class: 'shot-btn',
        'aria-label': `Lihat foto: ${p.caption || `Kenangan #${idx + 1}`}`
      }, [imgWrap, cap]);

      btn.addEventListener('click', () => {
        if (wasDragged) return;
        const pos = state.visibleIndices.indexOf(idx);
        openLightbox(pos >= 0 ? pos : 0);
      });

      const fig = el('figure', {
        class: 'shot',
        'data-album': p.album || 'all',
        'data-span': p.span || ''
      }, [btn]);
      fig.style.setProperty('--i', String(idx));
      const markLoaded = () => fig.classList.add('loaded');
      thumb.addEventListener('load', markLoaded, { once: true });
      thumb.addEventListener('error', markLoaded, { once: true });
      if (thumb.complete && thumb.naturalWidth) markLoaded();
      gFrag.appendChild(fig);
      return fig;
    });
    galleryEl.appendChild(gFrag);

    // Kontrol drag & tombol untuk layout strip
    let isDown = false, startX = 0, startLeft = 0, wasDragged = false;
    galleryEl.addEventListener('pointerdown', (e) => {
      if (state.layout !== 'strip' || e.pointerType === 'touch') return;
      isDown = true;
      wasDragged = false;
      startX = e.clientX;
      startLeft = galleryEl.scrollLeft;
      galleryEl.classList.add('dragging');
    });
    window.addEventListener('pointermove', (e) => {
      if (!isDown) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) wasDragged = true;
      galleryEl.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', () => {
      if (!isDown) return;
      isDown = false;
      galleryEl.classList.remove('dragging');
      setTimeout(() => { wasDragged = false; }, 60);
    });

    const step = () => Math.max(280, galleryEl.clientWidth * 0.72);
    $('#stripPrev')?.addEventListener('click', () => galleryEl.scrollBy({ left: -step(), behavior: 'smooth' }));
    $('#stripNext')?.addEventListener('click', () => galleryEl.scrollBy({ left: step(), behavior: 'smooth' }));

    $('#slideshowBtn')?.addEventListener('click', () => {
      if (!state.visibleIndices.length) return;
      openLightbox(0);
      startSlideshow();
    });
  }

  function filterGallery(albumId) {
    state.album = albumId;
    state.visibleIndices = [];
    shotNodes.forEach((node, idx) => {
      const show = albumId === 'all' || node.dataset.album === albumId;
      node.classList.toggle('hide', !show);
      if (show) state.visibleIndices.push(idx);
    });
    $$('#chips .chip').forEach((c) => {
      const on = c.dataset.album === albumId;
      c.classList.toggle('active', on);
      c.setAttribute('aria-selected', String(on));
    });
    if (state.layout === 'strip' && galleryEl) {
      galleryEl.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }

  /* ---------- LIGHTBOX ---------- */
  const lb = $('#lightbox');
  const lbImg = $('#lbImg');
  const lbCaption = $('#lbCaption');
  const lbCount = $('#lbCount');
  const lbAlbum = $('#lbAlbum');
  const lbDownload = $('#lbDownload');
  const lbThumbs = $('#lbThumbs');
  const lbPlay = $('#lbPlay');
  const lbProgress = $('#lbProgress');
  const lbStage = $('#lbStage');
  const SLIDE_MS = 3800;
  let slideRaf = null;
  let slideStart = 0;

  function buildThumbs() {
    if (!lbThumbs) return;
    lbThumbs.textContent = '';
    const frag = document.createDocumentFragment();
    state.visibleIndices.forEach((photoIdx, pos) => {
      const p = PHOTOS[photoIdx];
      const b = el('button', {
        type: 'button',
        'aria-label': `Pilih foto ${pos + 1}`
      }, [
        el('img', {
          src: p.src,
          alt: '',
          loading: 'lazy',
          style: p.pos ? { objectPosition: p.pos } : {}
        })
      ]);
      b.addEventListener('click', () => {
        showSlide(pos);
        if (state.lbPlaying) restartSlideshowTimer();
      });
      frag.appendChild(b);
    });
    lbThumbs.appendChild(frag);
  }

  function setZoom(on) {
    state.lbZoom = !!on;
    lb?.classList.toggle('zoomed', state.lbZoom);
    $('#lbZoom')?.setAttribute('aria-label', state.lbZoom ? 'Perkecil foto' : 'Perbesar foto');
  }

  function showSlide(pos, immediate = false) {
    const total = state.visibleIndices.length;
    if (!total) return;
    state.lbPos = ((pos % total) + total) % total;
    const photoIdx = state.visibleIndices[state.lbPos];
    const p = PHOTOS[photoIdx];
    setZoom(false);

    const apply = () => {
      lbImg.src = p.src;
      lb.style.setProperty('--lb-photo', `url("${p.src}")`);
      lbImg.alt = p.caption || `Foto XII TKJ 2 #${photoIdx + 1}`;
      lbCaption.textContent = p.caption || '';
      lbCount.textContent = `${pad2(state.lbPos + 1)} / ${pad2(total)}`;
      if (lbAlbum) lbAlbum.textContent = ALBUM_MAP[p.album] || '';
      if (lbDownload) {
        lbDownload.href = p.src;
        lbDownload.download = `xii-tkj-2-${pad2(photoIdx + 1)}.jpeg`;
      }
      lbImg.classList.remove('swap');
    };

    if (immediate || reduceMotion()) {
      apply();
    } else {
      lbImg.classList.add('swap');
      setTimeout(apply, 130);
    }

    const thumbs = $$('#lbThumbs button');
    thumbs.forEach((t, i) => {
      const on = i === state.lbPos;
      t.classList.toggle('on', on);
      if (on) t.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
    });

    // Preload foto berikutnya & sebelumnya
    [-1, 1].forEach((d) => {
      const nIdx = state.visibleIndices[((state.lbPos + d) + total) % total];
      if (PHOTOS[nIdx]) {
        const pre = new Image();
        pre.src = PHOTOS[nIdx].src;
      }
    });
  }

  function openLightbox(pos) {
    if (!lb || !state.visibleIndices.length) return;
    closePanel();
    closeMobileNav();
    state.lbOpen = true;
    buildThumbs();
    showSlide(pos, true);
    body.classList.add('lb-open');
    lb.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    if (!state.lbOpen) return;
    stopSlideshow();
    setZoom(false);
    state.lbOpen = false;
    body.classList.remove('lb-open');
    lb.setAttribute('aria-hidden', 'true');
  }

  function updatePlayIcon() {
    if (!lbPlay) return;
    lbPlay.textContent = '';
    lbPlay.appendChild(svgUse(state.lbPlaying ? 'i-pause' : 'i-play'));
    lbPlay.setAttribute('aria-label', state.lbPlaying ? 'Jeda slideshow' : 'Putar slideshow');
  }

  function restartSlideshowTimer() {
    cancelAnimationFrame(slideRaf);
    slideStart = performance.now();
    function tick(now) {
      if (!state.lbPlaying) return;
      const pct = Math.min(1, (now - slideStart) / SLIDE_MS);
      if (lbProgress) lbProgress.style.width = `${(pct * 100).toFixed(2)}%`;
      if (pct >= 1) {
        showSlide(state.lbPos + 1);
        slideStart = performance.now();
      }
      slideRaf = requestAnimationFrame(tick);
    }
    slideRaf = requestAnimationFrame(tick);
  }

  function startSlideshow() {
    if (state.visibleIndices.length <= 1) return;
    state.lbPlaying = true;
    setZoom(false);
    updatePlayIcon();
    restartSlideshowTimer();
  }

  function stopSlideshow() {
    state.lbPlaying = false;
    cancelAnimationFrame(slideRaf);
    if (lbProgress) lbProgress.style.width = '0';
    updatePlayIcon();
  }

  function initLightboxEvents() {
    $('#lbClose')?.addEventListener('click', closeLightbox);
    $('#lbPrev')?.addEventListener('click', () => {
      showSlide(state.lbPos - 1);
      if (state.lbPlaying) restartSlideshowTimer();
    });
    $('#lbNext')?.addEventListener('click', () => {
      showSlide(state.lbPos + 1);
      if (state.lbPlaying) restartSlideshowTimer();
    });
    $('#lbPlay')?.addEventListener('click', () => (state.lbPlaying ? stopSlideshow() : startSlideshow()));
    $('#lbZoom')?.addEventListener('click', () => {
      if (state.lbPlaying) stopSlideshow();
      setZoom(!state.lbZoom);
    });
    lbImg?.addEventListener('click', () => {
      if (state.lbPlaying) stopSlideshow();
      setZoom(!state.lbZoom);
    });
    lb?.addEventListener('click', (e) => {
      if (e.target === lb || e.target === lbStage) closeLightbox();
    });

    // Swipe sentuh
    let sx = 0, sy = 0;
    lbStage?.addEventListener('touchstart', (e) => {
      if (state.lbZoom || e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    lbStage?.addEventListener('touchend', (e) => {
      if (state.lbZoom || !sx) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      sx = 0;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        showSlide(state.lbPos + (dx < 0 ? 1 : -1));
        if (state.lbPlaying) restartSlideshowTimer();
      }
    }, { passive: true });
  }

  /* ---------- TIMELINE ---------- */
  function initTimeline() {
    const list = $('#timeline');
    const items = Array.isArray(SITE.timeline) ? SITE.timeline : [];
    if (!list) return;
    const frag = document.createDocumentFragment();
    items.forEach((it, i) => {
      const li = el('li', { class: 'tl-item reveal', style: { '--rd': `${(i * 0.08).toFixed(2)}s` } }, [
        el('div', { class: 'tl-card' }, [
          el('span', { class: 'tl-tag', text: it.tag }),
          el('h3', { text: it.title }),
          el('p', { text: it.text })
        ])
      ]);
      frag.appendChild(li);
    });
    list.appendChild(frag);
  }

  /* ---------- QUOTES & MODAL TULIS PESAN ---------- */
  const quoteTrack = $('#quoteTrack');
  const qDots = $('#qDots');
  let quoteTimer = null;

  function loadSavedQuotes() {
    try {
      const raw = localStorage.getItem('xiitkj2:quotes');
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((q) => q && typeof q.text === 'string' && typeof q.by === 'string').slice(0, 30);
    } catch (_) {
      return [];
    }
  }

  function renderQuotes(goToIndex = 0) {
    if (!quoteTrack || !qDots) return;
    quoteTrack.textContent = '';
    qDots.textContent = '';

    const qFrag = document.createDocumentFragment();
    const dFrag = document.createDocumentFragment();
    state.quotes.forEach((q, i) => {
      const card = el('blockquote', { class: 'quote' }, [
        el('p', { text: q.text }),
        el('cite', { text: `— ${q.by}` })
      ]);
      qFrag.appendChild(card);

      const dot = el('button', {
        type: 'button',
        role: 'tab',
        'aria-label': `Pesan ${i + 1}`
      });
      dot.addEventListener('click', () => {
        showQuote(i);
        resetQuoteTimer();
      });
      dFrag.appendChild(dot);
    });
    quoteTrack.appendChild(qFrag);
    qDots.appendChild(dFrag);
    showQuote(goToIndex);
  }

  function showQuote(idx) {
    const total = state.quotes.length;
    if (!total) return;
    state.quoteIndex = ((idx % total) + total) % total;
    $$('#quoteTrack .quote').forEach((q, i) => q.classList.toggle('on', i === state.quoteIndex));
    $$('#qDots button').forEach((d, i) => {
      const on = i === state.quoteIndex;
      d.classList.toggle('on', on);
      d.setAttribute('aria-selected', String(on));
    });
  }

  function resetQuoteTimer() {
    clearInterval(quoteTimer);
    if (state.quotes.length <= 1) return;
    quoteTimer = setInterval(() => {
      if (state.lbOpen || body.classList.contains('modal-open')) return;
      showQuote(state.quoteIndex + 1);
    }, 6500);
  }

  function initQuotes() {
    const base = Array.isArray(SITE.quotes) ? SITE.quotes : [];
    const saved = loadSavedQuotes();
    state.quotes = [...base, ...saved];
    renderQuotes(0);

    $('#qPrev')?.addEventListener('click', () => { showQuote(state.quoteIndex - 1); resetQuoteTimer(); });
    $('#qNext')?.addEventListener('click', () => { showQuote(state.quoteIndex + 1); resetQuoteTimer(); });

    const wrap = $('#quotes');
    wrap?.addEventListener('mouseenter', () => clearInterval(quoteTimer));
    wrap?.addEventListener('mouseleave', resetQuoteTimer);

    let qx = 0;
    wrap?.addEventListener('touchstart', (e) => { qx = e.touches[0].clientX; }, { passive: true });
    wrap?.addEventListener('touchend', (e) => {
      if (!qx) return;
      const dx = e.changedTouches[0].clientX - qx;
      qx = 0;
      if (Math.abs(dx) > 45) {
        showQuote(state.quoteIndex + (dx < 0 ? 1 : -1));
        resetQuoteTimer();
      }
    }, { passive: true });

    resetQuoteTimer();

    // Modal form pesan
    const msgModal = $('#msgModal');
    const msgName = $('#msgName');
    const msgText = $('#msgText');
    const msgForm = $('#msgForm');

    function openMsgModal() {
      body.classList.add('modal-open');
      msgModal?.setAttribute('aria-hidden', 'false');
      setTimeout(() => msgName?.focus(), 120);
    }
    function closeMsgModal() {
      body.classList.remove('modal-open');
      msgModal?.setAttribute('aria-hidden', 'true');
    }
    window.__closeMsgModal = closeMsgModal;

    $('#writeMsgBtn')?.addEventListener('click', openMsgModal);
    $('#msgClose')?.addEventListener('click', closeMsgModal);
    $('#msgCancel')?.addEventListener('click', closeMsgModal);
    $('#msgBackdrop')?.addEventListener('click', closeMsgModal);

    msgForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (msgName.value || '').trim().slice(0, 40);
      const text = (msgText.value || '').trim().slice(0, 260);
      if (!name || !text) return;
      const entry = { by: name, text };
      const nextSaved = [...loadSavedQuotes(), entry].slice(-30);
      try { localStorage.setItem('xiitkj2:quotes', JSON.stringify(nextSaved)); } catch (_) {}
      state.quotes = [...base, ...nextSaved];
      renderQuotes(state.quotes.length - 1);
      resetQuoteTimer();
      msgForm.reset();
      closeMsgModal();
      launchConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 70);
      showToast('Pesanmu berhasil ditambahkan!');
    });
  }

  /* ---------- ANGGOTA KELAS (OPSIONAL) ---------- */
  function initMembers() {
    const members = Array.isArray(SITE.members) ? SITE.members : [];
    const sec = $('#keluarga');
    const navLink = $('#navFamily');
    const grid = $('#members');
    if (!members.length || !sec || !grid) return;

    sec.hidden = false;
    if (navLink) navLink.hidden = false;
    const frag = document.createDocumentFragment();
    members.forEach((m) => {
      const initials = (m.name || '?').trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
      const avatar = el('div', { class: 'avatar' },
        m.photo ? [el('img', { src: m.photo, alt: m.name, loading: 'lazy' })] : [initials]
      );
      frag.appendChild(el('div', { class: 'member' }, [
        avatar,
        el('b', { text: m.name || '' }),
        el('span', { text: m.role || '' })
      ]));
    });
    grid.appendChild(frag);
  }

  /* ---------- REVEAL & COUNTER ---------- */
  function initRevealAndCounters() {
    const reveals = $$('.reveal');
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      reveals.forEach((r) => r.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

    reveals.forEach((r) => io.observe(r));

    const stats = $('#stats');
    if (stats) {
      const sio = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        sio.disconnect();
        $$('b[data-count]', stats).forEach((b) => {
          const goal = parseInt(b.dataset.count, 10);
          if (!goal) return;
          const dur = 900;
          const start = performance.now();
          function tick(now) {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            b.textContent = String(Math.max(1, Math.round(goal * eased)));
            if (t < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.4 });
      sio.observe(stats);
    }
  }

  /* ---------- KONFETI ---------- */
  const canvas = $('#confetti');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];
  let confRaf = null;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas, { passive: true });
  resizeCanvas();

  function launchConfetti(x = window.innerWidth / 2, y = window.innerHeight * 0.5, count = 110) {
    if (!ctx || reduceMotion()) return;
    const colors = CONFETTI_PALETTES[state.style] || CONFETTI_PALETTES.gold;
    const isComic = state.style === 'comic';
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 11;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5.5,
        w: 6 + Math.random() * 7,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.28,
        color: colors[i % colors.length],
        stroke: isComic,
        life: 1,
        decay: 0.008 + Math.random() * 0.009
      });
    }
    if (!confRaf) confRaf = requestAnimationFrame(stepConfetti);
  }

  function stepConfetti() {
    if (!ctx) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles = particles.filter((p) => p.life > 0 && p.y < window.innerHeight + 40);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24;
      p.vx *= 0.99;
      p.rot += p.vr;
      p.life -= p.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      if (p.stroke) {
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }
    if (particles.length) confRaf = requestAnimationFrame(stepConfetti);
    else confRaf = null;
  }

  function bindParty(sel) {
    const btn = $(sel);
    btn?.addEventListener('click', () => {
      const r = btn.getBoundingClientRect();
      launchConfetti(r.left + r.width / 2, r.top + r.height / 2, 120);
      setTimeout(() => launchConfetti(window.innerWidth * 0.22, window.innerHeight * 0.3, 60), 160);
      setTimeout(() => launchConfetti(window.innerWidth * 0.78, window.innerHeight * 0.3, 60), 280);
    });
  }

  /* ---------- SHORTCUT KEYBOARD ---------- */
  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    const typing = tag === 'INPUT' || tag === 'TEXTAREA';

    if (e.key === 'Escape') {
      if (state.lbOpen) {
        if (state.lbZoom) setZoom(false);
        else closeLightbox();
      } else if (body.classList.contains('modal-open')) {
        window.__closeMsgModal && window.__closeMsgModal();
      } else if (body.classList.contains('panel-open')) {
        closePanel();
      } else if (navLinks?.classList.contains('open')) {
        closeMobileNav();
      }
      return;
    }

    if (state.lbOpen) {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        showSlide(state.lbPos + 1);
        if (state.lbPlaying) restartSlideshowTimer();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showSlide(state.lbPos - 1);
        if (state.lbPlaying) restartSlideshowTimer();
      } else if (e.key === ' ') {
        e.preventDefault();
        state.lbPlaying ? stopSlideshow() : startSlideshow();
      } else if (e.key.toLowerCase() === 'z') {
        if (state.lbPlaying) stopSlideshow();
        setZoom(!state.lbZoom);
      }
      return;
    }

    if (!typing && e.key.toLowerCase() === 'c') {
      launchConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 110);
    }
  });

  /* ---------- INIT ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initStars();
  initThemePickers();
  initHero();
  initMarquee();
  initGallery();
  initLightboxEvents();
  initTimeline();
  initQuotes();
  initMembers();
  initCursorGlow();
  initRevealAndCounters();
  bindParty('#partyBtn');
  bindParty('#partyBtn2');
  bindParty('#heroBurst');
})();
