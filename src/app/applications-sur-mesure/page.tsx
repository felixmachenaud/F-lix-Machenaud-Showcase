import Image from "next/image";
import { ArrowDown, Play } from "lucide-react";
import { HeroGrid } from "@/components/ui/hero-grid";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import LaunchButton from "@/components/ui/launch-button";
import { RotatingTrade } from "@/components/ui/rotating-trade";
import { WorkToolsLogoRibbon } from "@/components/WorkToolsLogoRibbon";
import { applications, type Application } from "@/lib/productions";

export const metadata = {
  title: "Applications sur mesure — WebSite Studio",
  description:
    "WS.Archi pour les architectes, WS.Transport pour les transporteurs : des applications métier sur mesure, à tester gratuitement.",
};

function ApplicationSection({ app }: { app: Application }) {
  return (
    <section id={app.id} aria-labelledby={`${app.id}-titre`} className="scroll-mt-16 pt-20 sm:pt-28">
      <h2 id={`${app.id}-titre`} className="px-4 text-center text-5xl font-bold tracking-[-0.04em] text-gray-900 sm:text-7xl">
        WS.<span style={{ color: app.color }}>{app.trade}</span>
      </h2>

      <div className="mx-auto mt-10 grid max-w-6xl items-center gap-8 px-4 sm:mt-14 sm:px-8 lg:grid-cols-[3fr_2fr] lg:gap-12">
        {/* Encadré vidéo, en attendant la vidéo : remplacer l’image et la pastille par <video controls> */}
        <div className="relative aspect-video overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_24px_60px_-30px_rgba(15,23,42,0.35)]">
          <Image src={app.imageSrc!} alt="" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover object-top" />
          <p className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-gray-900/85 px-4 py-2 text-sm font-medium text-white">
            <Play aria-hidden className="h-4 w-4 fill-white" />
            Vidéo bientôt disponible
          </p>
        </div>

        <div>
          <p className="text-pretty text-2xl font-medium leading-snug tracking-tight text-gray-900">
            {app.headlineLead}
            <strong className="font-bold">{app.headlineItalic}</strong>
            {app.headlineTail}
          </p>
          <p className="mt-4 leading-relaxed text-gray-600">{app.description}</p>
          <div className="mt-8">
            <LaunchButton href="/contact" label="Testez gratuitement" tone={app.tone} />
          </div>
        </div>
      </div>

      <div role="group" aria-label={`Images de ${app.name}`} className="mt-14 overflow-hidden py-4 sm:mt-20">
        <InfiniteSlider gap={24} speed={40}>
          {/* Liste doublée : la file couvre aussi les très grands écrans */}
          {[...app.gallery, ...app.gallery].map((shot, i) => (
            <div
              key={i}
              className="relative aspect-video w-72 shrink-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_16px_40px_-24px_rgba(15,23,42,0.4)] sm:w-[34rem]"
            >
              <Image
                src={shot.src}
                alt={i < app.gallery.length ? shot.alt : ""}
                fill
                sizes="(min-width: 640px) 544px, 288px"
                className="object-cover object-top"
              />
            </div>
          ))}
        </InfiniteSlider>
      </div>
    </section>
  );
}

export default function ApplicationsPage() {
  return (
    <main>
      {/* Même grille que l’accueil, en bleu roi, sur toute la hauteur de l’écran sous le header */}
      <HeroGrid
        line="border-[#4169E1]/60"
        rows="grid-rows-[minmax(2rem,1fr)_auto_minmax(2rem,1fr)]"
        className="-mt-8 min-h-[calc(100svh-4rem)] sm:-mt-12"
      >
        <h1 className="text-balance text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.045em] text-gray-900 sm:text-[min(5.6vw,6rem)]">
          Des applications pour tous les métiers
        </h1>
        <div className="mt-8 text-[2.9rem] leading-tight sm:mt-10 sm:text-[min(6.4vw,7rem)]">
          <RotatingTrade trades={applications.map(({ trade, color }) => ({ trade, color }))} />
        </div>
        <nav aria-label="Applications par métier" className="mt-10 flex flex-wrap justify-center gap-5">
          {applications.map((app) => (
            <LaunchButton key={app.id} href={`#${app.id}`} label={app.trade} tone={app.tone} icon={ArrowDown} />
          ))}
        </nav>
      </HeroGrid>

      {applications.map((app) => (
        <ApplicationSection key={app.id} app={app} />
      ))}

      <WorkToolsLogoRibbon />
    </main>
  );
}
