"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductionShowcase } from "@/lib/productions";
import { cn } from "@/lib/utils";

/**
 * Bande de cartes en perspective (d’après le composant 21st.dev « perspective-gallery ») :
 * la carte sous le pointeur passe au centre, sa description s’affiche dessous.
 */
export function PerspectiveGallery({
  items,
  label,
  description = "Survolez ou touchez une carte, ou utilisez les flèches.",
  className,
}: {
  items: ProductionShowcase[];
  label: string;
  description?: string;
  className?: string;
}) {
  const [active, setActive] = useState(Math.floor(items.length / 2));
  const stage = useRef<HTMLDivElement>(null);
  const pos = useRef(active);
  const target = useRef(active);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    target.current = active;
  }, [active]);

  // Lien direct vers un outil (ex. /produits#ws-archi) : il passe au centre.
  useEffect(() => {
    const i = items.findIndex((it) => `#${it.id}` === window.location.hash);
    if (i >= 0) setActive(i);
  }, [items]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = () => {
      pos.current += (target.current - pos.current) * (reduce ? 1 : 0.1);
      const w = Math.min(352, (stage.current?.clientWidth ?? 800) * 0.7);
      cards.current.forEach((el, i) => {
        if (!el) return;
        const d = i - pos.current;
        const a = Math.min(Math.abs(d), 3);
        el.style.transform = `translate3d(${d * w * 0.62}px,0,${-a * 110}px) rotateY(${Math.max(-1, Math.min(1, -d)) * Math.min(a, 1.4) * 38}deg) scale(${1 - a * 0.04})`;
        el.style.opacity = String(1 - Math.min(a / 3.4, 0.85));
        el.style.zIndex = String(100 - Math.round(a * 10));
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [items.length]);

  const clamp = (n: number) => Math.max(0, Math.min(items.length - 1, n));
  const current = items[active];
  const arrow =
    "grid size-10 place-items-center rounded-full border border-gray-300 bg-white outline-none transition-[background-color,transform,opacity] hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-violet-600 active:scale-90 disabled:opacity-30";

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setActive((a) => clamp(a + 1));
        if (e.key === "ArrowLeft") setActive((a) => clamp(a - 1));
      }}
      className={cn(
        "relative flex w-full flex-col items-center overflow-hidden rounded-2xl px-2 py-10 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-600",
        className
      )}
    >
      <p className="text-center text-sm text-gray-500">{description}</p>

      <div
        ref={stage}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setActive(clamp(Math.round(((e.clientX - r.left) / r.width) * (items.length - 1))));
        }}
        className="relative mt-10 h-56 w-full max-w-5xl [perspective:1400px] [transform-style:preserve-3d] sm:h-64"
      >
        {items.map((it, i) => (
          <div
            key={it.id}
            id={it.id}
            ref={(el) => {
              cards.current[i] = el;
            }}
            className="absolute left-1/2 top-0 -ml-[min(11rem,35vw)] h-full w-[min(22rem,70vw)] scroll-mt-40 will-change-transform"
          >
            <button
              type="button"
              aria-label={`${it.name}, ${it.tagline}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
              className="group relative block size-full overflow-hidden rounded-3xl border border-white/20 bg-gray-900 text-left shadow-2xl shadow-black/25 outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2"
              style={
                it.imageSrc
                  ? undefined
                  : { background: "radial-gradient(120% 90% at 25% 15%, #c4b5fd, transparent 55%), radial-gradient(100% 80% at 85% 90%, #7c3aed, transparent 60%), #2e1065" }
              }
            >
              {it.imageSrc && <Image src={it.imageSrc} alt="" fill sizes="352px" className="object-cover object-center" />}
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-5 pt-12 text-white">
                <span className="block text-lg font-semibold tracking-tight">{it.name}</span>
                <span className="block text-xs text-white/85">{it.tagline}</span>
              </span>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center gap-4">
        <button type="button" aria-label="Outil précédent" onClick={() => setActive((a) => clamp(a - 1))} disabled={active === 0} className={arrow}>
          <ChevronLeft aria-hidden className="size-4" />
        </button>
        <p className="w-16 text-center text-sm tabular-nums text-gray-500">
          {active + 1} / {items.length}
        </p>
        <button type="button" aria-label="Outil suivant" onClick={() => setActive((a) => clamp(a + 1))} disabled={active === items.length - 1} className={arrow}>
          <ChevronRight aria-hidden className="size-4" />
        </button>
      </div>

      {/* Description de l’outil au centre */}
      <div aria-live="polite" className="mt-8 w-full max-w-2xl rounded-2xl border border-gray-200 bg-white/90 p-6 text-left backdrop-blur sm:p-8">
        <p className="text-2xl font-semibold tracking-tight text-gray-900">{current.name}</p>
        <p className="mt-3 text-lg leading-snug text-gray-900">
          {current.headlineLead}
          <strong className="font-semibold">{current.headlineItalic}</strong>
          {current.headlineTail}
        </p>
        <p className="mt-3 leading-relaxed text-gray-600">{current.description}</p>
        <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-100 pt-5">
          {current.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-xs text-gray-500">{s.label}</dt>
              <dd className="font-semibold text-gray-900">{s.value}</dd>
            </div>
          ))}
        </dl>
        {current.href && (
          <a href={current.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 font-medium text-violet-700 hover:text-violet-900">
            Voir l’outil <ArrowUpRight aria-hidden className="size-4" />
          </a>
        )}
      </div>
    </div>
  );
}
