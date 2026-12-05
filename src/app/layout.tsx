import type { Metadata, Viewport } from "next";
import { Inter_Tight } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PageBackground } from "@/components/PageBackground";
import "./globals.css";

/** Grotesque serrée, proche de la typo « Build for what's next » (Webflow). */
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});


export const metadata: Metadata = {
  title: "WebSite Studio — Félix Machenaud",
  description: "Création de sites web sur mesure.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

/** Permet d’utiliser `env(safe-area-inset-*)` sur iPhone / encoches. */
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#7C3AED",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={interTight.variable}>
      <body className="relative flex min-h-screen min-h-[100dvh] flex-col overflow-x-clip font-body antialiased text-gray-900">
        <PageBackground />
        <Header />
        <div className="relative z-10 flex flex-1 flex-col pt-24 sm:pt-28">
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
