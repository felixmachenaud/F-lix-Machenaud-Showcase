"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** « WS. » reste en place, seul le métier bascule, chacun avec sa couleur. */
export function RotatingTrade({ trades }: { trades: { trade: string; color: string }[] }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % trades.length), 2500);
    return () => clearInterval(id);
  }, [reduce, trades.length]);

  const { trade, color } = trades[index];
  return (
    <p className="font-bold tracking-[-0.045em]">
      <span className="sr-only">{trades.map((t) => `WS.${t.trade}`).join(", ")}</span>
      <span aria-hidden className="flex justify-center [perspective:800px]">
        <motion.span layout={!reduce} className="text-gray-900">
          WS.
        </motion.span>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={trade}
            className="block"
            style={{ color }}
            initial={{ rotateX: -90, y: "60%", opacity: 0 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            exit={{ rotateX: 90, y: "-60%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 90, damping: 16 }}
          >
            {trade}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}
