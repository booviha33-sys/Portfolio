import { useEffect, useRef } from "react";

// Galaxy background (canvas: twinkling stars, rotating spiral galaxy, shooting stars)
// + cursor hover effects: soft glow, card tilt, card spotlight, magnetic buttons.
export default function Background() {
  const bg = useRef(null);
  const canvas = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  /* ---------- Galaxy ---------- */
  useEffect(() => {
    const cv = canvas.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["#ffffff", "#cfe0ff", "#e6d4ff", "#ffd9ec"];
    let w = 0, h = 0, raf = 0, t = 0, cx = 0, cy = 0;
    let stars = [], gal = [], shoot = null, next = 240;

    const build = () => {
      const n = Math.round(Math.min(280, (w * h) / 6500));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, z: Math.random(),
        r: Math.random() * 1.3 + 0.3, tw: Math.random() * 6.28, sp: Math.random() * 0.03 + 0.008,
        c: colors[Math.floor(Math.random() * colors.length)],
      }));
      gal = Array.from({ length: Math.min(700, Math.round((w * h) / 2200)) }, (_, i) => {
        const u = Math.pow(Math.random(), 1.4);
        return {
          u, arm: i % 3, off: (Math.random() - 0.5) * 0.55, size: Math.random() * 1.3 + 0.4,
          cd: `hsla(${220 + u * 80},90%,${82 - u * 22}%,${0.8 * (1 - u) + 0.12})`,
          cl: `hsla(${225 + u * 50},70%,45%,${0.35 * (1 - u) + 0.06})`,
        };
      });
    };

    const draw = () => {
      const light = document.documentElement.dataset.theme === "light";
      ctx.clearRect(0, 0, w, h);
      cx += (mouse.current.x - cx) * 0.04;
      cy += (mouse.current.y - cy) * 0.04;
      const R = Math.max(w, h) * 0.5, gx = w * 0.68 - cx * 14, gy = h * 0.38 - cy * 10;

      const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, R * 0.5);
      g.addColorStop(0, light ? "rgba(79,109,255,.10)" : "rgba(190,150,255,.28)");
      g.addColorStop(0.4, light ? "rgba(139,92,246,.05)" : "rgba(99,102,241,.12)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      const T = -0.4, cosT = Math.cos(T), sinT = Math.sin(T);
      for (const s of gal) {
        const a = s.u * 5 + s.arm * 2.0944 + s.off + t * 0.0008;
        const r = s.u * R;
        const dx = Math.cos(a) * r, dy = Math.sin(a) * r * 0.5;
        ctx.fillStyle = light ? s.cl : s.cd;
        ctx.beginPath();
        ctx.arc(gx + dx * cosT - dy * sinT, gy + dx * sinT + dy * cosT, s.size, 0, 6.283);
        ctx.fill();
      }

      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(s.tw + t * s.sp));
        ctx.globalAlpha = a * (light ? 0.45 : 1) * (0.4 + s.z * 0.6);
        ctx.fillStyle = light ? "#4f6bff" : s.c;
        ctx.beginPath();
        ctx.arc(s.x - cx * s.z * 20, s.y - cy * s.z * 20, s.r * (0.6 + s.z * 0.6), 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!still && !light) {
        if (!shoot && --next < 0) shoot = { x: Math.random() * w * 0.8, y: Math.random() * h * 0.4, l: 0 };
        if (shoot) {
          shoot.x += 11; shoot.y += 5; shoot.l++;
          const lg = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x - 110, shoot.y - 50);
          lg.addColorStop(0, "rgba(255,255,255,.9)");
          lg.addColorStop(1, "rgba(255,255,255,0)");
          ctx.strokeStyle = lg; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(shoot.x - 110, shoot.y - 50); ctx.stroke();
          if (shoot.l > 60) { shoot = null; next = 300 + Math.random() * 400; }
        }
      }
    };

    const loop = () => { draw(); t++; raf = requestAnimationFrame(loop); };
    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * d; cv.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      build();
      if (still) draw();
    };

    resize();
    window.addEventListener("resize", resize);
    const obs = new MutationObserver(() => still && draw());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    if (!still) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      obs.disconnect();
    };
  }, []);

  /* ---------- Cursor hover effects ---------- */
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tilt = null, mag = null;
    const resetTilt = (el) => { if (el) el.style.rotate = ""; };
    const resetMag = (el) => { if (el) el.style.translate = ""; };

    const move = (e) => {
      const x = e.clientX, y = e.clientY;
      mouse.current.x = (x / window.innerWidth - 0.5) * 2;
      mouse.current.y = (y / window.innerHeight - 0.5) * 2;
      const b = bg.current;
      if (b) { b.style.setProperty("--mx", `${x}px`); b.style.setProperty("--my", `${y}px`); }
      const t = e.target;
      if (!t.closest) return;

      const card = t.closest(".card:not(.modal), .codewin");
      if (card !== tilt) { resetTilt(tilt); tilt = card; }
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--x", `${x - r.left}px`);
        card.style.setProperty("--y", `${y - r.top}px`);
        if (!still) {
          const nx = (x - r.left) / r.width - 0.5, ny = (y - r.top) / r.height - 0.5;
          card.style.rotate = `${-ny || 0.0001} ${nx || 0.0001} 0 ${(Math.hypot(nx, ny) * 12).toFixed(2)}deg`;
        }
      }

      const btn = t.closest(".btn:not(.totop)");
      if (btn !== mag) { resetMag(mag); mag = btn; }
      if (btn && !still) {
        const r = btn.getBoundingClientRect();
        btn.style.translate = `${(x - (r.left + r.width / 2)) * 0.2}px ${(y - (r.top + r.height / 2)) * 0.3}px`;
      }
    };
    const leave = () => { resetTilt(tilt); resetMag(mag); tilt = mag = null; };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="bg" ref={bg} aria-hidden="true">
      <canvas ref={canvas} className="stars" />
      <span className="glow" />
    </div>
  );
}