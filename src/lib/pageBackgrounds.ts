import type { CSSProperties } from "react";

/**
 * Fond de page partagé (tarifs).
 */

/** Même base que le layout tarifs — termine en #f8f6fc (zone footer homogène). */
export const pricingLayoutBackgroundStyle: CSSProperties = {
  backgroundColor: "#f8f6fc",
  backgroundImage: `
    radial-gradient(ellipse 110% 75% at 50% -8%, rgba(124,58,237,0.30) 0%, rgba(124,58,237,0.10) 42%, rgba(124,58,237,0.03) 58%, transparent 72%),
    linear-gradient(180deg, #ebe4f7 0%, #f3effb 28%, #f5f2fb 55%, #f8f6fc 78%, #f8f6fc 100%)
  `,
  backgroundRepeat: "no-repeat",
  backgroundSize: "100% 100%",
};
