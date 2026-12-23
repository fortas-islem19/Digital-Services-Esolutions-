import { useEffect, useRef } from 'react';

const EVENT = 'esolutions:ripple';

/** Fait onduler les grilles autour d'un point de l'écran. */
export const ripple = (x, y, strength = 1) =>
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { x, y, strength } }));

const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

/**
 * Grille vivante dessinée sur canvas : elle s'écarte sous le curseur, ondule à chaque
 * sélection, et des traînées lumineuses la parcourent de croisement en croisement.
 * Le canvas a la taille de l'écran et reste collé pendant le défilement de son parent.
 */
export default function GridField({ line, trail, fill, density = 1 }) {
  const holder = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0, h = 0, cell = 56, raf = 0, last = 0, visible = true;
    let originY = 0, left = 0, top = 0;
    const mouse = { x: -9999, y: -9999, px: -9999, py: -9999, on: 0 };
    let waves = [];
    let lit = new Map();
    let trails = [];

    const resize = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cell = w < 700 ? 44 : 56;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(((w * h) / 130000) * density) + 2;
      trails = Array.from({ length: count }, () => spawn(true));
      if (still.matches) draw(0);
    };

    const spawn = (anywhere) => {
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const r0 = Math.floor(originY / cell);
      const dir = Math.floor(Math.random() * 4);
      const node = [Math.floor(Math.random() * cols), r0 + Math.floor(Math.random() * rows)];
      return {
        nodes: [node],
        dir,
        t: 0,
        speed: 2.2 + Math.random() * 3,
        length: 4 + Math.floor(Math.random() * 5),
        life: 10 + Math.floor(Math.random() * 16),
        wait: anywhere ? Math.random() * 2.5 : Math.random() * 1.2,
      };
    };

    // Déplacement d'un point de la grille (repère du canvas).
    const warp = (x, y) => {
      let dx = 0, dy = 0;
      if (mouse.on > 0.01) {
        const mx = x - mouse.px, my = y - mouse.py;
        const d2 = mx * mx + my * my;
        if (d2 < 48400) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / 220) ** 2 * 22 * mouse.on;
          dx += (mx / d) * f;
          dy += (my / d) * f;
        }
      }
      for (const v of waves) {
        const mx = x - v.x, my = y - v.y;
        const d = Math.sqrt(mx * mx + my * my) || 1;
        const k = (d - v.r) / 70;
        if (k > -2.5 && k < 2.5) {
          const f = Math.exp(-k * k) * 20 * v.a;
          dx += (mx / d) * f;
          dy += (my / d) * f;
        }
      }
      return [x + dx, y + dy];
    };

    const draw = (dt) => {
      const a = cv.getBoundingClientRect();
      const b = holder.current.getBoundingClientRect();
      left = a.left; top = a.top;
      originY = a.top - b.top;
      const r0 = Math.floor(originY / cell);
      const rows = Math.ceil(h / cell) + 2;
      const cols = Math.ceil(w / cell) + 2;
      const X = (c) => c * cell;
      const Y = (r) => r * cell - originY;

      mouse.px += (mouse.x - mouse.px) * Math.min(1, dt * 9);
      mouse.py += (mouse.y - mouse.py) * Math.min(1, dt * 9);
      for (const v of waves) { v.r += dt * 720; v.a *= Math.exp(-dt * 1.7); }
      waves = waves.filter((v) => v.a > 0.03);

      const pts = [];
      for (let r = 0; r <= rows; r++) {
        const row = [];
        for (let c = -1; c <= cols; c++) row.push(warp(X(c), Y(r0 + r - 1)));
        pts.push(row);
      }

      ctx.clearRect(0, 0, w, h);

      // Cases allumées par le passage du curseur et des ondes.
      if (mouse.on > 0.5 && mouse.x > -999) {
        lit.set(`${Math.floor(mouse.x / cell)},${Math.floor((mouse.y + originY) / cell)}`, 1);
      }
      for (const [key, v] of lit) {
        const n = v - dt * 0.9;
        if (n <= 0) { lit.delete(key); continue; }
        lit.set(key, n);
        const [c, r] = key.split(',').map(Number);
        const i = r - r0 + 1;
        const p = pts[i], q = pts[i + 1];
        if (!p || !q || !p[c + 1] || !p[c + 2]) continue;
        ctx.globalAlpha = n * n * 0.16;
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(...p[c + 1]); ctx.lineTo(...p[c + 2]);
        ctx.lineTo(...q[c + 2]); ctx.lineTo(...q[c + 1]);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const row of pts) row.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
      for (let c = 0; c < pts[0].length; c++) pts.forEach((row, i) => (i ? ctx.lineTo(...row[c]) : ctx.moveTo(...row[c])));
      ctx.stroke();

      if (still.matches) return;

      ctx.lineCap = 'round';
      trails.forEach((s, i) => {
        if (s.wait > 0) { s.wait -= dt; return; }
        s.t += dt * s.speed;
        while (s.t >= 1) {
          s.t -= 1;
          const [c, r] = s.nodes[0];
          const [dx, dy] = DIRS[s.dir];
          s.nodes.unshift([c + dx, r + dy]);
          if (s.nodes.length > s.length + 1) s.nodes.pop();
          if (Math.random() < 0.34) s.dir = (s.dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
          s.life -= 1;
        }
        const [c, r] = s.nodes[0];
        const [dx, dy] = DIRS[s.dir];
        const y = Y(r);
        if (s.life < -s.length || y < -400 || y > h + 400 || c < -6 || c > cols + 6) {
          trails[i] = spawn(false);
          return;
        }
        const ending = s.life < 0 ? 1 + s.life / s.length : 1;
        const head = warp(X(c + dx * s.t), Y(r + dy * s.t));
        let from = head;
        s.nodes.forEach((n, k) => {
          const to = warp(X(n[0]), Y(n[1]));
          ctx.globalAlpha = Math.max(0, 1 - (k + s.t) / (s.length + 1)) ** 1.6 * 0.75 * Math.max(0, ending);
          ctx.strokeStyle = trail;
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(...from); ctx.lineTo(...to); ctx.stroke();
          from = to;
        });
        ctx.globalAlpha = Math.max(0, ending);
        ctx.fillStyle = trail;
        ctx.beginPath(); ctx.arc(head[0], head[1], 2.6, 0, 6.3); ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      draw(dt);
      if (visible && !still.matches && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      mouse.x = e.clientX - left;
      mouse.y = e.clientY - top;
      if (!mouse.on) { mouse.px = mouse.x; mouse.py = mouse.y; }
      mouse.on = 1;
    };
    const onLeave = () => { mouse.on = 0; mouse.x = mouse.y = -9999; };
    const onRipple = ({ detail: d }) => {
      if (still.matches) return;
      const x = d.x - left, y = d.y - top;
      waves.push({ x, y, r: 0, a: d.strength });
      const c0 = Math.floor(x / cell), r0 = Math.floor((y + originY) / cell);
      for (let i = 0; i < 10; i++) {
        lit.set(`${c0 + Math.round((Math.random() - 0.5) * 7)},${r0 + Math.round((Math.random() - 0.5) * 7)}`, 0.7 + Math.random() * 0.6);
      }
    };
    const onScroll = () => still.matches && draw(0);

    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) wake();
    });
    io.observe(holder.current);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener(EVENT, onRipple);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', wake);
    still.addEventListener('change', wake);
    resize();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener(EVENT, onRipple);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', wake);
      still.removeEventListener('change', wake);
    };
  }, [line, trail, fill, density]);

  return (
    <div className="grid-field no-print" ref={holder} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
