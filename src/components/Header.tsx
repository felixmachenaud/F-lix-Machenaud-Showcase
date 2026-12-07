"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { LogIn } from "lucide-react";
import LaunchButton from "@/components/ui/launch-button";
import { CLIENT_SPACE_URL } from "@/lib/site";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits Web" },
  { href: "/pricing", label: "Tarifs" },
  { href: "/a-propos", label: "À propos" },
] as const;

/** Lien sobre : au survol le texte fonce et un trait se dessine de gauche à droite dessous. */
const navLink =
  "relative py-1 text-base font-medium text-gray-700 transition-colors duration-300 hover:text-black after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-black after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 motion-reduce:after:transition-none";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-5" aria-hidden>
      <span className={`absolute left-0 top-0 block h-0.5 w-full rounded-full bg-gray-900 transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
      <span className={`absolute left-0 top-1.5 block h-0.5 w-full rounded-full bg-gray-900 transition-opacity ${open ? "opacity-0" : "opacity-100"}`} />
      <span className={`absolute left-0 top-3 block h-0.5 w-full rounded-full bg-gray-900 transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
    </span>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-16 w-full items-center gap-8 px-4 sm:px-8 lg:px-12">
          <Link href="/" className="shrink-0 py-2.5 text-[17px] font-semibold tracking-tight text-gray-900" onClick={close}>
            WebSite Studio
          </Link>

          <nav className="hidden flex-1 items-center gap-9 md:flex" aria-label="Navigation principale">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`${navLink} aria-[current=page]:text-black aria-[current=page]:after:scale-x-100`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-6 md:flex">
            <Link href="/contact" className={`${navLink} font-medium !text-gray-900`}>
              Contact
            </Link>
            <LaunchButton size="sm" tone="yellow" />
            <LaunchButton size="sm" href={CLIENT_SPACE_URL} label="Log in" icon={LogIn} />
          </div>

          <button
            type="button"
            className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 md:hidden"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls={panelId}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </header>

      <div
        id={panelId}
        className={`fixed inset-0 z-40 md:hidden ${menuOpen ? "visible" : "pointer-events-none invisible"}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-black/25 transition-opacity ${menuOpen ? "opacity-100" : "opacity-0"}`}
          tabIndex={menuOpen ? 0 : -1}
          aria-label="Fermer le menu"
          onClick={close}
        />
        <nav
          className={`absolute inset-x-0 top-0 bg-white px-6 pb-8 pt-24 shadow-lg transition-transform duration-200 ${menuOpen ? "translate-y-0" : "-translate-y-full"}`}
          aria-label="Navigation principale (mobile)"
        >
          <div className="mx-auto flex max-w-md flex-col gap-1">
            {[...navItems, { href: "/contact", label: "Contact" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="rounded-lg aria-[current=page]:bg-gray-100 px-4 py-3.5 text-base font-medium text-gray-900 hover:bg-gray-100">
                {item.label}
              </Link>
            ))}
            <Link href="/rendez-vous" onClick={close} className="mt-4 rounded-lg bg-yellow-300 px-6 py-3.5 text-center font-semibold text-violet-700">
              Lancer mon projet
            </Link>
            <a href={CLIENT_SPACE_URL} onClick={close} className="mt-2 rounded-lg bg-violet-600 px-6 py-3.5 text-center font-semibold text-yellow-300">
              Log in
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
