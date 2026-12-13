/* =====================================================================
   NEON BACKGROUND — drifting neon glows, twinkling glitter, shooting
   sparkles and a glitter trail behind the cursor. Drawn on one fixed
   <canvas id="fxBg"> behind all content. Respects reduced motion.
   ===================================================================== */
(() => {
  const cv = document.getElementById('fxBg');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const glow = document.createElement('canvas');           // low-res layer for the neon blobs (cheap blur)
  const gctx = glow.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  const NEON = ['#f94137', '#ff2d95', '#8b5cff', '#00e5ff', '#ffb347', '#ff5fd2'];
  const GLITTER = ['#ffffff', '#ffe9c7', '#ffd1f0', '#c9f6ff', '#ffb3a8', '#e8d9c8'];

  let W = 0, H = 0, stars = [], trail = [], shooters = [], t0 = performance.now(), scrollY0 = 0;
  const mouse = { x: -999, y: -999, tx: -999, ty: -999, on: false };

  const blobs = NEON.map((c, i) => ({
    c, r: 0.32 + (i % 3) * 0.08,
    ax: 0.18 + Math.random() * 0.22, ay: 0.16 + Math.random() * 0.2,
    sx: 0.00007 + Math.random() * 0.00008, sy: 0.00006 + Math.random() * 0.00008,
    px: Math.random() * 6.28, py: Math.random() * 6.28,
    cx: (i + 0.5) / NEON.length, cy: 0.2 + ((i * 37) % 60) / 100,
    depth: 0.05 + (i % 3) * 0.04
  }));

  function makeStar(anyY = true) {
    const big = Math.random() < 0.2;
    return {
      x: Math.random() * W,
      y: anyY ? Math.random() * H : H + 10,
      r: big ? 1.6 + Math.random() * 1.8 : 0.4 + Math.random() * 1.1,
      big,
      c: GLITTER[(Math.random() * GLITTER.length) | 0],
      tw: 0.6 + Math.random() * 2.4,                // twinkle speed
      ph: Math.random() * 6.28,
      vy: -(0.02 + Math.random() * 0.12),           // slow upward drift
      vx: (Math.random() - 0.5) * 0.05,
      depth: 0.15 + Math.random() * 0.85            // parallax with scroll
    };
  }

  function resize() {
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    glow.width = Math.ceil(W / 6); glow.height = Math.ceil(H / 6);
    const n = Math.min(700, Math.round((W * H) / 2600));
    stars = Array.from({ length: n }, () => makeStar(true));
  }

  const halos = {};
  function halo(c) {                       // cached soft glow sprite per colour
    if (halos[c]) return halos[c];
    const s = document.createElement('canvas'); s.width = s.height = 64;
    const x = s.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, c); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return (halos[c] = s);
  }

  function sparkle(x, y, r, c, a) {
    // 4-point glint: soft halo + thin cross flare
    ctx.globalAlpha = a * 0.55;
    ctx.drawImage(halo(c), x - r * 4, y - r * 4, r * 8, r * 8);
    ctx.globalAlpha = a;
    ctx.fillStyle = c;
    const L = r * 5.5, w = r * 0.45;
    ctx.beginPath();
    ctx.moveTo(x, y - L); ctx.quadraticCurveTo(x + w, y - w, x + L, y);
    ctx.quadraticCurveTo(x + w, y + w, x, y + L); ctx.quadraticCurveTo(x - w, y + w, x - L, y);
    ctx.quadraticCurveTo(x - w, y - w, x, y - L); ctx.fill();
  }

  function drawGlow(t, sc) {
    const gw = glow.width, gh = glow.height;
    gctx.globalCompositeOperation = 'source-over';
    gctx.fillStyle = '#050609'; gctx.fillRect(0, 0, gw, gh);
    gctx.globalCompositeOperation = 'lighter';
    // the palette slowly rotates as you scroll, so each section feels a little different
    const shift = (sc / Math.max(1, H)) * 0.35;
    blobs.forEach((b, i) => {
      const x = (b.cx + Math.sin(t * b.sx + b.px + shift) * b.ax) * gw;
      const y = (b.cy + Math.cos(t * b.sy + b.py + shift * 0.7) * b.ay) * gh - ((sc * b.depth) / 6) % (gh * 1.4) + gh * 0.2;
      const yy = ((y % (gh * 1.4)) + gh * 1.4) % (gh * 1.4) - gh * 0.2;
      const r = b.r * Math.max(gw, gh) * (0.9 + 0.12 * Math.sin(t * 0.0006 + i));
      const g = gctx.createRadialGradient(x, yy, 0, x, yy, r);
      g.addColorStop(0, hexA(b.c, 0.42)); g.addColorStop(0.45, hexA(b.c, 0.14)); g.addColorStop(1, hexA(b.c, 0));
      gctx.fillStyle = g; gctx.fillRect(0, 0, gw, gh);
    });
    // neon cursor glow
    if (mouse.on) {
      const mx = mouse.x / 6, my = mouse.y / 6, r = 46;
      const g = gctx.createRadialGradient(mx, my, 0, mx, my, r);
      g.addColorStop(0, 'rgba(255,60,120,.5)'); g.addColorStop(1, 'rgba(255,60,120,0)');
      gctx.fillStyle = g; gctx.fillRect(0, 0, gw, gh);
    }
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(glow, 0, 0, W, H);
  }

  function hexA(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
  }

  function frame(now) {
    const t = now - t0, sc = window.scrollY;
    const dScroll = sc - scrollY0; scrollY0 = sc;
    mouse.x += (mouse.tx - mouse.x) * 0.18; mouse.y += (mouse.ty - mouse.y) * 0.18;

    drawGlow(t, sc);

    // faint neon horizon lines (Spector-style thin rules, glowing)
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) {
      const y = ((t * 0.02 * (i + 1) + i * H / 3 - sc * 0.08) % H + H) % H;
      const g = ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, 'rgba(249,65,55,0)'); g.addColorStop(0.5, i % 2 ? 'rgba(0,229,255,.10)' : 'rgba(255,45,149,.10)'); g.addColorStop(1, 'rgba(249,65,55,0)');
      ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(0, y, W, 1);
    }

    // glitter field
    for (const s of stars) {
      s.y += s.vy - dScroll * s.depth * 0.25; s.x += s.vx;
      if (s.y < -12) { s.y = H + 10; s.x = Math.random() * W; }
      if (s.y > H + 12) { s.y = -10; s.x = Math.random() * W; }
      if (s.x < -12) s.x = W + 10; if (s.x > W + 12) s.x = -10;
      const tw = 0.5 + 0.5 * Math.sin(t * 0.001 * s.tw + s.ph);
      const a = s.big ? Math.pow(tw, 3) : 0.25 + tw * 0.65;
      if (s.big) { if (a > 0.04) sparkle(s.x, s.y, s.r, s.c, a); }
      else { ctx.globalAlpha = a; ctx.fillStyle = s.c; ctx.fillRect(s.x, s.y, s.r, s.r); }
    }

    // shooting sparkles
    // glitter bursts: a sudden cluster of sparkles somewhere on screen
    if (Math.random() < 0.025 && trail.length < 260) {
      const bx = Math.random() * W, by = Math.random() * H;
      for (let i = 0; i < 14; i++) {
        const a = Math.random() * 6.283, sp = 0.4 + Math.random() * 1.8;
        trail.push({ x: bx, y: by, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 0.3, r: 0.9 + Math.random() * 1.6, big: Math.random() < 0.45, life: 1, c: Math.random() < 0.5 ? GLITTER[(Math.random() * 6) | 0] : NEON[(Math.random() * 6) | 0] });
      }
    }

    if (Math.random() < 0.016 && shooters.length < 5) {
      shooters.push({ x: Math.random() * W * 0.8, y: Math.random() * H * 0.5, vx: 6 + Math.random() * 5, vy: 2 + Math.random() * 2, life: 1, c: NEON[(Math.random() * NEON.length) | 0] });
    }
    shooters = shooters.filter(p => p.life > 0);
    for (const p of shooters) {
      const g = ctx.createLinearGradient(p.x, p.y, p.x - p.vx * 14, p.y - p.vy * 14);
      g.addColorStop(0, '#fff'); g.addColorStop(0.2, p.c); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = p.life; ctx.strokeStyle = g; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * 14, p.y - p.vy * 14); ctx.stroke();
      sparkle(p.x, p.y, 1.4, '#fff', p.life);
      p.x += p.vx; p.y += p.vy; p.life -= 0.012;
    }

    // cursor glitter trail
    trail = trail.filter(p => p.life > 0);
    for (const p of trail) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.03; p.life -= 0.018;
      if (p.big) sparkle(p.x, p.y, p.r, p.c, p.life);
      else { ctx.globalAlpha = p.life; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.r, p.r); }
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    if (!reduce && !document.hidden) requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    mouse.tx = e.clientX; mouse.ty = e.clientY;
    if (!mouse.on) { mouse.x = mouse.tx; mouse.y = mouse.ty; mouse.on = true; }
    if (reduce || trail.length > 320) return;
    for (let i = 0; i < 4; i++) {
      trail.push({
        x: e.clientX + (Math.random() - 0.5) * 10, y: e.clientY + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.2, vy: -Math.random() * 1.1,
        r: Math.random() < 0.3 ? 1.2 + Math.random() : 0.8 + Math.random() * 1.2,
        big: Math.random() < 0.3, life: 1, c: Math.random() < 0.5 ? GLITTER[(Math.random() * 6) | 0] : NEON[(Math.random() * 6) | 0]
      });
    }
  }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.on = false; });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !reduce) requestAnimationFrame(frame); });

  resize();
  requestAnimationFrame(frame);   // with reduced motion this paints one still frame and stops
})();
