/* Premium NW — interactions. Content is all in the HTML; this only adds motion and behaviour. */
(() => {
  const d = document, root = d.documentElement;
  root.classList.remove('no-js'); root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = d) => c.querySelector(s), $$ = (s, c = d) => [...c.querySelectorAll(s)];

  /* Header state + mobile call bar */
  const header = $('.header'), callbar = $('.callbar');
  const onScroll = () => {
    const y = scrollY;
    header && header.classList.toggle('scrolled', y > 10);
    callbar && callbar.classList.toggle('show', y > 500);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Mega menu */
  $$('.has-menu').forEach(m => {
    const b = $('button', m);
    let t;
    const open = v => { m.classList.toggle('open', v); b.setAttribute('aria-expanded', v); };
    b.addEventListener('click', () => open(!m.classList.contains('open')));
    m.addEventListener('mouseenter', () => { clearTimeout(t); open(true); });
    m.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 180); });
    d.addEventListener('keydown', e => e.key === 'Escape' && open(false));
  });

  /* Drawer */
  const drawer = $('.drawer');
  $$('[data-drawer]').forEach(b => b.addEventListener('click', () => {
    const o = !drawer.classList.contains('open');
    drawer.classList.toggle('open', o); d.body.style.overflow = o ? 'hidden' : '';
  }));
  drawer && $$('a', drawer).forEach(a => a.addEventListener('click', () => { drawer.classList.remove('open'); d.body.style.overflow = ''; }));

  /* Button glow follows cursor */
  d.addEventListener('pointermove', e => {
    const b = e.target.closest && e.target.closest('.btn'); if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', e.clientX - r.left + 'px'); b.style.setProperty('--my', e.clientY - r.top + 'px');
  });

  /* Split headlines into words */
  $$('.split').forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.append(p); return; }
          const w = d.createElement('span'); w.className = 'w';
          const s = d.createElement('span'); s.textContent = p; s.style.setProperty('--wi', i++);
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(el);
  });

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  // With the first-visit intro showing, hold the page reveals until it lifts so they aren't wasted behind it.
  const introing = root.classList.contains('show-intro');
  const startReveals = () => $$('[data-reveal], .split').forEach(el => io.observe(el));
  introing ? setTimeout(startReveals, 2100) : startReveals();

  /* PNW mark: header logo draws itself after load (or after the intro), replays on hover; footer mark draws on scroll-in */
  const replay = el => { el.classList.remove('play'); void el.getBoundingClientRect(); el.classList.add('play'); };
  if (!reduce) {
    const hl = $('.logo-header');
    if (hl) {
      if (introing) setTimeout(() => replay(hl), 2300);
      let busy = false;
      hl.addEventListener('mouseenter', () => { if (busy) return; busy = true; replay(hl); setTimeout(() => busy = false, 1700); });
    }
    const fm = $('.footer-mark');
    if (fm) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { replay(fm); o.disconnect(); } }, { threshold: .4 }).observe(fm);
  }

  /* Back to top: progress fills the diamond outline */
  const tt = $('.to-top');
  if (tt) {
    let raf = 0;
    const upd = () => { raf = 0; const max = d.documentElement.scrollHeight - innerHeight; tt.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(3) : 0); tt.classList.toggle('show', scrollY > 700); };
    addEventListener('scroll', () => raf || (raf = requestAnimationFrame(upd)), { passive: true }); upd();
    tt.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  }

  /* Counters */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = parseFloat(el.dataset.count), suf = el.dataset.suffix || '', pre = el.dataset.prefix || '';
    if (reduce) { el.textContent = pre + to.toLocaleString() + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = t => {
      const p = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - p, 4)));
      el.textContent = pre + v.toLocaleString() + suf; if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* Orbit: service photos travel around a tilted ring (projected ellipse).
     The centre lens spotlights whichever photo is passing the front; hover (desktop)
     or first tap (touch) pins a service there, and a second tap opens its page. */
  $$('.orbit').forEach(orbit => {
    const pucks = $$('.puck', orbit), lens = $('.lens', orbit);
    if (!pucks.length || !lens) return;
    const lensPh = $('.lens-ph', lens), lensTx = $('.lens-tx', lens);
    const defTx = lensTx.innerHTML, defHref = lens.getAttribute('href'), defLabel = lens.getAttribute('aria-label');
    const tiltX = 60 * Math.PI / 180, rotZ = -24 * Math.PI / 180;
    let a = 0, speed = reduce ? 0 : 0.0016, paused = false, last = performance.now(), visible = true;
    let pointer = 'mouse', pinned = null, current = null, lastSwap = performance.now() + 1200;

    const setLens = p => {
      if (p === current) return; current = p;
      pucks.forEach(o => o.classList.toggle('front', o === p && !pinned));
      if (!p) { lens.classList.remove('has-ph'); lensTx.innerHTML = defTx; lens.setAttribute('href', defHref); lens.setAttribute('aria-label', defLabel); }
      else {
        lensPh.style.backgroundImage = `url("${p.dataset.preview}")`;
        lens.classList.add('has-ph'); lens.setAttribute('href', p.getAttribute('href')); lens.setAttribute('aria-label', 'View ' + p.dataset.name);
        lensTx.innerHTML = `<small>${p.dataset.kicker}</small><strong>${p.dataset.name}</strong><span>${pointer === 'mouse' ? 'View service' : 'Tap again to open'} →</span>`;
      }
      lensTx.classList.remove('swap'); void lensTx.offsetWidth; lensTx.classList.add('swap');
    };
    const pin = p => { pinned = p; paused = !!p; pucks.forEach(o => o.classList.toggle('active', o === p)); if (p) { current = null; setLens(p); } };

    const place = () => {
      const w = orbit.clientWidth, R = w * 0.5 - (w < 500 ? 30 : 46), cx = w / 2, cy = w / 2;
      pucks.forEach((p, i) => {
        const t = a + i * (Math.PI * 2 / pucks.length);
        let x = Math.cos(t) * R, y = Math.sin(t) * R; const z = y * Math.sin(tiltX);
        y = y * Math.cos(tiltX);
        const X = x * Math.cos(rotZ) - y * Math.sin(rotZ), Y = x * Math.sin(rotZ) + y * Math.cos(rotZ);
        const depth = (z / R + 1) / 2; p._depth = depth; // 0 back .. 1 front
        p.style.transform = `translate(${cx + X}px, ${cy + Y}px) scale(${0.7 + depth * 0.42})`;
        p.style.zIndex = depth > .5 ? 7 : 3;
        p.style.opacity = .5 + depth * .5;
        p.style.filter = depth < .35 ? `blur(${(.35 - depth) * 4}px)` : '';
        const g = p.firstElementChild, px = cx + X, py = cy + Y; // motion-blur ghost trails behind travel
        if (g && p._x !== undefined) g.style.transform = `rotate(${Math.atan2(py - p._y, px - p._x)}rad) translateX(-34px) scaleX(${speed && !paused ? 1.9 : 0.01})`;
        p._x = px; p._y = py;
      });
    };
    const loop = now => {
      const dt = Math.min(50, now - last); last = now;
      if (visible) {
        if (!paused) a += speed * dt / 16;
        place();
        if (!pinned && now - lastSwap > 3200) { // spotlight the photo nearest the front
          lastSwap = now;
          setLens(reduce ? pucks[(pucks.indexOf(current) + 1) % pucks.length] : pucks.reduce((m, p) => p._depth > m._depth ? p : m));
        }
      }
      requestAnimationFrame(loop);
    };
    new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(orbit);
    orbit.addEventListener('pointerdown', e => pointer = e.pointerType || 'mouse', true);
    pucks.forEach(p => {
      p.addEventListener('mouseenter', () => { if (pointer === 'mouse') pin(p); });
      p.addEventListener('mouseleave', () => { if (pointer === 'mouse') { pin(null); lastSwap = performance.now(); } });
      p.addEventListener('focus', () => pin(p));
      p.addEventListener('blur', () => { if (pointer === 'mouse') pin(null); });
      p.addEventListener('click', e => { if (pointer !== 'mouse' && pinned !== p) { e.preventDefault(); pin(p); } });
    });
    d.addEventListener('pointerdown', e => { if (pinned && !orbit.contains(e.target)) { pin(null); lastSwap = performance.now(); } });
    // warm the cache for lens photos once the page is idle
    setTimeout(() => pucks.forEach(p => { const i = new Image(); i.src = p.dataset.preview; }), 1500);
    requestAnimationFrame(loop);
  });

  /* Stacked service cards: earlier cards shrink and dim as the next slides over */
  const cards = $$('.stack-card');
  if (cards.length && !reduce) {
    const upd = () => {
      cards.forEach((c, i) => {
        const next = cards[i + 1]; const inner = c.firstElementChild;
        if (!next) return;
        const r = next.getBoundingClientRect(), vh = innerHeight;
        const p = Math.min(1, Math.max(0, 1 - (r.top - 120) / (vh * .7)));
        inner.style.transform = `scale(${1 - p * .06})`;
        inner.style.filter = `brightness(${1 - p * .12})`;
      });
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* Parallax band */
  const band = $('.band img');
  if (band && !reduce) {
    const upd = () => {
      const r = band.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      band.style.transform = `translateY(${(r.top / innerHeight) * -8}%)`;
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  }

  /* Process line fills with scroll */
  $$('.process').forEach(pr => {
    const steps = $$('.step', pr);
    const upd = () => {
      const r = pr.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / (r.height + innerHeight * .25)));
      pr.style.setProperty('--p', p);
      steps.forEach((s, i) => s.classList.toggle('on', p >= i / (steps.length - 1) - .02));
    };
    addEventListener('scroll', upd, { passive: true }); upd();
  });

  /* Work scroller: buttons + drag */
  $$('[data-scroller]').forEach(sc => {
    const id = sc.dataset.scroller;
    $$(`[data-scroll="${id}"]`).forEach(b => b.addEventListener('click', () =>
      sc.scrollBy({ left: (b.dataset.dir === 'prev' ? -1 : 1) * sc.clientWidth * .6, behavior: 'smooth' })));
    let down = false, sx, sl;
    sc.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = sc.scrollLeft; sc.style.scrollSnapType = 'none'; });
    addEventListener('pointerup', () => { if (down) { down = false; sc.style.scrollSnapType = ''; } });
    sc.addEventListener('pointermove', e => { if (down) sc.scrollLeft = sl - (e.clientX - sx); });
  });

  /* Same-day cutoff (noon, Pacific time) */
  const cut = $$('[data-cutoff]');
  if (cut.length) {
    const upd = () => {
      const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
      const noon = new Date(now); noon.setHours(12, 0, 0, 0);
      const day = now.getDay(), open = day !== 0 && now < noon;
      let title, line;
      if (open) {
        const m = Math.floor((noon - now) / 60000), h = Math.floor(m / 60);
        title = 'Same-day install available'; line = `Book in the next ${h ? h + 'h ' : ''}${m % 60}m`;
      } else { title = 'Next install: tomorrow AM'; line = 'Book tonight, hot water by lunch'; }
      cut.forEach(el => { $('[data-ct]', el).textContent = title; $('[data-cl]', el).textContent = line; });
    };
    upd(); setInterval(upd, 30000);
  }

  /* Tank temperature readout */
  $$('[data-temp]').forEach(el => {
    if (reduce) { el.textContent = '120°F'; return; }
    let v = 52; const tank = el.closest('section');
    const water = tank && $('.water-fill', tank);
    const tick = () => {
      v = v >= 120 ? 52 : v + 1;
      el.textContent = v + '°F';
      if (water) water.style.setProperty('--heat', (v - 52) / 68);
      setTimeout(tick, v === 120 ? 2600 : 45);
    };
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); tick(); } }).observe(el);
  });

  /* Water heater price configurator */
  const cfg = $('[data-config]');
  if (cfg) {
    const prices = {
      electric: { lowboy40: 2300, reg40: 2100, reg50: 2100, tall80: 3500 },
      gas: { lowboy40: 2450, reg40: 2250, reg50: 2250, tall80: 3650 }
    };
    const dims = { lowboy40: 0.66, reg40: 0.8, reg50: 0.88, tall80: 1 };
    const names = { lowboy40: '40 gal · Low boy', reg40: '40 gal · Regular', reg50: '50 gal · Regular', tall80: '80 gal · Tall' };
    let fuel = 'electric', size = 'reg50';
    const amt = $('[data-amt]', cfg), tag = $('[data-tag]', cfg), svg = $('.cfg-visual .tank-svg', cfg);
    const seg = $('.seg', cfg), thumb = $('.thumb', seg);
    const moveThumb = () => { const b = $('[aria-pressed=true]', seg); thumb.style.left = b.offsetLeft + 'px'; thumb.style.width = b.offsetWidth + 'px'; };
    let shown = prices[fuel][size];
    const render = () => {
      const to = prices[fuel][size], from = shown; shown = to;
      if (reduce) amt.textContent = '$' + to.toLocaleString();
      else { const t0 = performance.now(); const tk = t => { const p = Math.min(1, (t - t0) / 600), e = 1 - Math.pow(1 - p, 3); amt.textContent = '$' + Math.round(from + (to - from) * e).toLocaleString(); if (p < 1) requestAnimationFrame(tk); }; requestAnimationFrame(tk); }
      tag.textContent = `${fuel === 'gas' ? 'Natural gas' : 'Electric'} · ${names[size]}`;
      svg.style.transform = `scale(${dims[size]})`;
      const say = $('[data-say]', cfg), mp = $('.m-price', cfg);
      if (say) { say.innerHTML = `$${to.toLocaleString()} installed. <b>${to >= 3500 ? 'Big tank, same promise!' : 'No surprises!'}</b>`; mp.classList.remove('pop'); void mp.offsetWidth; mp.classList.add('pop'); }
      svg.classList.toggle('is-gas', fuel === 'gas');
      $$('.only-gas', svg).forEach(g => g.style.display = fuel === 'gas' ? '' : 'none');
      $$('.only-elec', svg).forEach(g => g.style.display = fuel === 'gas' ? 'none' : '');
      moveThumb();
    };
    $$('button', seg).forEach(b => b.addEventListener('click', () => { fuel = b.dataset.fuel; $$('button', seg).forEach(x => x.setAttribute('aria-pressed', x === b)); render(); }));
    $$('.sizes button', cfg).forEach(b => b.addEventListener('click', () => { size = b.dataset.size; $$('.sizes button', cfg).forEach(x => x.setAttribute('aria-pressed', x === b)); render(); }));
    addEventListener('resize', moveThumb); render(); setTimeout(moveThumb, 300);
  }

  /* Tank vs tankless helper */
  const quiz = $('[data-quiz]');
  if (quiz) {
    const cols = $$('.compare .col');
    $$('button', quiz).forEach(b => b.addEventListener('click', () => {
      $$('button', quiz).forEach(x => x.setAttribute('aria-pressed', x === b));
      const pick = b.dataset.pick; cols.forEach(c => c.classList.toggle('pick', c.dataset.col === pick));
      const say = $('[data-quiz-say]');
      if (say) say.closest('.quiz-wrap').classList.add('said');
      if (say) say.innerHTML = pick === 'tank' ? 'Good call. <b>A tank is usually the fit.</b>' : 'Nice! <b>Tankless could be your match.</b>';
    }));
  }

  /* Multi-step estimate form (front-end only in the prototype) */
  $$('.qform').forEach(f => {
    const steps = $$('.qstep', f), bars = $$('.prog i', f); let i = 0;
    const go = (n, focus = true) => {
      i = n; steps.forEach((s, k) => s.classList.toggle('on', k === i)); bars.forEach((b, k) => b.classList.toggle('on', k <= i));
      const first = $('input,button', steps[i]); focus && first && first.focus({ preventScroll: true });
    };
    $$('[data-next]', f).forEach(b => b.addEventListener('click', () => {
      const req = $$('[required]', steps[i]).filter(x => !x.checkValidity());
      if (req.length) { req[0].reportValidity(); return; }
      go(i + 1);
    }));
    $$('[data-back]', f).forEach(b => b.addEventListener('click', () => go(Math.max(0, i - 1))));
    $$('.opts input[type=radio]', f).forEach(r => r.addEventListener('change', () => setTimeout(() => i < steps.length - 2 && go(i + 1), 260)));
    f.addEventListener('submit', e => { e.preventDefault(); const req = $$('[required]', steps[i]).filter(x => !x.checkValidity()); if (req.length) { req[0].reportValidity(); return; } go(steps.length - 1); });
    go(0, false);
  });

  d.querySelectorAll('[data-year]').forEach(e => e.textContent = new Date().getFullYear());
})();
