import { PenLine } from "lucide-react";
import { ProductArc } from "@/components/ProductArc";
import { FaqList } from "@/components/ProofBlocks";
import { TopoGridBackground } from "@/components/TopoGridBackground";
import LaunchButton from "@/components/ui/launch-button";
import { WorkToolsLogoRibbon } from "@/components/WorkToolsLogoRibbon";
import { FAQ } from "@/lib/clients";
import { siteShowcases } from "@/lib/productions";

export const metadata = {
  title: "Sites vitrines — WebSite Studio",
  description:
    "Sites vitrines et sites de conciergerie sur mesure. Maquette gratuite et rendez-vous de 30 minutes pour étudier votre besoin.",
};

/**
 * Structure d’après docs/contexte/etude-marketing-100-sites.md (§ 8 « Anatomie ») :
 * hero (rendez-vous + maquette gratuite) → sites → outils → déroulé → FAQ → CTA final. Rendez-vous = bouton principal (vente B2B : parler à un expert).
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
      <header className="relative text-center">
        {/* Quadrillage : du haut de la page (sous le header) jusqu’au haut des sites encadrés, où il se fond dans le blanc */}
        <TopoGridBackground className="-bottom-16 -top-32 left-[calc(50%-50vw)] -z-10 w-screen sm:-bottom-[calc(0.5rem+min(9svh,84px))] sm:-top-40" />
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

      {/* Réalisations, directement sous le hero */}
      <section id="sites" aria-labelledby="sites-title" className="mt-6 scroll-mt-32 sm:mt-2">
        <h2 id="sites-title" className="sr-only">
          Sites réalisés
        </h2>
        <ProductArc products={siteShowcases} label="Sites vitrines" />
      </section>

      {/* Le bandeau a déjà ses marges internes : 8 à 10 rem d’air de chaque côté au total */}
      <div className="my-16">
        <WorkToolsLogoRibbon />
      </div>

      {/* Déroulé : lève la peur de l’engagement */}
      <section aria-labelledby="deroule-title">
        <h2 id="deroule-title" className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
          Comment ça se passe
        </h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-gray-200 bg-white p-7 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)]">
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
      <section className="mt-20 rounded-3xl border border-gray-200 bg-white px-6 py-14 text-center shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)] sm:mt-28">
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
