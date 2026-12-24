"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#4F46E5", "#818CF8", "#A5B4FC", "#6366F1"];
const BRAND = "#4F46E5";

type Particle = {
  kind: "confetti" | "bubble";
  x: number;
  y: number;
  s: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  sw: number;
  c: string;
  a: number;
  life?: number; // set on click-burst particles, which fade out
};

/**
 * Site-wide motion: a ring + dot cursor that swaps colour against what it is
 * over, floating confetti/bubbles in the background, and a little pop of
 * confetti wherever you click. Honours prefers-reduced-motion and only shows
 * the custom cursor on devices with a fine pointer (mouse / trackpad).
 */
export default function SparkEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Floating confetti + click pops
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduceMq = matchMedia("(prefers-reduced-motion: reduce)");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const size = () => {
      cv.width = innerWidth * dpr;
      cv.height = innerHeight * dpr;
    };
    size();
    addEventListener("resize", size);

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const make = (): Particle => ({
      kind: Math.random() < 0.4 ? "confetti" : "bubble",
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      s: rand(3, 8),
      vx: rand(-0.06, 0.06),
      vy: -rand(0.08, 0.3),
      rot: Math.random() * Math.PI * 2,
      vr: rand(-0.005, 0.005),
      sw: Math.random() * Math.PI * 2,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      a: rand(0.25, 0.6),
    });
    const parts: Particle[] = Array.from(
      { length: innerWidth < 700 ? 10 : 18 },
      make
    );

    const pop = (e: PointerEvent) => {
      if (reduceMq.matches) return;
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + rand(-0.2, 0.2);
        const sp = rand(1.5, 3.5);
        parts.push({
          ...make(),
          kind: i % 3 === 0 ? "bubble" : "confetti",
          x: e.clientX,
          y: e.clientY,
          s: rand(2.5, 5),
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp,
          a: 0.9,
          life: 1,
        });
      }
    };
    addEventListener("pointerdown", pop);

    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(48, now - last);
      last = now;
      const moving = !reduceMq.matches;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);

      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        if (p.life !== undefined) {
          // burst particle: fly out, slow down, fall a little, fade
          p.x += p.vx * dt * 0.06;
          p.y += p.vy * dt * 0.06;
          p.vx *= 0.94;
          p.vy = p.vy * 0.94 + 0.02;
          p.rot += 0.01 * dt;
          p.sw += dt * 0.01;
          p.life -= dt / 900;
          if (p.life <= 0) {
            parts.splice(i, 1);
            continue;
          }
        } else if (moving) {
          p.sw += dt * 0.0012;
          const t = now * 0.00012;
          const wx =
            Math.sin(t * 1.3 + p.y * 0.002) * 0.35 +
            Math.sin(t * 0.7 + p.x * 0.0015 + p.sw) * 0.2;
          const wy =
            Math.cos(t * 1.1 + p.x * 0.002) * 0.22 +
            Math.sin(t * 0.5 + p.sw * 0.5) * 0.12;
          p.x += (wx + p.vx) * dt * 0.06;
          p.y += (wy + p.vy * 0.4) * dt * 0.06;
          p.rot += (p.vr + wx * 0.004) * dt;
          if (p.y < -20) p.y = innerHeight + 20;
          if (p.y > innerHeight + 20) p.y = -20;
          if (p.x < -20) p.x = innerWidth + 20;
          if (p.x > innerWidth + 20) p.x = -20;
        }

        ctx.globalAlpha = p.a * (p.life ?? 1);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.kind === "confetti") {
          ctx.fillStyle = p.c;
          ctx.scale(1, Math.abs(Math.cos(p.sw * 1.6)) * 0.8 + 0.2);
          ctx.fillRect(-p.s * 0.9, -p.s * 0.35, p.s * 1.8, p.s * 0.7);
        } else {
          ctx.strokeStyle = p.c;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(0, 0, p.s * 1.3, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", size);
      removeEventListener("pointerdown", pop);
    };
  }, []);

  // Custom cursor
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const mk = (style: string) => {
      const d = document.createElement("div");
      d.setAttribute("aria-hidden", "true");
      d.style.cssText =
        "position:fixed;left:0;top:0;pointer-events:none;z-index:2147483647;border-radius:50%;opacity:0;box-sizing:border-box;transition:opacity .2s,width .25s,height .25s,margin .25s;" +
        style;
      document.body.appendChild(d);
      return d;
    };
    // Two layers per shape: invert what's underneath, then add the brand
    // colour, so the cursor reads on both light and dark sections.
    const ring = "width:30px;height:30px;margin:-15px 0 0 -15px;border:1.5px solid ";
    const dot = "width:7px;height:7px;margin:-3.5px 0 0 -3.5px;background:";
    const rings = [
      mk(ring + "#fff;mix-blend-mode:difference"),
      mk(ring + BRAND + ";mix-blend-mode:plus-lighter"),
    ];
    const dots = [
      mk(dot + "#fff;mix-blend-mode:difference"),
      mk(dot + BRAND + ";mix-blend-mode:plus-lighter"),
    ];
    const all = [...rings, ...dots];
    document.documentElement.classList.add("spark-cursor");

    let mx = -100, my = -100, rx = -100, ry = -100, press = 1, raf = 0;
    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      all.forEach((d) => (d.style.opacity = "1"));
    };
    const over = (e: MouseEvent) => {
      const hot = (e.target as Element)?.closest?.(
        "a,button,[role='button'],summary,label,select"
      );
      rings.forEach((r) => {
        r.style.width = r.style.height = hot ? "44px" : "30px";
        r.style.margin = hot ? "-22px 0 0 -22px" : "-15px 0 0 -15px";
      });
    };
    const leave = () => all.forEach((d) => (d.style.opacity = "0"));
    const down = () => (press = 0.6);
    const up = () => (press = 1);
    const tick = () => {
      const k = reduce ? 1 : 0.18;
      rx += (mx - rx) * k;
      ry += (my - ry) * k;
      dots.forEach((d) => (d.style.transform = `translate(${mx}px,${my}px) scale(${press})`));
      rings.forEach((r) => (r.style.transform = `translate(${rx}px,${ry}px)`));
      raf = requestAnimationFrame(tick);
    };

    addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseleave", leave);
    addEventListener("mousedown", down);
    addEventListener("mouseup", up);
    tick();

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
      removeEventListener("mousedown", down);
      removeEventListener("mouseup", up);
      all.forEach((d) => d.remove());
      document.documentElement.classList.remove("spark-cursor");
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-40 opacity-60"
    />
  );
}
