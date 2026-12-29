"use client";

import { useMemo, useRef, useState } from "react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ArcGallery, type ArcGalleryApi } from "@/components/ui/arc-gallery";
import type { ProductionShowcase } from "@/lib/productions";

const CATEGORY_LABEL: Record<ProductionShowcase["category"], string> = {
  vitrine: "Site vitrine",
  conciergerie: "Conciergerie & L.C.D",
  logiciel: "Logiciel métier",
};

/** Visuel neutre des outils sans capture publique. */
const FALLBACK_IMAGE = "/images/produits/outil.svg";

const arrow =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-900 transition hover:border-violet-300 hover:text-violet-700";

/**
 * Galerie en arc des produits : on fait glisser la bande, elle se cale sur un produit,
 * dont la fiche complète s'affiche dessous.
 */
export function ProductArc({ products, label }: { products: ProductionShowcase[]; label: string }) {
  const items = useMemo(
    () =>
      products.map((p) => ({
        // Version redimensionnée et compressée par Next (2 × 960 px)
        image: getImageProps({ src: p.imageSrc ?? FALLBACK_IMAGE, alt: "", width: 960, height: 649 }).props.src,
        title: p.name,
        caption: p.tagline,
        href: p.href,
      })),
    [products],
  );
  const [active, setActive] = useState(0);
  const api = useRef<ArcGalleryApi | null>(null);
  const p = products[active];
  // L'index est aussi tenu ici : la fiche suit les flèches même si WebGL est indisponible.
  const go = (d: number) => {
    setActive((a) => (a + d + products.length) % products.length);
    api.current?.go(d);
  };

  return (
    <div>
      {/* Pleine largeur d'écran, hors du conteneur de la page */}
      <ArcGallery
        items={items}
        className="ml-[calc(50%-50vw)] w-screen"
        labels={false}
        heightClassName="h-[21rem] sm:h-[min(65svh,601px)]"
        onActiveChange={setActive}
        apiRef={api}
        cursor={
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-violet-600 text-[12px] font-semibold text-yellow-300 shadow-[0_16px_36px_-12px_rgba(76,29,149,0.7)]">
            Voir
          </span>
        }
      />

      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-gray-500 pointer-coarse:hidden">Faites glisser pour parcourir</p>
          <p className="hidden text-sm text-gray-500 pointer-coarse:block">Balayez pour parcourir</p>
          <div className="flex gap-2">
            <button type="button" className={arrow} onClick={() => go(-1)} aria-label={`${label} : précédent`}>
              <ArrowLeft aria-hidden className="h-5 w-5" />
            </button>
            <button type="button" className={arrow} onClick={() => go(1)} aria-label={`${label} : suivant`}>
              <ArrowRight aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </div>

        <article aria-live="polite" className="mt-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] sm:p-8">
          <p className="text-[13px] font-medium text-violet-700">
            {CATEGORY_LABEL[p.category]} · {active + 1} / {products.length}
          </p>
          <h3 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">{p.name}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-gray-700">
            {p.headlineLead}
            <strong className="font-semibold text-gray-900">{p.headlineItalic}</strong>
            {p.headlineTail}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-500">{p.description}</p>
          {p.stats.length > 0 && (
            <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-gray-100 pt-5">
              {p.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs text-gray-500">{s.label}</dt>
                  <dd className="text-lg font-semibold tabular-nums tracking-tight text-gray-900">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-6">
            {p.href ? (
              <Link
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-gray-900 px-5 text-sm font-semibold text-gray-900 transition hover:bg-gray-900 hover:text-white"
              >
                Voir le site
                <ArrowUpRight aria-hidden className="h-4 w-4" />
              </Link>
            ) : (
              <Link
                href="/rendez-vous"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-gray-300 px-5 text-sm font-semibold text-gray-700 transition hover:border-gray-900 hover:text-gray-900"
              >
                Demander une démo
              </Link>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
