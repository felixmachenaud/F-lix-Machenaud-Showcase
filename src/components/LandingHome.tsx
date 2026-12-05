import Image from "next/image";
import Link from "next/link";
import { Compass, Play, Plus } from "lucide-react";
import { ProductGallery } from "@/components/ProductGallery";
import { RotatingWord } from "@/components/ui/animated-hero";
import LaunchButton from "@/components/ui/launch-button";
import { LogoCloud } from "@/components/ui/logo-cloud-3";
import { CLIENT_LOGOS, FAQ, KEY_FIGURES } from "@/lib/clients";
import { PORTRAIT_PUBLIC_PATH } from "@/lib/portrait";
import { productionShowcases } from "@/lib/productions";

const line = "border-gray-200";

/**
 * Accueil, d’après docs/contexte/etude-marketing-100-sites.md (§ 8 « Anatomie ») :
 * hero → logos → vidéo → chiffres → produits par métier → FAQ → CTA final (pied de page).
 */
export function LandingHome() {
  return (
    <main className="pb-6">
      {/* Hero : grille 3×3 à filets fins (référence : capture 404), titre qui déborde de la case centrale */}
      <section className="grid grid-cols-[1rem_minmax(0,1fr)_1rem] grid-rows-[3rem_auto_3rem] sm:grid-cols-[minmax(2rem,1fr)_minmax(0,46rem)_minmax(2rem,1fr)] sm:grid-rows-[5rem_auto_5rem]">
        <div className={`border-b ${line}`} />
        <div className={`border-x border-b ${line}`} />
        <div className={`border-b ${line}`} />

        <div className="col-start-1 row-start-2" />
        <div className={`col-start-2 row-start-2 border-x ${line}`} />
        <div className="col-start-3 row-start-2" />
        <div className="relative z-10 col-span-full row-start-2 px-4 py-14 text-center sm:py-20">
          <h1 className="text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] text-gray-900 sm:text-[min(5.6vw,6rem)]">
            <span className="block sm:whitespace-nowrap">Lancez le site qui vous apporte</span>
            <RotatingWord />
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-lg leading-relaxed text-gray-600 sm:text-xl">
            Sites web et logiciels métier sur mesure, pour les conciergeries, les architectes
            d’intérieur, les commerces et les PME.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <LaunchButton />
            <Link
              href="/produits"
              className="inline-flex min-h-[3.25rem] items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 text-lg font-medium tracking-tight text-gray-900 transition hover:border-gray-300 hover:bg-gray-50"
            >
              <Compass aria-hidden className="h-5 w-5 stroke-[1.75]" />
              Voir les produits
            </Link>
          </div>
        </div>

        <div className={`row-start-3 border-t ${line}`} />
        <div className={`row-start-3 border-x border-t ${line}`} />
        <div className={`row-start-3 border-t ${line}`} />
      </section>

      {/* Logos clients, juste sous le hero */}
      <section aria-label="Clients" className="mx-auto max-w-6xl px-4 pt-12 sm:px-8 sm:pt-16">
        <LogoCloud logos={CLIENT_LOGOS} className="opacity-90" />
      </section>

      {/* Encadré vidéo de présentation — l'image est provisoire, en attendant la vidéo */}
      <section aria-labelledby="video-titre" className="mx-auto mt-10 max-w-5xl px-4 sm:px-8">
        <h2 id="video-titre" className="sr-only">
          Présentation du service en vidéo
        </h2>
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)]">
          <Image
            src={PORTRAIT_PUBLIC_PATH}
            alt="Félix Machenaud, fondateur de WebSite Studio"
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain object-bottom"
          />
          <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-gray-900/85 px-4 py-2 text-sm font-medium text-white">
            <Play aria-hidden className="h-4 w-4 fill-white" />
            Vidéo bientôt disponible
          </p>
        </div>
      </section>

      {/* Chiffres clés */}
      <section aria-label="Résultats obtenus" className="mx-auto mt-10 max-w-6xl px-4 sm:px-8">
        <dl className={`grid border-y ${line} sm:grid-cols-3 sm:divide-x sm:divide-gray-200`}>
          {KEY_FIGURES.map((f) => (
            <div key={f.client} className={`border-b ${line} px-6 py-8 text-center last:border-b-0 sm:border-b-0`}>
              <dd className="text-4xl font-bold tabular-nums tracking-tight text-gray-900 sm:text-5xl">{f.value}</dd>
              <dt className="mt-2 text-gray-600">
                {f.label}
                <span className="block text-sm text-gray-500">{f.client}</span>
              </dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Produits par métier */}
      <section aria-labelledby="produits-accueil" className="mt-20 sm:mt-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <h2 id="produits-accueil" className="text-balance text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Des produits pensés pour votre métier
          </h2>
        </div>
        <ProductGallery products={productionShowcases} />
      </section>

      {/* FAQ : lever les dernières objections */}
      <section aria-labelledby="faq-titre" className="mx-auto mt-20 max-w-3xl px-4 sm:mt-28 sm:px-8">
        <h2 id="faq-titre" className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          Questions fréquentes
        </h2>
        <div className={`mt-8 divide-y divide-gray-200 border-y ${line}`}>
          {FAQ.map((item) => (
            <details key={item.q} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-gray-900 [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus aria-hidden className="h-5 w-5 shrink-0 text-gray-500 transition group-open:rotate-45" />
              </summary>
              <p className="pb-5 pr-9 leading-relaxed text-gray-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
