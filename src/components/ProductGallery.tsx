"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { ficheHref, type ProductionShowcase } from "@/lib/productions";

const SKEW = 22;
/** Durée d'un tour complet de la file au rythme de croisière */
const LOOP_SECONDS = 70;
/** Pixels de scroll (≈ deux crans de molette) qui accélèrent la file en arrivant dessus */
const BOOST_SCROLL_BUDGET = 240;
/** Pixels de glissement ajoutés par pixel scrollé pendant ce budget */
const BOOST_FACTOR = 3;
/** Vitesse d'amortissement de l'élan (1/s) */
const DAMPING = 5;
/** Pixels à parcourir avant qu'un appui devienne un glissement plutôt qu'un clic */
const DRAG_THRESHOLD = 6;

type Opened = {
  product: ProductionShowcase;
  /** Carte d'origine, pour lui rendre le focus à la fermeture */
  trigger: HTMLElement;
  /** Position et taille réelles (hors inclinaison) de la carte cliquée */
  from: { left: number; top: number; width: number; height: number };
};

/**
 * Captures inclinées en éventail (réf. « product galery » fournie par Félix) qui défilent lentement.
 * Hors de l'encadré crème, chaque carte n'est qu'un schéma au trait ; elle devient la vraie capture en y entrant.
 * Glisser ou défiler à l'horizontale fait avancer la file. Survol : le défilement s'arrête, la carte survolée s'éclaircit et se lève d'1 cm, les autres se floutent. Clic : la carte se déploie au premier plan.
 */
const noopSubscribe = () => () => {};

