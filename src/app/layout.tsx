import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import RevealObserver from "@/components/RevealObserver";
import { SITE_URL } from "@/content/site";
import { hero } from "@/content/profile";
import "./globals.css";

const title = "Rishabh Kumar, backend engineer";
const description = `Rishabh Kumar, backend engineer with 3+ years of experience. ${hero.intro}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Rishabh Kumar", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0b0d1a" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0d1a" },
  ],
};

// Runs before first paint: marks JS as available (enables scroll animations) and applies the
// saved theme, or the visitor's system preference, so there is no light/dark flash.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
