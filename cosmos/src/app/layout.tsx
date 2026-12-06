import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import LanguageProvider from "@/components/LanguageProvider";
import Navigation from "@/components/Navigation";
import { getLocalization } from "@/lib/localization";
import { getTheme, themeColors } from "@/lib/theme";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display"
});
const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body"
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono"
});

const editorial = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial"
});

export function generateMetadata(): Metadata {
  const { copy } = getLocalization();
  return {
    title: { default: copy.meta.title, template: "%s — COSMOS" },
    description: copy.meta.description,
    manifest: "/manifest.json",
    appleWebApp: {
      capable: true,
      statusBarStyle: getTheme() === "light" ? "default" : "black-translucent",
      title: "COSMOS"
    },
    icons: {
      icon: [
        { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }
      ],
      apple: "/icons/apple-touch-icon.png"
    }
  };
}

export function generateViewport(): Viewport {
  const theme = getTheme();
  return { themeColor: themeColors[theme], colorScheme: theme, width: "device-width", initialScale: 1 };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const { locale, copy } = getLocalization();
  const theme = getTheme();

  return (
    <html lang={locale} data-theme={theme} className={`${display.variable} ${body.variable} ${mono.variable} ${editorial.variable}`}>
      <body className="bg-cosmos-bg text-cosmos-ink font-body min-h-screen">
        <LanguageProvider
          locale={locale}
          copy={{
            nav: copy.nav,
            retry: copy.common.tryAgain,
            countdown: { inProgress: copy.event.inProgress, units: copy.event.units },
            newsError: { loadFailed: copy.news.loadFailed, retryHint: copy.news.retryHint, back: copy.news.back }
          }}
        >
          <a href="#main-content" className="skip-link">{copy.common.skipToContent}</a>
          <div className="md:flex">
            <Navigation />
            <main id="main-content" tabIndex={-1} className="main-content min-w-0 md:flex-1">{children}</main>
          </div>
        </LanguageProvider>
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}

function ServiceWorkerRegister() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', function () {
              navigator.serviceWorker.register('/sw.js').catch(function () {});
            });
          }
        `
      }}
    />
  );
}