export function ProductGallery({ products }: { products: ProductionShowcase[] }) {
  const shots = products.filter((p) => p.imageSrc);
  const [opened, setOpened] = useState<Opened | null>(null);
  const reduce = useReducedMotion();
  // false au rendu serveur, true côté client : le portail attend le DOM.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

  function open(product: ProductionShowcase, el: HTMLElement) {
    const r = el.getBoundingClientRect();
    const width = el.offsetWidth;
    const height = el.offsetHeight;
    setOpened({
      product,
      trigger: el,
      from: { left: r.left + r.width / 2 - width / 2, top: r.top + r.height / 2 - height / 2, width, height },
    });
  }

  // Deux copies de la file : la boucle retombe exactement sur ses pieds.
  const loop = [...shots, ...shots];
  const trackRefs = useRef<(HTMLUListElement | null)[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const paused = useRef(false);
  useEffect(() => {
    paused.current = !!opened;
  }, [opened]);
  const hovering = useRef(false);
  const hostRef = useRef<HTMLDivElement>(null);
  /** Le dernier appui était un glissement : le clic qui suit n'ouvre pas la carte. */
  const dragged = useRef(false);

  // Défilement continu, accéléré par les premiers crans de scroll en arrivant ; on le pilote aussi à la main
  // (molette ou pavé tactile à l'horizontale, glisser à la souris ou au doigt), avec élan.
  useEffect(() => {
    const host = hostRef.current;
    const tracks = trackRefs.current;
    const ul = tracks[0];
    if (!host || !ul) return;
    let period = 0;
    const measure = () => {
      const a = ul.children[0] as HTMLElement | undefined;
      const b = ul.children[shots.length] as HTMLElement | undefined;
      period = a && b ? b.offsetLeft - a.offsetLeft : 0;
    };
    measure();

    let x = 0;
    let boost = 0; // pixels restant à parcourir vers la gauche, amortis
    let budget = BOOST_SCROLL_BUDGET;
    let lastY = window.scrollY;
    let last = 0;
    let raf = 0;
    let visible = false;
    let drag: { id: number; startX: number; x: number; t: number; v: number } | null = null;

    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      if (visible && !reduce && dy > 0 && budget > 0) {
        const used = Math.min(dy, budget);
        budget -= used;
        boost += used * BOOST_FACTOR;
      }
    };

    const onWheel = (e: WheelEvent) => {
      // Maj + molette compte comme horizontal ; la molette verticale garde le défilement de la page.
      const delta = e.deltaX || (e.shiftKey ? e.deltaY : 0);
      if (!delta || (!e.shiftKey && Math.abs(delta) <= Math.abs(e.deltaY))) return;
      e.preventDefault(); // évite aussi le « page précédente » du navigateur
      boost += e.deltaMode === 1 ? delta * 16 : delta;
    };

    const onDown = (e: PointerEvent) => {
      dragged.current = false;
      if (e.button !== 0 || !e.isPrimary) return;
      boost = 0;
      drag = { id: e.pointerId, startX: e.clientX, x: e.clientX, t: e.timeStamp, v: 0 };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (!dragged.current) {
        if (Math.abs(e.clientX - drag.startX) < DRAG_THRESHOLD) return;
        dragged.current = true;
        host.setPointerCapture(e.pointerId);
      }
      const dx = e.clientX - drag.x;
      const dt = Math.max(1, e.timeStamp - drag.t) / 1000;
      x += dx;
      drag.v = drag.v * 0.6 + (dx / dt) * 0.4;
      drag.x = e.clientX;
      drag.t = e.timeStamp;
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      // Élan au lâcher, sauf si le pointeur s'était arrêté avant
      if (dragged.current && !reduce && e.timeStamp - drag.t < 80) boost = -drag.v / DAMPING;
      drag = null;
    };

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (period > 0) {
        const step = reduce ? boost : boost * (1 - Math.exp(-dt * DAMPING)); // l'élan retombe en douceur
        boost -= step;
        const still = reduce || drag || paused.current || hovering.current;
        x = (x - (still ? 0 : (period / LOOP_SECONDS) * dt) - step) % period;
        if (x > 0) x -= period;
        // Les deux couches (schémas et captures) bougent d'un seul bloc
        for (const t of tracks) if (t) t.style.transform = `translate3d(${x}px,0,0)`;
      }
      raf = requestAnimationFrame(frame);
    };

    // Hors écran : tout s'arrête et l'accélération se recharge.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else {
        budget = BOOST_SCROLL_BUDGET;
        boost = 0;
      }
    });
    io.observe(host);

    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    host.addEventListener("wheel", onWheel, { passive: false });
    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerup", onUp);
    host.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      host.removeEventListener("wheel", onWheel);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerup", onUp);
      host.removeEventListener("pointercancel", onUp);
    };
  }, [reduce, shots.length]);

  // real = captures (visibles seulement dans l'encadré crème), sinon cartes « schéma » au trait.
  const track = (real: boolean) => (
    <ul ref={(el) => { trackRefs.current[real ? 1 : 0] = el; }} className="flex w-max will-change-transform">
      {loop.map((product, i) => {
        const isHovered = hovered === i;
        const dimmed = hovered !== null && !isHovered;
        return (
          <li
            key={`${product.id}-${i}`}
            className="relative -mr-20 shrink-0 sm:-mr-32"
            style={{ zIndex: loop.length - i }} /* la carte de gauche recouvre toujours le bord gauche de la suivante, même survolée */
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
          >
            <button
              type="button"
              aria-hidden={!real || i >= shots.length || undefined}
              tabIndex={real && i < shots.length ? 0 : -1}
              aria-label={`Agrandir ${product.name}`}
              onClick={(e) => open(product, e.currentTarget)}
              onFocus={() => real && setHovered(i)}
              onBlur={() => real && setHovered(null)}
              className={`relative block aspect-[16/10] w-72 overflow-hidden rounded-lg transition-[opacity,filter,translate] duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 sm:w-[30rem] ${
                real
                  ? "bg-white shadow-[0_30px_60px_-25px_rgba(15,23,42,0.45)] ring-1 ring-black/5"
                  : "border-[1.5px] border-gray-900 bg-white text-gray-900"
              } ${dimmed ? "opacity-60 blur-[3px]" : ""} ${isHovered ? "brightness-110 [translate:0_-1cm]" : ""}`}
              style={{ transform: `skewY(${SKEW}deg)` }}
            >
              {real ? (
                <>
                  <Image src={product.imageSrc!} alt="" fill sizes="480px" className="object-cover object-center" />
                  {/* voile clair, comme les plans translucides de la référence ; il s'efface au survol */}
                  <span className={`absolute inset-0 bg-white/15 transition-opacity duration-500 ${isHovered ? "opacity-0" : ""}`} />
                </>
              ) : (
                <Wireframe variant={i % 3} />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );

  // Même encart horizontal pour le fond crème et la découpe des captures : la bascule schéma → capture tombe pile sur son bord.
  const panelInset = "inset-x-8 sm:inset-x-24 lg:inset-x-40";
  const panelClip =
    "[clip-path:inset(0_2rem_round_1.5rem)] sm:[clip-path:inset(0_6rem_round_2rem)] lg:[clip-path:inset(0_10rem_round_2rem)]";

  return (
    <>
      <div
        ref={hostRef}
        className="relative mt-8 cursor-grab touch-pan-y select-none overflow-hidden py-24 active:cursor-grabbing sm:mt-12 sm:py-36"
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // detail 0 = clavier : toujours accepté
          if (dragged.current && e.detail !== 0) e.stopPropagation();
        }}
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
      >
        <div
          aria-hidden
          className={`absolute inset-y-0 ${panelInset} rounded-3xl bg-[#F8F5EE] ring-1 ring-black/5 sm:rounded-[2rem]`}
          style={{ backgroundImage: "radial-gradient(rgba(15,23,42,0.13) 1.2px, transparent 1.3px)", backgroundSize: "18px 18px" }}
        />
        <div className="relative">{track(false)}</div>
        <div className={`absolute inset-0 py-24 sm:py-36 ${panelClip}`}>{track(true)}</div>
      </div>

      {/* Portail : la vue agrandie passe aussi au-dessus du header fixe */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {opened && (
              <ExpandedProduct
                key={opened.product.id}
                opened={opened}
                reduce={!!reduce}
                onClose={() => {
                  opened.trigger.focus({ preventScroll: true });
                  setOpened(null);
                }}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

function ExpandedProduct({ opened, reduce, onClose }: { opened: Opened; reduce: boolean; onClose: () => void }) {
  const { product, from } = opened;
  const fiche = ficheHref(product.id);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState(() => targetBox());

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !dialogRef.current) return;
      // Garde le focus dans la fenêtre
      const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([tabindex='-1'])");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => setTarget(targetBox());
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const start = { ...from, skewY: SKEW, opacity: reduce ? 0 : 1 };
  const transition = reduce ? { duration: 0.15 } : { type: "spring" as const, stiffness: 140, damping: 22 };

  return (
    <div ref={dialogRef} className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={product.name}>
      <motion.button
        type="button"
        aria-label="Fermer"
        tabIndex={-1}
        className="absolute inset-0 bg-white/40 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        className="absolute flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_40px_120px_-30px_rgba(15,23,42,0.55)] ring-1 ring-black/10"
        initial={start}
        animate={{ ...target, skewY: 0, opacity: 1 }}
        exit={start}
        transition={transition}
      >
        <div className="relative min-h-0 flex-1 bg-gray-100">
          {/* Version déjà chargée par la galerie dessous, pour ne pas voir de gris pendant le déploiement */}
          <Image src={product.imageSrc!} alt="" fill sizes="480px" className="object-cover object-center" />
          <Image src={product.imageSrc!} alt={`Aperçu de ${product.name}`} fill sizes="1100px" className="object-cover object-center" />
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-gray-100 px-5 py-4 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="text-lg font-semibold tracking-tight text-gray-900">{product.name}</p>
            <p className="text-sm text-gray-600">{product.tagline}</p>
          </div>
          {fiche && (
            <Link href={fiche} className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-50">
              Voir la fiche
            </Link>
          )}
          {product.href && (
            <Link
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-black"
            >
              Voir le site <ArrowUpRight aria-hidden className="h-4 w-4" />
            </Link>
          )}
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-gray-900 shadow ring-1 ring-black/10 hover:bg-white"
        >
          <X aria-hidden className="h-5 w-5" />
        </button>
      </motion.div>
    </div>
  );
}

/** Taille finale : 16/10 + barre d'infos, centrée, sans dépasser l'écran. */
function targetBox() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(vw * 0.92, 1100);
  const height = Math.min(width * 0.625 + 84, vh * 0.86);
  return { left: (vw - width) / 2, top: (vh - height) / 2, width, height };
}

/** Croquis au trait d'une page web, montré tant que la carte est hors de l'encadré. */
function Wireframe({ variant }: { variant: number }) {
  return (
    <svg viewBox="0 0 160 100" aria-hidden className="absolute inset-0 h-full w-full" fill="none" stroke="currentColor" strokeWidth={0.6} strokeLinecap="round" strokeLinejoin="round">
      {/* barre de navigation */}
      <circle cx="12" cy="10" r="3" />
      <path d="M100 10h10M116 10h10M132 10h16M4 19h152" />
      {variant === 0 && (
        <>
          <rect x="14" y="27" width="132" height="42" rx="2" />
          <path d="M14 27l132 42M146 27L14 69" strokeDasharray="2 3" />
          <path d="M40 79h80M56 86h48" />
          <rect x="66" y="90" width="28" height="6" rx="3" />
        </>
      )}
      {variant === 1 && (
        <>
          <path d="M14 34h56M14 42h48M14 50h52M14 58h30" />
          <rect x="14" y="68" width="30" height="8" rx="4" />
          <rect x="86" y="28" width="60" height="56" rx="2" />
          <path d="M90 78l16-20 12 13 8-8 16 15" />
          <circle cx="130" cy="42" r="5" />
        </>
      )}
      {variant === 2 && (
        <>
          <path d="M50 32h60M62 40h36" />
          {[14, 62, 110].map((x) => (
            <g key={x}>
              <rect x={x} y="52" width="36" height="38" rx="2" />
              <path d={`M${x + 6} 62h24M${x + 6} 70h18M${x + 6} 78h20`} />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
