"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const CELL = 32; // taille d'une case du quadrillage (px)
const STEP = 8; // pas d'échantillonnage le long d'une ligne
const LIFT = 22; // hauteur max du relief (px)
const BUCKETS = 6; // niveaux d'opacité, pour un seul stroke par niveau

type Pt = [number, number, number];

/** Relief : somme de vagues lentes qui se croisent (valeur ~ -1..1). */
function height(x: number, y: number, t: number) {
  return (
    0.5 * Math.sin(x * 0.006 + t * 0.35) * Math.cos(y * 0.008 - t * 0.25) +
    0.3 * Math.sin((x + y) * 0.011 - t * 0.5) +
    0.2 * Math.cos(x * 0.017 - y * 0.013 + t * 0.4)
  );
}

/** Quadrillage violet déformé comme une carte de relief, animé en douceur, fondu vers le bas. `className` : position et taille. */
export function TopoGridBackground({ className }: { className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      const paths = Array.from({ length: BUCKETS }, () => new Path2D());
      const point = (x: number, y: number): Pt => {
        const z = height(x, y, t);
        return [x, y - z * LIFT, z];
      };
      const segment = (a: Pt, b: Pt) => {
        const level = ((a[2] + b[2]) / 2 + 1) / 2; // 0..1 : creux → crête
        const i = Math.min(BUCKETS - 1, Math.max(0, Math.floor(level * BUCKETS)));
        paths[i].moveTo(a[0], a[1]);
        paths[i].lineTo(b[0], b[1]);
      };

      for (let y = -CELL; y <= h + CELL; y += CELL) {
        let prev = point(-STEP, y);
        for (let x = 0; x <= w + STEP; x += STEP) {
          const p = point(x, y);
          segment(prev, p);
          prev = p;
        }
      }
      for (let x = 0; x <= w + CELL; x += CELL) {
        let prev = point(x, -CELL);
        for (let y = -CELL + STEP; y <= h + CELL; y += STEP) {
          const p = point(x, y);
          segment(prev, p);
          prev = p;
        }
      }

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.6;
      paths.forEach((path, i) => {
        // crêtes plus marquées que les creux : c'est ce qui fait lire le relief
        ctx.strokeStyle = `rgba(124, 58, 237, ${0.04 + (i / (BUCKETS - 1)) * 0.24})`;
        ctx.stroke(path);
      });
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 i/s suffit pour une houle lente
      last = now;
      draw(now / 1000);
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw(last / 1000);
    });
    ro.observe(canvas);
    // Hors écran, l’animation s’arrête.
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]", className)}
    >
      <canvas ref={ref} className="h-full w-full" />
    </div>
  );
}
