import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";
import LaunchButton from "@/components/ui/launch-button";
import {
  CALENDLY_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  GITHUB_URL,
  LINKEDIN_URL,
} from "@/lib/site";

type FooterLink = { href: string; label: string; external?: boolean };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Pages",
    links: [
      { href: "/", label: "Accueil" },
      { href: "/produits", label: "Sites vitrines" },
      { href: "/applications-sur-mesure", label: "Applications sur mesure" },
      { href: "/services", label: "Services" },
      { href: "/pricing", label: "Tarifs" },
      { href: "/a-propos", label: "À propos" },
      { href: "/pourquoi-refaire-site-web", label: "Pourquoi (re)faire son site" },
    ],
  },
  {
    title: "Produits",
    links: [
      { href: "/produits#sites", label: "Sites vitrines" },
      { href: "/produits#t3-bastide-st-louis", label: "Conciergeries & L.C.D" },
      { href: "/applications-sur-mesure#ws-archi", label: "WS.Archi" },
      { href: "/applications-sur-mesure#ws-transport", label: "WS.Transport" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "/contact", label: "Formulaire de contact" },
      { href: "/rendez-vous", label: "Prendre rendez-vous" },
      { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL, external: true },
      { href: `tel:${CONTACT_PHONE_TEL}`, label: CONTACT_PHONE_DISPLAY, external: true },
      { href: CALENDLY_URL, label: "Calendly", external: true },
    ],
  },
  {
    title: "Informations légales",
    links: [
      { href: "/confidentialite", label: "Confidentialité" },
      { href: "/politique-cookies", label: "Cookies" },
      { href: "/conditions-generales-vente", label: "CGV" },
    ],
  },
];

const linkClass = "inline-block py-1.5 text-[15px] text-gray-600 transition-colors hover:text-gray-900";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.03 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const socials = [
  { href: LINKEDIN_URL, label: "LinkedIn", icon: <LinkedInIcon /> },
  { href: GITHUB_URL, label: "GitHub", icon: <GitHubIcon /> },
  { href: `mailto:${CONTACT_EMAIL}`, label: "E-mail", icon: <Mail aria-hidden className="h-5 w-5" /> },
];

/** Pied de page commun (mise en page façon Webflow) : colonnes de liens, logo en bas à droite, barre basse. */
export function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* CTA principal, présent sur toutes les pages */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-gray-200 py-12 sm:flex-row sm:items-center">
          <p className="text-balance text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
            Un projet en tête ? Parlons-en 30 minutes.
          </p>
          <LaunchButton />
        </div>

        <div className="relative grid grid-cols-2 gap-x-8 gap-y-10 pb-48 pt-14 sm:pb-64 lg:grid-cols-4 lg:pb-72">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className={col.title === "Contact" ? "col-span-2 lg:col-span-1" : undefined}>
              <p className="text-[15px] font-semibold text-gray-900">{col.title}</p>
              <ul className="mt-4 space-y-1">
                {col.links.map((link) => (
                  <li key={link.href} className="break-words">
                    {link.external ? (
                      <a href={link.href} className={linkClass} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* Logo au-dessus du filet du bas, légèrement décalé à droite */}
          <Image
            src="/images/logo-w.png"
            alt="WebSite Studio"
            width={442}
            height={306}
            className="pointer-events-none absolute bottom-4 -right-2 h-auto w-[13.2rem] select-none sm:bottom-6 sm:-right-5 sm:w-[19.2rem] lg:w-96"
          />
        </div>
      </div>

      <div className="border-t border-gray-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-6 sm:flex-row sm:px-8">
          <p className="text-[15px] font-semibold text-gray-900">WebSite Studio</p>
          <ul className="flex items-center gap-2">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} WebSite Studio. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
