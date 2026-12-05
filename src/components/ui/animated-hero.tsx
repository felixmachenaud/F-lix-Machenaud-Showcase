"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Mot qui tourne sous le titre (d'après le composant 21st « animated-hero »),
 * sans dépendance shadcn : chaque mot arrive par un ressort, avec sa propre couleur vive.
 */
const WORDS = [
  { text: "clients", color: "#7C3AED" },
  { text: "clics", color: "#2563EB" },
  { text: "vues", color: "#DB2777" },
  { text: "achats", color: "#16A34A" },
  { text: "réservations", color: "#EA580C" },
  { text: "demandes", color: "#0891B2" },
];

export function RotatingWord() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % WORDS.length), 2000);
    return () => clearTimeout(id);
  }, [index, reduce]);

  return (
    <span className="relative flex w-full justify-center overflow-hidden pb-2 md:pb-4 md:pt-1">
      {/* Le mot courant pour les lecteurs d'écran, sans annoncer chaque rotation */}
      <span className="sr-only">{" des clients"}</span>
      <span aria-hidden>&nbsp;</span>
      {WORDS.map((word, i) => (
        <motion.span
          key={word.text}
          aria-hidden
          className="absolute whitespace-nowrap"
          initial={{ opacity: 0, y: -100 }}
          transition={{ type: "spring", stiffness: 50 }}
          animate={index === i ? { y: 0, opacity: 1 } : { y: index > i ? -150 : 150, opacity: 0 }}
        >
          <span className="font-normal text-gray-400">des </span>
          <span className="font-bold" style={{ color: word.color }}>
            {word.text}
          </span>
        </motion.span>
      ))}
    </span>
  );
}
