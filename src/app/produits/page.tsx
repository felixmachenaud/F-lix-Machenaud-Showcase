import { PenLine } from "lucide-react";
import { ProductArc } from "@/components/ProductArc";
import { FaqList, KeyFigures } from "@/components/ProofBlocks";
import LaunchButton from "@/components/ui/launch-button";
import { FAQ, KEY_FIGURES } from "@/lib/clients";
import { siteShowcases } from "@/lib/productions";

export const metadata = {
  title: "Sites vitrines — WebSite Studio",
  description:
    "Sites vitrines et sites de conciergerie sur mesure. Maquette gratuite et rendez-vous de 30 minutes pour étudier votre besoin.",
};

/**
 * Structure d’après docs/contexte/etude-marketing-100-sites.md (§ 8 « Anatomie ») :
 * hero (rendez-vous + maquette gratuite) → preuve → sites → déroulé → FAQ → CTA final. Rendez-vous = bouton principal (vente B2B : parler à un expert).
 */
const MAQUETTE = { href: "/contact", label: "Recevoir ma maquette gratuite", icon: PenLine };

const steps = [
  { title: "On échange 30 minutes", text: "Vous m’exposez votre activité et votre problématique ; je vous dis ce qui est faisable." },
  { title: "Je vous envoie une maquette gratuite", text: "Vous voyez à quoi ressemblera votre site avant de vous engager." },
  { title: "Je réalise et je mets en ligne", text: "Développement, mise en ligne et accompagnement ensuite : vous n’avez rien de technique à gérer." },
];

export default function ProduitsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      {/* Hero : titre court, pour qui, bouton principal + secondaire, micro-réassurance */}
      <header className="mx-auto text-center">
        <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.035em] text-gray-900 sm:text-[min(5.4vw,4.75rem)]">
          <span className="sm:whitespace-nowrap">Votre site vitrine,</span>{" "}
          <span className="block font-extrabold">sur mesure</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-gray-600">
          Des sites web pour les conciergeries, les architectes d’intérieur, les
          commerces et les PME.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <LaunchButton label="Prendre rendez-vous" />
          <LaunchButton tone="yellow" {...MAQUETTE} />
        </div>
      </header>

      {/* Preuve : chiffres réels */}
      <section aria-label="Résultats obtenus" className="mt-16">
        <KeyFigures figures={KEY_FIGURES.filter((f) => !f.app)} />
      </section>

      <section id="sites" aria-labelledby="sites-title" className="mt-20 scroll-mt-32 sm:mt-28">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 id="sites-title" className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-gray-900 sm:text-6xl">
            Des sites qui transforment vos visiteurs en demandes
          </h2>
          <div className="shrink-0">
            <LaunchButton tone="yellow" {...MAQUETTE} />
          </div>
        </div>
        <ProductArc products={siteShowcases} label="Sites vitrines" />
      </section>

      {/* Déroulé : lève la peur de l’engagement */}
      <section aria-labelledby="deroule-title" className="mt-20 sm:mt-28">
        <h2 id="deroule-title" className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          Comment ça se passe
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-gray-200 bg-white/80 p-7 backdrop-blur">
              <span className="text-sm font-semibold text-violet-700">Étape {i + 1}</span>
              <p className="mt-2 text-xl font-semibold tracking-tight text-gray-900">{step.title}</p>
              <p className="mt-2 text-gray-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto mt-20 max-w-3xl sm:mt-28">
        <h2 id="faq-title" className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          Questions fréquentes
        </h2>
        <FaqList items={FAQ.filter((f) => !f.app)} />
      </section>

      {/* CTA final : la même paire de boutons qu’en haut */}
      <section className="mt-20 rounded-3xl border border-gray-200 bg-white/85 px-6 py-14 text-center backdrop-blur sm:mt-28">
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          Prêt à voir votre projet prendre forme ?
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <LaunchButton label="Prendre rendez-vous" />
          <LaunchButton tone="yellow" {...MAQUETTE} />
        </div>
      </section>
    </main>
  );
}
