"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useState } from "react";
import { BRAND_VIOLET } from "@/lib/site";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMessage(null);
    setStatus("loading");

    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();
    const privacyAccepted = fd.get("privacy") === "on";
    const website = String(fd.get("website") ?? "");

    if (!privacyAccepted) {
      setStatus("idle");
      setErrorMessage(
        "Veuillez accepter la politique de confidentialité pour envoyer votre message."
      );
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          privacyAccepted: true,
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data.error ??
            "L’envoi a échoué. Vérifiez votre connexion ou réessayez plus tard."
        );
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Impossible d’envoyer le message. Réessayez dans un instant."
      );
    }
  }

  return (
    <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm sm:p-10">
      <h2 className="text-lg font-semibold tracking-tight text-gray-900">
        Envoyez-nous un message
      </h2>

      {status === "success" ? (
        <div className="mt-8 space-y-4">
          <p
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-[15px] text-emerald-900"
            role="status"
          >
            Message envoyé. Nous vous répondrons dès que possible.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-sm font-semibold text-gray-700 underline-offset-2 hover:underline"
          >
            Envoyer un autre message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          {/* Piège à robots : invisible pour les humains, rempli par les robots de spam */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="contact-website">Site web</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Nom
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              disabled={status === "loading"}
              placeholder="Votre nom"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-3 text-[15px] text-gray-900 placeholder:text-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/25 focus:ring-offset-0 disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              disabled={status === "loading"}
              placeholder="vous@exemple.com"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-3 text-[15px] text-gray-900 placeholder:text-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/25 focus:ring-offset-0 disabled:opacity-60"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="sr-only">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              disabled={status === "loading"}
              placeholder="Votre message…"
              className="min-h-[140px] w-full resize-y rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-3 text-[15px] text-gray-900 placeholder:text-gray-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/25 focus:ring-offset-0 disabled:opacity-60"
            />
          </div>

          {status === "error" && errorMessage ? (
            <p
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-[15px] text-red-900"
              role="alert"
            >
              {errorMessage}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-gray-100 pt-2">
            <label className="flex cursor-pointer items-start gap-3 text-[14px] leading-snug text-gray-700 sm:text-[15px]">
              <input
                type="checkbox"
                name="privacy"
                required
                disabled={status === "loading"}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-[#7C3AED] focus:ring-[#7C3AED]/30"
              />
              <span>
                J&apos;ai lu et j&apos;accepte la{" "}
                <Link
                  href="/confidentialite"
                  className="font-semibold text-gray-900 underline underline-offset-2 hover:text-gray-700"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  politique de confidentialité
                </Link>{" "}
                de ce site.
              </span>
            </label>
            <p className="text-[13px] leading-relaxed text-gray-500 sm:text-sm">
              Vos données sont transmises à notre prestataire Resend pour
              l&apos;acheminement de l&apos;e-mail et ne seront pas revendues.
            </p>
          </div>

          <div className="pt-1">
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex rounded-lg px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60"
              style={{ backgroundColor: BRAND_VIOLET }}
            >
              {status === "loading" ? "Envoi…" : "Envoyer"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
