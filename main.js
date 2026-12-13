(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const EMAIL = 'lohithkumar2107@gmail.com';

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* ---------- Welcome intro (multilingual hello, from the previous portfolio) ---------- */
  const GREETINGS = [
    { text: 'வணக்கம்', lang: 'ta', font: "'Nirmala UI','Tamil Sangam MN','Noto Sans Tamil',sans-serif", size: 118 },
    { text: 'Hello', lang: 'en', latin: true, size: 190 },
    { text: 'Bonjour', lang: 'fr', latin: true, size: 180 },
    { text: 'Hola', lang: 'es', latin: true, size: 190 },
    { text: 'नमस्ते', lang: 'hi', font: "'Nirmala UI','Kohinoor Devanagari','Noto Sans Devanagari',sans-serif", size: 130 },
    { text: 'こんにちは', lang: 'ja', font: "'Hiragino Sans','Yu Gothic UI','Meiryo',sans-serif", size: 108 },
    { text: 'Ciao', lang: 'it', latin: true, size: 190 },
    { text: 'Olá', lang: 'pt', latin: true, size: 190 },
    { text: '안녕하세요', lang: 'ko', font: "'Apple SD Gothic Neo','Malgun Gothic',sans-serif", size: 108 },
    { text: 'مرحبا', lang: 'ar', font: "'Geeza Pro','Tahoma','Noto Naskh Arabic',sans-serif", size: 150 }
  ];
  const BOOT_MS = 380, STEP_MS = 210, OVERLAP_MS = 120, WELCOME_AUTO_MS = 1150, EXIT_MS = 620, SAFETY_MS = 7000;
  const intro = $('#intro'), boot = $('#introBoot'), greetBox = $('#introGreet'),
    welcome = $('#introWelcome'), replayBtn = $('#introReplay');
  const SVGNS = 'http://www.w3.org/2000/svg';
  let introTimers = [], introPhase = 'done';
  const later = (fn, ms) => introTimers.push(setTimeout(fn, ms));
  const clearIntro = () => { introTimers.forEach(clearTimeout); introTimers = []; };

  function greetSvg(g, i) {
    const svg = document.createElementNS(SVGNS, 'svg');
    svg.setAttribute('viewBox', '0 0 900 260');
    svg.setAttribute('class', 'lk-greet');
    svg.setAttribute('lang', g.lang);
    svg.style.animationDuration = (STEP_MS + OVERLAP_MS) + 'ms';
    svg.innerHTML =
      `<defs><linearGradient id="lk-g-${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F4ECE2"/><stop offset="1" stop-color="#F94137"/></linearGradient>` +
      `<clipPath id="lk-clip-${i}"><rect class="lk-sweep" x="0" y="0" width="900" height="260" style="animation-duration:${STEP_MS}ms"/></clipPath></defs>` +
      `<g clip-path="url(#lk-clip-${i})"><text class="lk-ink${g.latin ? ' lk-latin' : ''}" x="450" y="170" text-anchor="middle" font-size="${g.size}"></text></g>`;
    const t = svg.querySelector('text');
    t.textContent = g.text;
    t.style.animationDuration = STEP_MS + 'ms';
    t.style.stroke = `url(#lk-g-${i})`;
    if (g.font) t.style.fontFamily = g.font;
    return svg;
  }

  function revealPage() {
    document.body.classList.remove('locked');
    document.body.classList.add('is-ready');
  }

  function finishIntro() {
    if (introPhase === 'exit' || introPhase === 'done') return;
    clearIntro();
    try { sessionStorage.setItem('lk-intro', '1'); } catch (e) {}
    introPhase = 'exit';
    intro.classList.add('is-exit');
    revealPage();
    later(() => {
      introPhase = 'done';
      intro.style.display = 'none';
      replayBtn.hidden = false;
    }, EXIT_MS);
  }

  function playIntro() {
    clearIntro();
    document.documentElement.removeAttribute('data-intro');
    introPhase = 'boot';
    intro.style.display = '';
    intro.classList.remove('is-exit');
    replayBtn.hidden = true;
    welcome.hidden = true;
    greetBox.innerHTML = '';
    // restart the boot animation
    boot.style.display = 'none'; void boot.offsetWidth; boot.style.display = '';
    document.body.classList.add('locked');
    $('#introSkip').focus({ preventScroll: true });

    later(() => { introPhase = 'greet'; boot.style.display = 'none'; }, BOOT_MS);
    GREETINGS.forEach((g, i) => later(() => {
      // keep the previous word while the new one fades in, then drop it
      [...greetBox.children].slice(0, -1).forEach(n => n.remove());
      greetBox.appendChild(greetSvg(g, i));
    }, BOOT_MS + i * STEP_MS));
    const welcomeAt = BOOT_MS + GREETINGS.length * STEP_MS;
    later(() => { introPhase = 'welcome'; greetBox.innerHTML = ''; welcome.hidden = false; }, welcomeAt);
    later(finishIntro, welcomeAt + WELCOME_AUTO_MS);
    later(finishIntro, SAFETY_MS);
  }

  $('#introSkip').addEventListener('click', e => { e.stopPropagation(); finishIntro(); });
  $('#introContinue').addEventListener('click', e => { e.stopPropagation(); finishIntro(); });
  intro.addEventListener('click', () => { if (introPhase === 'welcome') finishIntro(); });
  window.addEventListener('keydown', e => {
    if ((e.key === 'Escape' || e.key === 'Enter') && introPhase !== 'done' && introPhase !== 'exit') finishIntro();
  });
  replayBtn.addEventListener('click', playIntro);

  if (document.documentElement.getAttribute('data-intro') === 'skip') {
    intro.style.display = 'none';
    replayBtn.hidden = false;
    revealPage();
  } else {
    playIntro();
  }

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger'), menu = $('#mobileMenu');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    menu.classList.toggle('open');
  });
  $$('#mobileMenu a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); menu.classList.remove('open');
  }));

  /* ---------- Cursor word (hero + project cards) ---------- */
  const cw = $('#cursorWord');
  const heroWords = ['RESONATE', 'ORCHESTRATE', 'IGNITE', 'INTEGRATE', 'CALIBRATE', 'LAUNCH'];
  let wi = 0, cx = 0, cy = 0, tx = 0, ty = 0;
  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; });
  (function follow() {
    cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
    cw.style.transform = `translate(${cx + 18}px, ${cy - 6}px)`;
    requestAnimationFrame(follow);
  })();
  const hero = $('#hero');
  hero.addEventListener('mouseenter', () => cw.classList.add('show'));
  hero.addEventListener('mouseleave', () => cw.classList.remove('show'));
  setInterval(() => {
    if (!hero.matches(':hover')) return;
    wi = (wi + 1) % heroWords.length; cw.textContent = heroWords[wi];
  }, 1400);
  $$('[data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => { cw.textContent = el.dataset.cursor; cw.classList.add('show'); });
    el.addEventListener('mouseleave', () => cw.classList.remove('show'));
  });

  /* ---------- Hover videos on project cards ---------- */
  $$('.hover-video').forEach(card => {
    const v = $('video', card);
    card.addEventListener('mouseenter', () => { v.play().catch(() => {}); });
    card.addEventListener('mouseleave', () => { v.pause(); });
  });

  /* ---------- Reveal on view ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.2 });
  $$('.split-up, .mega-word').forEach(el => io.observe(el));
  $$('.proj-card, .stat, .step, .tl, .award-card, .award-list li, .founder > *, .faq-list details').forEach((el, i) => {
    el.classList.add('fade-up');
    el.style.transitionDelay = (i % 4) * 0.06 + 's';
    io.observe(el);
  });

  /* ---------- Milestones: highlights, cards, journey, lightbox (data in milestones.js) ---------- */
  const M = window.MILESTONES;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byNewest = (a, b) => (b.sort || '').localeCompare(a.sort || '');
  const allItems = {};

  if (M) {
    // Highlights strip
    $('#hlList').innerHTML = M.highlights.map((h, i) =>
      `<li class="hl-item reveal-up" style="--d:${i * 0.08}s"><a href="#${esc(h.link)}"><b>${esc(h.big)}</b><span>${esc(h.label)}</span></a></li>`).join('');

    // About intro
    const a = M.about;
    $('#msAbout').innerHTML =
      `<div class="ms-about-copy reveal-up"><p class="ms-about-lead">I'm ${esc(a.name)}, an ${esc(a.degree)} student at ${esc(a.school)}.</p>
        <p class="ms-about-sub">I build at the edge of hardware and code, and I'm happiest when a design leaves the bench and works in the real world.</p></div>
       <div class="ms-about-side reveal-up" style="--d:.1s"><span class="ms-open"><i></i>${esc(a.openTo)}</span>
        <ul class="ms-tags">${a.interests.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;

    // Section cards
    $('#msSections').innerHTML = M.sections.map((sec, si) => {
      const items = [...sec.items].sort(byNewest);
      items.forEach(it => { allItems[it.id] = { ...it, section: sec.title }; });
      return `<div class="ms-sec" id="${esc(sec.id)}">
        <div class="ms-sec-head"><span class="ms-num">/ 0${si + 1}</span><h3>${esc(sec.title)}</h3><span class="ms-jp">${esc(sec.jp || '')}</span><span class="ms-count">${items.length} ${items.length === 1 ? 'entry' : 'entries'}</span></div>
        <div class="ms-grid">${items.map((it, i) => card(it, i)).join('')}</div></div>`;
    }).join('');

    // Journey timeline (everything, newest first)
    const journey = Object.values(allItems).sort(byNewest);
    $('#jrList').insertAdjacentHTML('beforeend', journey.map((it, i) =>
      `<li class="jr-item reveal-up" style="--d:${(i % 2) * 0.06}s">
        <span class="jr-dot" aria-hidden="true"></span>
        <time class="jr-date">${esc(it.date)}</time>
        <a class="jr-body" href="#${esc(it.id)}"><span class="jr-sec">${esc(it.section)}</span><h4>${esc(it.title)}</h4><p>${esc(it.org)}</p></a>
      </li>`).join(''));
  }

  function card(it, i) {
    const has = it.images && it.images.length;
    const media = has
      ? `<button class="ms-media" type="button" data-lb="${esc(it.id)}" aria-label="Open photos for ${esc(it.title)}"><img src="${esc(it.images[0])}" alt="${esc(it.title)}" loading="lazy"></button>`
      : `<div class="ms-media ms-empty" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-4 4 3 3-2 4 3"/></svg><span>Photo coming soon</span></div>`;
    const btn = has
      ? `<button class="ms-btn" type="button" data-lb="${esc(it.id)}">View certificate / photos <i class="arr"></i></button>`
      : `<button class="ms-btn" type="button" disabled title="Photos will be added soon">Photos coming soon</button>`;
    return `<article class="ms-card reveal-up" id="${esc(it.id)}" style="--d:${(i % 3) * 0.08}s">
      ${media}
      <div class="ms-body">
        <time class="ms-date">${esc(it.date)}</time>
        <h4 class="ms-title">${esc(it.title)}</h4>
        ${it.subtitle ? `<p class="ms-subtitle">${esc(it.subtitle)}</p>` : ''}
        <p class="ms-org">${esc(it.org)}</p>
        <p class="ms-desc">${esc(it.desc)}</p>
        <ul class="ms-tags small">${it.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        ${btn}
      </div></article>`;
  }

  // Scroll reveal for generated content (fade + rise; fades back when leaving)
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => e.target.classList.toggle('in', e.isIntersecting || e.boundingClientRect.top < 0));
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  $$('.reveal-up').forEach(el => revealIO.observe(el));

  // Lightbox
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let lbList = [], lbIdx = 0, lbItem = null, lbReturn = null;
  function lbShow() {
    lbImg.src = lbList[lbIdx];
    lbImg.alt = `${lbItem.title} — photo ${lbIdx + 1} of ${lbList.length}`;
    lbCap.textContent = `${lbItem.title} · ${lbItem.date}${lbList.length > 1 ? `  (${lbIdx + 1}/${lbList.length})` : ''}`;
    $('#lbPrev').hidden = $('#lbNext').hidden = lbList.length < 2;
  }
  function lbOpen(id, from) {
    lbItem = allItems[id]; if (!lbItem || !lbItem.images.length) return;
    lbList = lbItem.images; lbIdx = 0; lbReturn = from;
    lbShow(); lb.hidden = false; document.body.classList.add('locked');
    requestAnimationFrame(() => lb.classList.add('open'));
    $('.lb-close', lb).focus();
  }
  function lbClose() {
    lb.classList.remove('open'); document.body.classList.remove('locked');
    setTimeout(() => { lb.hidden = true; lbImg.removeAttribute('src'); }, 300);
    if (lbReturn) lbReturn.focus();
  }
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-lb]'); if (t) lbOpen(t.dataset.lb, t);
  });
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('[data-lb-close]')) lbClose(); });
  $('#lbPrev').addEventListener('click', () => { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; lbShow(); });
  $('#lbNext').addEventListener('click', () => { lbIdx = (lbIdx + 1) % lbList.length; lbShow(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowRight' && lbList.length > 1) $('#lbNext').click();
    if (e.key === 'ArrowLeft' && lbList.length > 1) $('#lbPrev').click();
    if (e.key === 'Tab') { // keep focus inside the viewer
      const f = $$('button:not([hidden])', lb); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Counters ---------- */
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
      const t0 = performance.now(), dur = 1800;
      const step = t => {
        const p = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - p, 4));
        el.textContent = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-IN');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$('.counter').forEach(c => countIO.observe(c));

  /* ---------- Logo carousel (3D blur) ---------- */
  const logos = $$('.logo-item');
  let li = 2;
  function layoutLogos() {
    const N = logos.length, w = Math.min(window.innerWidth, 1400);
    logos.forEach((el, i) => {
      let d = i - li;
      if (d > N / 2) d -= N; if (d < -N / 2) d += N;
      const ad = Math.abs(d);
      const x = d * w * 0.27;
      const s = ad === 0 ? 1 : 0.62;
      el.style.transform = `translate(calc(-50% + ${x}px), -50%) scale(${s}) rotateY(${d * -18}deg)`;
      el.style.filter = ad === 0 ? 'none' : `blur(${2 + ad * 2}px)`;
      el.style.opacity = ad > 2 ? 0 : ad === 0 ? 1 : 0.55;
      el.style.zIndex = 10 - ad;
    });
  }
  const nextLogo = d => { li = (li + d + logos.length) % logos.length; layoutLogos(); };
  $('#logoNext').addEventListener('click', () => nextLogo(1));
  $('#logoPrev').addEventListener('click', () => nextLogo(-1));
  let logoTimer = setInterval(() => nextLogo(1), 2600);
  const lc = $('#logoCarousel');
  lc.addEventListener('mouseenter', () => clearInterval(logoTimer));
  lc.addEventListener('mouseleave', () => { logoTimer = setInterval(() => nextLogo(1), 2600); });
  let dragX = null;
  lc.addEventListener('pointerdown', e => { dragX = e.clientX; });
  window.addEventListener('pointerup', e => {
    if (dragX === null) return;
    const dx = e.clientX - dragX; dragX = null;
    if (Math.abs(dx) > 40) nextLogo(dx < 0 ? 1 : -1);
  });
  layoutLogos();
  window.addEventListener('resize', layoutLogos);

  /* ---------- Services sticky scroller ---------- */
  const services = [
    { t: 'Embedded Systems', sub: ['ESP32', 'Arduino', 'Arduino IDE', 'Microcontroller Programming', 'Camera Integration', 'Sensor Interfacing'], note: 'Most flight computers stop at blinking LEDs. I build the logic that keeps a rocket honest from pad to parachute.', img: 'assets/projects/pico-board.jpg' },
    { t: 'Electronics Hardware', sub: ['Circuit Design', 'PCB Prototyping', 'Hardware Assembly', 'Soldering', 'Hardware Debugging', 'Prototype Testing'], note: 'Every joint, trace and connector is checked twice. Vibration doesn’t forgive shortcuts.', img: 'assets/projects/payload-collage.jpg', pos: '0% 0%' },
    { t: 'CAD & Design', sub: ['SolidWorks', 'EasyEDA', 'Tinkercad', 'Blender'], note: 'Enclosures, boards and mounts are designed together, so the hardware fits before it’s printed.' },
    { t: 'Programming', sub: ['C', 'Python', 'MATLAB'], note: 'Firmware in C for the flight, Python and MATLAB for the data that comes back down.', img: 'assets/projects/thrust-curve.jpg', pos: '40% 30%' },
    { t: 'Digital Fabrication', sub: ['3D Printing', 'CNC Machining', 'Laser Cutting', 'Additive Manufacturing'], note: 'Trained at CSTF, IIT Madras. Parts go from model to machine without losing intent.', img: 'assets/projects/cstf-stall.jpg', pos: '78% 50%' },
    { t: 'Development Tools', sub: ['Git', 'GitHub', 'Version Control', 'Documentation'], note: 'Every firmware revision is tracked, so a failed launch is a lesson, not a mystery.', img: 'assets/projects/thrust-stand.jpg', pos: '30% 40%' }
  ];
  const svcList = $$('#svcList li'), svcTitle = $('#svcTitle'), svcSub = $('#svcSub'),
    svcNote = $('#svcNote'), svcNum = $('#svcNum'), svcProg = $('#svcProg'),
    svcShape = $('#svcVisual .svc-shape'), svcWrap = $('#svcWrap');
  let svcCur = -1;
  function setService(i) {
    if (i === svcCur) return;
    svcCur = i;
    const s = services[i];
    svcList.forEach((li, k) => li.classList.toggle('active', k === i));
    const words = s.t.split(' ');
    svcTitle.innerHTML = words.map((w, k) => `<span class="w" style="animation-delay:${k * 0.08}s">${w.replace('&', '&amp;')}</span>`).join('<br>');
    svcSub.innerHTML = s.sub.map((x, k) => `<li style="animation-delay:${k * 0.05}s">${x}</li>`).join('');
    svcNote.textContent = s.note;
    svcNum.textContent = '.0' + (i + 1);
    svcShape.className = 'svc-shape v' + i;
    const old = $('#svcVisual img');
    if (old) old.remove();
    if (s.img) {
      const im = new Image();
      im.src = s.img; im.alt = '';
      if (s.pos) im.style.objectPosition = s.pos;
      $('#svcVisual').appendChild(im);
    }
  }
  svcList.forEach((li, i) => li.addEventListener('click', () => {
    if (window.innerWidth <= 768) { setService(i); return; }
    const r = svcWrap.getBoundingClientRect();
    const total = svcWrap.offsetHeight - window.innerHeight;
    window.scrollTo({ top: window.scrollY + r.top + total * (i + 0.5) / services.length, behavior: 'smooth' });
  }));
  setService(0);

  /* ---------- Steps carousel ---------- */
  const steps = $('#steps'), stepEls = $$('.step');
  let si = 0;
  function moveSteps(d) {
    const per = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    si = Math.max(0, Math.min(stepEls.length - per, si + d));
    const w = stepEls[0].getBoundingClientRect().width + 16;
    steps.style.transform = `translateX(${-si * w}px)`;
  }
  $('#stepNext').addEventListener('click', () => moveSteps(1));
  $('#stepPrev').addEventListener('click', () => moveSteps(-1));
  window.addEventListener('resize', () => moveSteps(0));

  /* ---------- Scroll-driven effects ---------- */
  const fills = $$('.fill-text');
  const portrait = $('#heroPortrait');
  const reel = $('#reelFrame');
  function onScroll() {
    const vh = window.innerHeight, y = window.scrollY;

    // hero parallax
    if (y < vh * 1.2) {
      portrait.style.transform = `translateY(${y * 0.18}px) scale(${1 + y * 0.0002})`;
    }

    // staggered headline colour fill, line by line
    fills.forEach(h => {
      const r = h.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lines = h.children, L = lines.length;
      [...lines].forEach((line, k) => {
        const lp = Math.min(1, Math.max(0, p * L - k));
        line.style.setProperty('--p', (lp * 100).toFixed(1) + '%');
      });
    });

    // services sticky progress
    if (window.innerWidth > 768) {
      const r = svcWrap.getBoundingClientRect();
      const total = svcWrap.offsetHeight - vh;
      const p = Math.min(0.9999, Math.max(0, -r.top / total));
      setService(Math.floor(p * services.length));
      svcProg.style.width = ((p * services.length) % 1 * 100).toFixed(1) + '%';
    }

    // journey line fills as you scroll through the timeline
    const jr = $('#jrList'), jf = $('#jrFill');
    if (jr && jf) {
      const jrr = jr.getBoundingClientRect();
      const jp = Math.min(1, Math.max(0, (vh * 0.6 - jrr.top) / jrr.height));
      jf.style.transform = `scaleY(${jp.toFixed(3)})`;
    }

    // showreel frame expands as it enters
    const rr = reel.getBoundingClientRect();
    const rp = Math.min(1, Math.max(0, 1 - rr.top / vh));
    const inset = (1 - rp) * 6;
    reel.style.clipPath = `inset(0 ${inset}% 0 ${inset}% round ${4 * (1 - rp)}px)`;
    const media = reel.firstElementChild;
    media.style.transform = `translateY(${(rr.top / vh) * 8}%)`;
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Contact modal ---------- */
  const modal = $('#contactModal');
  const openModal = e => { e.preventDefault(); modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked'); };
  const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked'); };
  $$('[data-open-contact]').forEach(a => a.addEventListener('click', openModal));
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeModal));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ---------- Forms -> mailto ---------- */
  const mail = (subject, body) => {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    mail(`${f.get('type')} — ${f.get('name')}`, `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`);
  });
  $('#helloForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    mail(`Hello from ${f.get('name')}`, `Hi Lohith,\n\n— ${f.get('name')} (${f.get('email')})`);
  });
})();
