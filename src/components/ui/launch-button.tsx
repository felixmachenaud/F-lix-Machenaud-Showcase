import Link from "next/link";
import { Zap } from "lucide-react";

type Props = {
  href?: string;
  label?: string;
};

/** CTA principal du site (au moins un par page) — un lien, pas un <button>, car il navigue. */
export default function LaunchButton({
  href = "/rendez-vous",
  label = "Lancer mon projet",
}: Props) {
  return (
    <Link
      href={href}
      className="group/btn relative inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-4"
    >
      <div className="absolute -inset-1 rounded-xl bg-violet-600/40 opacity-40 blur transition duration-500 group-hover/btn:opacity-75" />
      <div className="relative flex items-center gap-3 rounded-xl bg-gradient-to-b from-violet-500 via-violet-600 to-violet-700 px-8 py-4 text-yellow-300 shadow-[0_0_0_1px_rgba(139,92,246,0.5),0_4px_0_#4c1d95,0_10px_15px_-3px_rgba(0,0,0,0.5)] transition-all duration-150 active:translate-y-[2px] active:shadow-[0_0_0_1px_rgba(139,92,246,0.5),0_2px_0_#4c1d95]">
        <span className="text-lg font-bold tracking-tight">{label}</span>
        <Zap aria-hidden className="h-5 w-5 fill-yellow-300/40 stroke-[1.5]" />
      </div>
    </Link>
  );
}
