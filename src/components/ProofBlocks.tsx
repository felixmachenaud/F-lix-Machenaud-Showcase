import { Plus } from "lucide-react";
import { FAQ, KEY_FIGURES } from "@/lib/clients";

/** Chiffres clés réels (accueil, produits). */
export function KeyFigures({ figures = KEY_FIGURES }) {
  return (
    <dl className="grid border-y border-gray-200 sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-gray-200">
      {figures.map((f) => (
        <div key={f.client} className="border-b border-gray-200 px-6 py-8 text-center last:border-b-0 sm:border-b-0">
          <dd className="text-4xl font-bold tabular-nums tracking-tight text-gray-900 sm:text-5xl">{f.value}</dd>
          <dt className="mt-2 text-gray-600">
            {f.label}
            <span className="block text-sm text-gray-500">{f.client}</span>
          </dt>
        </div>
      ))}
    </dl>
  );
}

/** Questions fréquentes repliables (accueil, produits). */
export function FaqList({ items = FAQ }) {
  return (
    <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-gray-900 [&::-webkit-details-marker]:hidden">
            {item.q}
            <Plus aria-hidden className="h-5 w-5 shrink-0 text-gray-500 transition group-open:rotate-45" />
          </summary>
          <p className="pb-5 pr-9 leading-relaxed text-gray-600">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
