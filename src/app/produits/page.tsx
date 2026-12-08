import { ArrowDown, Globe, MessageCircle, PenLine, Wrench, type LucideIcon } from "lucide-react";
import { ProductArc } from "@/components/ProductArc";
import { FaqList, KeyFigures } from "@/components/ProofBlocks";
import LaunchButton from "@/components/ui/launch-button";
import { PerspectiveGallery } from "@/components/ui/perspective-gallery";
import { WorkToolsLogoRibbon } from "@/components/WorkToolsLogoRibbon";
import { siteShowcases, softwareShowcases, type ProductionShowcase } from "@/lib/productions";

export const metadata = {
  title: "Produits Web — WebSite Studio",
  description:
    "Sites vitrine, sites de conciergerie, logiciels et outils métier sur mesure. Maquette gratuite et rendez-vous de 30 minutes pour étudier votre besoin.",
};

/**
 * Structure d’après docs/contexte/etude-marketing-100-sites.md (§ 8 « Anatomie ») :
 * hero (rendez-vous + maquette gratuite) → preuve → « pour qui ? » → sites → outils
 * → déroulé → FAQ → CTA final. Rendez-vous = bouton principal (vente B2B : parler à un expert).
 */
const MAQUETTE = { href: "/contact", label: "Recevoir ma maquette gratuite", icon: PenLine };

const paths = [
  {
    href: "#sites",
    icon: Globe,
    title: "Un site qui m’apporte des clients",
    text: "Vitrine, réservation, conciergerie : un site clair qui transforme les visiteurs en demandes.",
  },
  {
    href: "#logiciels",
    icon: Wrench,
    title: "Un outil qui me fait gagner du temps",
    text: "Planning, espace client, back-office : un logiciel taillé pour votre façon de travailler.",
  },
];

const steps = [
  { title: "On échange 30 minutes", text: "Vous m’exposez votre activité et votre problématique ; je vous dis ce qui est faisable." },
  { title: "Je vous envoie une maquette gratuite", text: "Vous voyez à quoi ressemblera votre site ou votre outil avant de vous engager." },
  { title: "Je réalise et je mets en ligne", text: "Développement, mise en ligne et accompagnement ensuite : vous n’avez rien de technique à gérer." },
];

function Section({
  id,
  title,
  products,
  cta,
  perspective = false,
}: {
  id: string;
  title: string;
  products: ProductionShowcase[];
  cta: { href: string; label: string; icon: LucideIcon };
  /** Outils métier : bande en perspective avec la description de chaque outil. */
  perspective?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-20 scroll-mt-32 sm:mt-28">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <h2 id={`${id}-title`} className="max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.03em] text-gray-900 sm:text-6xl">
          {title}
        </h2>
        <div className="shrink-0">
          <LaunchButton tone="yellow" {...cta} />
        </div>
      </div>
      {perspective ? (
        <PerspectiveGallery items={products} label={title} className="mt-6" />
      ) : (
        <ProductArc products={products} label={title} />
      )}
    </section>
  );
}

export default function ProduitsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      {/* Hero : titre court, pour qui, bouton principal + secondaire, micro-réassurance */}
      <header className="mx-auto text-center">
        <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-[-0.035em] text-gray-900 sm:text-[min(5.4vw,4.75rem)]">
          <span className="sm:whitespace-nowrap">Votre site ou votre application,</span>{" "}
          <span className="block font-extrabold">sur mesure</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-gray-600">
          Sites web et logiciels métier pour les conciergeries, les architectes d’intérieur, les
          commerces et les PME.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <LaunchButton label="Prendre rendez-vous" />
          <LaunchButton tone="yellow" {...MAQUETTE} />
        </div>
      </header>

      {/* Preuve : chiffres réels */}
      <section aria-label="Résultats obtenus" className="mt-16">
        <KeyFigures />
      </section>

      {/* Pour qui ? Le visiteur choisit son chemin */}
      <nav aria-label="Que cherchez-vous ?" className="mt-20 grid gap-4 sm:mt-28 md:grid-cols-2">
        {paths.map(({ href, icon: Icon, title, text }) => (
          <a
            key={href}
            href={href}
            className="group flex flex-col rounded-2xl border border-gray-200 bg-white/80 p-7 backdrop-blur transition hover:border-violet-300 hover:bg-white"
          >
            <Icon aria-hidden className="h-7 w-7 stroke-[1.5] text-violet-600" />
            <span className="mt-5 text-2xl font-semibold tracking-tight text-gray-900">{title}</span>
            <span className="mt-2 text-gray-600">{text}</span>
            <span className="mt-6 inline-flex items-center gap-2 font-medium text-violet-700">
              Voir les réalisations
              <ArrowDown aria-hidden className="h-4 w-4 transition group-hover:translate-y-0.5" />
            </span>
          </a>
        ))}
      </nav>

      <Section
        id="sites"
        title="Des sites qui transforment vos visiteurs en demandes"
        products={siteShowcases}
        cta={MAQUETTE}
      />

      <Section
        id="logiciels"
        title="Des outils métier qui vous font gagner du temps"
        products={softwareShowcases}
        perspective
        cta={{ href: "/rendez-vous", label: "Exposer ma problématique", icon: MessageCircle }}
      />

      {/* Applications qu'on peut brancher aux outils */}
      <WorkToolsLogoRibbon />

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
        <FaqList />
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
