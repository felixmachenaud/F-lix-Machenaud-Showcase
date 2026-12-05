import { ProductCard } from "@/components/ProductCards";
import { WorkToolsLogoRibbon } from "@/components/WorkToolsLogoRibbon";
import LaunchButton from "@/components/ui/launch-button";
import { siteShowcases, softwareShowcases } from "@/lib/productions";

export const metadata = {
  title: "Produits Web — WebSite Studio",
  description:
    "Sites vitrine, sites de conciergerie, logiciels et outils métier sur mesure : architectes d’intérieur, conciergeries, production de rendus.",
};

const sections = [
  {
    id: "sites",
    title: "Sites web",
    text: "Des vitrines pensées pour transformer les visiteurs en demandes.",
    products: siteShowcases,
  },
  {
    id: "logiciels",
    title: "Logiciels & outils métier",
    text: "Des outils sur mesure pour gagner du temps chaque jour.",
    products: softwareShowcases,
  },
];

export default function ProduitsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
      <header className="mx-auto max-w-3xl text-center">
        <h1 className="text-balance text-5xl font-semibold tracking-[-0.035em] text-gray-900 sm:text-7xl">
          Produits Web
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-gray-600">
          Sites, logiciels et outils métier conçus sur mesure — pour des conciergeries, des
          architectes d’intérieur, des commerces et des entreprises.
        </p>
        <div className="mt-9">
          <LaunchButton />
        </div>
      </header>

      {sections.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="mt-16 scroll-mt-32 sm:mt-24">
          <h2 id={`${section.id}-title`} className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            {section.title}
          </h2>
          <p className="mt-2 text-gray-600">{section.text}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
            {section.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ))}

      <WorkToolsLogoRibbon />
    </main>
  );
}
