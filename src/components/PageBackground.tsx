"use client";

import { usePathname } from "next/navigation";
import { pricingLayoutBackgroundStyle } from "@/lib/pageBackgrounds";
import { TopoGridBackground } from "@/components/TopoGridBackground";

/**
 * Fond plein viewport, derrière tout le contenu : dégradé sur /pricing, quadrillage violet animé sur /produits, blanc ailleurs.
 * Le header fixe est transparent au-dessus — pas de « bande » propre au header.
 */
export function PageBackground() {
  const pathname = usePathname();

  const style =
    pathname === "/pricing"
      ? pricingLayoutBackgroundStyle
      : { backgroundColor: "#ffffff" };

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 min-h-[100dvh]"
      style={style}
    >
      {pathname.startsWith("/produits") && <TopoGridBackground />}
    </div>
  );
}
