import Link from "next/link";
import { Zap, type LucideIcon } from "lucide-react";

type Props = {
  href?: string;
  label?: string;
  /** violet : CTA principal ; yellow : CTA secondaire ; green : WS.Archi. Même relief enfoncé au clic. */
  tone?: "violet" | "yellow" | "green";
  icon?: LucideIcon;
  /** sm : version compacte pour le header. */
  size?: "md" | "sm";
};

const TONES = {
  violet: {
    glow: "bg-violet-600/40",
    face: "bg-gradient-to-b from-violet-500 via-violet-600 to-violet-700 text-yellow-300 shadow-[0_0_0_1px_rgba(139,92,246,0.5),0_4px_0_#4c1d95,0_10px_15px_-3px_rgba(0,0,0,0.5)] active:shadow-[0_0_0_1px_rgba(139,92,246,0.5),0_2px_0_#4c1d95]",
    icon: "fill-yellow-300/40",
  },
  yellow: {
    glow: "bg-yellow-400/50",
    face: "bg-gradient-to-b from-yellow-200 via-yellow-300 to-yellow-400 text-violet-700 shadow-[0_0_0_1px_rgba(234,179,8,0.6),0_4px_0_#a16207,0_10px_15px_-3px_rgba(0,0,0,0.3)] active:shadow-[0_0_0_1px_rgba(234,179,8,0.6),0_2px_0_#a16207]",
    icon: "fill-violet-700/20",
  },
  green: {
    glow: "bg-green-600/40",
    face: "bg-gradient-to-b from-green-600 via-green-700 to-green-800 text-white shadow-[0_0_0_1px_rgba(22,163,74,0.5),0_4px_0_#14532d,0_10px_15px_-3px_rgba(0,0,0,0.4)] active:shadow-[0_0_0_1px_rgba(22,163,74,0.5),0_2px_0_#14532d]",
    icon: "fill-white/20",
  },
};

/** Bouton d'action du site (au moins un par page) — un lien, pas un <button>, car il navigue. */
export default function LaunchButton({
  href = "/rendez-vous",
  label = "Lancer mon projet",
  tone = "violet",
  icon: Icon = Zap,
  size = "md",
}: Props) {
  const t = TONES[tone];
  const sm = size === "sm";
  return (
    <Link
      href={href}
      className="group/btn relative inline-block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-4"
    >
      <div className={`absolute -inset-1 rounded-xl ${t.glow} opacity-40 blur transition duration-500 group-hover/btn:opacity-75`} />
      <div className={`relative flex items-center gap-3 rounded-xl ${sm ? "gap-2 px-4 py-2" : "px-8 py-4"} transition-all duration-150 active:translate-y-[2px] ${t.face}`}>
        <span className={`${sm ? "text-sm" : "text-lg"} font-bold tracking-tight`}>{label}</span>
        <Icon aria-hidden className={`${sm ? "h-4 w-4" : "h-5 w-5"} stroke-[1.5] ${t.icon}`} />
      </div>
    </Link>
  );
}
