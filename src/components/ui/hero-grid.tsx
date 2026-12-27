import { cn } from "@/lib/utils";

/** Grille 3×3 à filets fins (référence : capture 404) ; le contenu déborde de la case centrale. */
export function HeroGrid({
  line,
  rows,
  className,
  children,
}: {
  /** Classe de couleur des filets. */
  line: string;
  /** Hauteurs des rangées (classes Tailwind). */
  rows: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "grid grid-cols-[1rem_minmax(0,1fr)_1rem] sm:grid-cols-[minmax(2rem,1fr)_minmax(0,46rem)_minmax(2rem,1fr)]",
        rows,
        className,
      )}
    >
      <div className={`border-b ${line}`} />
      <div className={`border-x border-b ${line}`} />
      <div className={`border-b ${line}`} />

      <div className={`col-start-2 row-start-2 border-x ${line}`} />
      <div className="relative z-10 col-span-full col-start-1 row-start-2 px-4 py-14 text-center sm:py-20">{children}</div>

      <div className={`row-start-3 border-t ${line}`} />
      <div className={`row-start-3 border-x border-t ${line}`} />
      <div className={`row-start-3 border-t ${line}`} />
    </section>
  );
}
