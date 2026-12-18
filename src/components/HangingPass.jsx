import React, { useEffect, useRef } from 'react';
import './HangingPass.css';

/* Physics-driven hanging ID pass. Drag to swing, click / Enter to flip. */
export default function HangingPass() {
  const wrapRef = useRef(null);
  const cvRef = useRef(null);
  const rigRef = useRef(null);
  const cardRef = useRef(null);
  const flipRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cv = cvRef.current;
    const cx = cv.getContext('2d');
    const grp = rigRef.current;
    const card = cardRef.current;
    const flip = flipRef.current;
    const hold = wrap.querySelectorAll('.hp-ring,.hp-clip,.hp-bar');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const N = 7, G = 0.8, DAMP = 0.982;
    let SH = 'rgba(0,0,0,.28)';
    let P = [], B, K, W, H, dpr, ax, L, R, CH, SX, SY;
    let ry = 0, rv = 0, ft = 0, flipped = false, drag = false, moved = 0, gu = 0, gw = 0, mx = 0, my = 0;
    let TW = [], TV = [], TS = [], RS = [], te = 0, tX = 0, tY = 0;
    let raf = 0;

    const mk = () => { const c = document.createElement('canvas'); c.width = 66; c.height = 192; return c; };
    const tex = mk(), tex2 = mk();
    // Strap colour: black in dark mode, wine red in light mode.
    const STRAP = {
      dark:  { front: ['#141414', '#1c1c1c', '#181818', '#141414'], back: ['#050505', '#121212', '#101010', '#050505'] },
      light: { front: ['#5a0f1e', '#74182a', '#6a1424', '#5a0f1e'], back: ['#3a0812', '#52101e', '#490d1a', '#3a0812'] },
    };
    const paintTex = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const pal = STRAP[isLight ? 'light' : 'dark'];
      SH = isLight ? 'rgba(110,18,38,.34)' : 'rgba(0,0,0,.28)'; // strap's cast shadow
      const stops = [0, 0.22, 0.78, 1];
      const t = tex.getContext('2d');
      for (let k = 0; k < 2; k++) {
        const g = t.createLinearGradient(0, 0, 66, 0);
        stops.forEach((p, i) => g.addColorStop(p, pal.front[i]));
        t.fillStyle = g; t.fillRect(0, k * 96, 66, 96);
      }
      const t2 = tex2.getContext('2d');
      const g2 = t2.createLinearGradient(0, 0, 66, 0);
      [0, 0.25, 0.75, 1].forEach((p, i) => g2.addColorStop(p, pal.back[i]));
      t2.fillStyle = g2; t2.fillRect(0, 0, 66, 192);
    };
    paintTex();
    const themeObs = new MutationObserver(paintTex);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const pt = (x, y, w) => ({ x, y, px: x, py: y, w });

    function layout() {
      W = wrap.clientWidth; H = wrap.clientHeight; dpr = devicePixelRatio || 1;
      cv.width = W * dpr; cv.height = H * dpr;
      ax = W > 980 ? Math.min(W * 0.76, W - card.offsetWidth / 2 - 24) : W / 2;
      const cardH = card.offsetWidth * 1.52;
      L = Math.max(100, Math.min(240, H - 62 - cardH - 36));
      CH = 62 + cardH; R = L / (N - 1);
      SX = Math.max(14, Math.min(26, W * 0.04)); SY = Math.max(24, Math.min(44, W * 0.07));
      P = [];
      for (let i = 0; i < N; i++) P.push(pt(ax, -40 + (L * i) / (N - 1), i === 0 ? 0 : i === N - 1 ? 0.6 : 1));
      B = pt(ax, -40 + L + CH, 0.6); P.push(B); K = P[N - 1];
      TW = []; TV = []; for (let z = 0; z < N; z++) { TW.push(0); TV.push(0); }
      te = 0; RS = []; TS = [];
      if (!still) { B.px = B.x - 4; K.px = K.x - 2; }
    }

    function link(a, b, d, eq) {
      const dx = b.x - a.x, dy = b.y - a.y, l = Math.sqrt(dx * dx + dy * dy) || 1e-4;
      if (!eq && l <= d) return;
      const f = (l - d) / l, s = a.w + b.w; if (!s) return;
      a.x += (dx * f * a.w) / s; a.y += (dy * f * a.w) / s;
      b.x -= (dx * f * b.w) / s; b.y -= (dy * f * b.w) / s;
    }

    function step() {
      let i;
      for (i = 1; i < P.length; i++) {
        const p = P[i], dm = i < N - 1 ? 0.95 : DAMP, vx = (p.x - p.px) * dm, vy = (p.y - p.py) * dm;
        p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + (i < N - 1 ? G * 0.7 : G);
      }
      if (drag) {
        let ux = B.x - K.x, uy = B.y - K.y; const l = Math.hypot(ux, uy) || 1; ux /= l; uy /= l;
        const cx0 = K.x + ux * gu - uy * gw, cy0 = K.y + uy * gu + ux * gw, dx = mx - cx0, dy = my - cy0;
        const t = Math.max(0, Math.min(1, gu / CH)), a = 1 - t, s = a * a + t * t;
        K.x += (dx * 0.35 * a) / s; K.y += (dy * 0.35 * a) / s; B.x += (dx * 0.35 * t) / s; B.y += (dy * 0.35 * t) / s;
      }
      for (let k = 0; k < 10; k++) { for (let j = 0; j < N - 1; j++) link(P[j], P[j + 1], R, false); link(K, B, CH, true); }
      for (i = 1; i < P.length; i++) {
        P[i].x = Math.max(-100, Math.min(W + 100, P[i].x));
        P[i].y = Math.max(-200, Math.min(H + 100, P[i].y));
      }
      rv += (ft - ry) * 0.045; rv *= 0.8; ry += rv;
      te = te * 0.9 + Math.max(-1.2, Math.min(1.2, rv * 0.02)) * 0.1; TW[N - 1] = te; TW[0] = 0;
      for (i = 1; i < N - 1; i++) {
        TV[i] = (TV[i] + 0.2 * (TW[i - 1] + TW[i + 1] - 2 * TW[i]) - 0.02 * TW[i]) * 0.75;
        TW[i] = Math.max(-1.3, Math.min(1.3, TW[i] + TV[i]));
      }
      const kvx = K.x - K.px, kvy = K.y - K.py;
      tY += (Math.max(-25, Math.min(25, kvx * 1.6)) - tY) * 0.12;
      tX += (Math.max(-20, Math.min(20, -kvy * 1.2)) - tX) * 0.12;
    }

    function samples() {
      if (RS.length !== N) RS = P.slice(0, N).map((p) => ({ x: p.x, y: p.y }));
      for (let r = 1; r < N - 1; r++) { RS[r].x += (P[r].x - RS[r].x) * 0.55; RS[r].y += (P[r].y - RS[r].y) * 0.55; }
      RS[0].x = P[0].x; RS[0].y = P[0].y; RS[N - 1].x = P[N - 1].x; RS[N - 1].y = P[N - 1].y;
      const Q = [{ x: RS[0].x, y: RS[0].y - 220 }].concat(RS), S = [], n = Q.length;
      for (let i = 0; i < n - 1; i++) {
        const a = Q[Math.max(i - 1, 0)], b = Q[i], c = Q[i + 1], d = Q[Math.min(i + 2, n - 1)];
        for (let u = 0; u < 8; u++) {
          const t = u / 8, t2 = t * t, t3 = t2 * t;
          S.push({
            x: 0.5 * (2 * b.x + (-a.x + c.x) * t + (2 * a.x - 5 * b.x + 4 * c.x - d.x) * t2 + (-a.x + 3 * b.x - 3 * c.x + d.x) * t3),
            y: 0.5 * (2 * b.y + (-a.y + c.y) * t + (2 * a.y - 5 * b.y + 4 * c.y - d.y) * t2 + (-a.y + 3 * b.y - 3 * c.y + d.y) * t3),
          });
        }
      }
      S.push(Q[n - 1]); return S;
    }

    function draw() {
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      const S = samples(), s = [0], M = [], n = S.length; let T = 0, i;
      for (i = 1; i < n; i++) { T += Math.hypot(S[i].x - S[i - 1].x, S[i].y - S[i - 1].y); s.push(T); }
      if (TS.length !== N) TS = TW.slice();
      for (i = 0; i < N; i++) TS[i] += (TW[i] - TS[i]) * 0.5;
      for (i = 0; i < n; i++) {
        const m = Math.floor(i / 8); let tw;
        if (i === n - 1) tw = TS[N - 1];
        else { const u = (i % 8) / 8, ta = m === 0 ? 0 : TS[m - 1]; tw = ta + (TS[m] - ta) * u; }
        M.push(Math.cos(tw));
      }
      for (let pass = 0; pass < 2; pass++) {
        for (i = 0; i < n - 1; i++) {
          const p = S[i], q = S[i + 1], l = Math.hypot(q.x - p.x, q.y - p.y); if (l < 0.1) continue;
          const cm = (M[i] + M[i + 1]) / 2, ac = Math.abs(cm), wd = Math.max(5, 66 * ac), vv = (((s[i] - T) % 96) + 96) % 96;
          cx.save(); cx.translate(p.x + (pass ? 0 : SX), p.y + (pass ? 0 : SY));
          cx.rotate(Math.atan2(q.y - p.y, q.x - p.x) - Math.PI / 2);
          if (!pass) { cx.fillStyle = SH; cx.fillRect(-wd / 2, 0, wd, l + 1.2); }
          else {
            cx.drawImage(cm < 0 || ac < 0.1 ? tex2 : tex, 0, vv, 66, l, -wd / 2, 0, wd, l + 1.2);
            if (ac < 0.6) { cx.fillStyle = 'rgba(0,0,0,' + 0.35 * (1 - ac / 0.6) + ')'; cx.fillRect(-wd / 2, 0, wd, l + 1.2); }
          }
          cx.restore();
        }
      }
    }

    function render() {
      const th = Math.atan2(-(B.x - K.x), B.y - K.y) * 57.2958;
      grp.style.transform = 'translate(' + K.x + 'px,' + K.y + 'px) rotate(' + th + 'deg)';
      const bl = Math.min(1.4, Math.abs(rv) * 0.05);
      card.style.filter = bl < 0.05 ? 'none' : 'blur(' + bl + 'px)';
      flip.style.transform = 'rotateX(' + tX + 'deg) rotateY(' + (ry + tY) + 'deg) scale(' + (1 + Math.abs(rv) * 0.002) + ')';
      const ht = 'perspective(1300px) rotateY(' + (ry + tY) + 'deg)';
      for (let q = 0; q < hold.length; q++) hold[q].style.transform = ht;
      draw();
    }

    function go(dir) {
      flipped = !flipped; ft = flipped ? 180 : 0;
      if (!still) { B.px = B.x + dir * 2.5; K.px = K.x + dir * 1; }
    }

    const local = (e) => { const r = wrap.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    // keep the dragged grab point inside the hero so the pass can't be flung off-screen
    const bound = ([x, y]) => [
      Math.max(card.offsetWidth / 2 + 10, Math.min(W - card.offsetWidth / 2 - 10, x)),
      Math.max(160, Math.min(H - 80, y)),
    ];
    const onDown = (e) => {
      drag = true; moved = 0;
      [mx, my] = local(e);
      let ux = B.x - K.x, uy = B.y - K.y; const l = Math.hypot(ux, uy) || 1; ux /= l; uy /= l;
      const dx = mx - K.x, dy = my - K.y; gu = dx * ux + dy * uy; gw = dx * -uy + dy * ux;
      card.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => { if (!drag) return; [mx, my] = bound(local(e)); moved += Math.abs(e.movementX) + Math.abs(e.movementY); };
    const onUp = (e) => { if (!drag) return; drag = false; if (moved < 6) go(local(e)[0] > K.x ? -1 : 1); };
    const onCancel = () => { drag = false; };
    const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(1); } };

    layout();
    const ro = new ResizeObserver(layout); ro.observe(wrap);
    card.addEventListener('pointerdown', onDown);
    card.addEventListener('pointermove', onMove);
    card.addEventListener('pointerup', onUp);
    card.addEventListener('pointercancel', onCancel);
    card.addEventListener('keydown', onKey);

    let last = performance.now(), acc = 0;
    const loop = (now) => {
      const dt = Math.min(50, now - last); last = now; acc += dt;
      let n = 0; while (acc >= 16.67 && n < 4) { step(); acc -= 16.67; n++; }
      render(); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      themeObs.disconnect();
      card.removeEventListener('pointerdown', onDown);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerup', onUp);
      card.removeEventListener('pointercancel', onCancel);
      card.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div className="hp-wrap" ref={wrapRef}>
      <canvas className="hp-cv" ref={cvRef} />
      <div className="hp-stage">
        <div className="hp-rig" ref={rigRef}>
          <div className="hp-ring" />
          <div className="hp-clip" />
          <div className="hp-bar" />
          <div
            className="hp-card"
            ref={cardRef}
            tabIndex={0}
            role="button"
            aria-label="Name pass. Drag to swing, press Enter to flip"
          >
            <div className="hp-flip" ref={flipRef}>
              <div className="hp-face hp-front">
                <div className="hp-mark">
                  <img src="/assets/id-photo.jpg" alt="Pavithra Sunilkumar" draggable={false} />
                </div>
                <p className="hp-name">Pavithra Sunilkumar</p>
                <div className="hp-city">Pune, India</div>
              </div>
              <div className="hp-face hp-back">
                <div className="hp-top"><span>Portfolio / 2026</span><span>No. 001</span></div>
                <div className="hp-mark">
                  <div className="hp-dots hp-dots--full" />
                  <span>PS</span>
                </div>
                <p className="hp-title">AI, Data &amp; Product</p>
                <div className="hp-city">Pune, India</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
