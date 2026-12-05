import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, ImageIcon, Ruler, type LucideIcon } from "lucide-react";
import type { ProductionShowcase } from "@/lib/productions";

/** Visuel neutre des outils sans capture publique */
const TOOL_ICONS: Record<string, LucideIcon> = {
  "outils-conciergerie": CalendarCheck,
  "espace-architecte": Ruler,
  "production-rendus": ImageIcon,
};

const CATEGORY_LABEL: Record<ProductionShowcase["category"], string> = {
  vitrine: "Site vitrine",
  conciergerie: "Conciergerie & L.C.D",
  logiciel: "Logiciel métier",
};

function ProductVisual({ product, sizes }: { product: ProductionShowcase; sizes: string }) {
  if (product.imageSrc) {
    return (
      <Image
        src={product.imageSrc}
        alt={`Aperçu de ${product.name}`}
        fill
        sizes={sizes}
        className="object-cover object-top"
      />
    );
  }
  const Icon = TOOL_ICONS[product.id] ?? ImageIcon;
  return (
    <div className="flex h-full w-full items-center justify-center bg-gray-50">
      <Icon aria-hidden className="h-12 w-12 stroke-[1.25] text-[#7C3AED]" />
    </div>
  );
}

/** /produits : fiche produit complète */
export function ProductCard({ product }: { product: ProductionShowcase }) {
  const { id, name, href, category, headlineLead, headlineItalic, headlineTail, description, stats } = product;
  return (
    <article
      id={id}
      className="flex scroll-mt-32 flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-[0_8px_32px_-14px_rgba(15,23,42,0.12)]"
    >
      <div className="relative aspect-video bg-gray-100">
        <ProductVisual product={product} sizes="(max-width: 768px) 100vw, 560px" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <p className="text-[13px] font-medium text-[#7C3AED]">{CATEGORY_LABEL[category]}</p>
        <h3 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">{name}</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-gray-700">
          {headlineLead}
          <strong className="font-semibold text-gray-900">{headlineItalic}</strong>
          {headlineTail}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-gray-500">{description}</p>
        {stats.length > 0 && (
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-gray-100 pt-5">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs text-gray-500">{s.label}</dt>
                <dd className="text-lg font-semibold tabular-nums tracking-tight text-gray-900">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-auto pt-6">
          {href ? (
            <Link
              href={href}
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
      </div>
    </article>
  );
}
