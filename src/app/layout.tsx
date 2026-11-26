import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import Link from "next/link";
import { auth } from "@/auth";
import { Header } from "@/components/header";
import { I18nProvider } from "@/components/i18n";
import { InstallButton } from "@/components/install-button";
import { ServiceWorker } from "@/components/service-worker";
import { providerName } from "@/lib/ai";
import { getLanguageCode } from "@/lib/i18n";
import { getLanguage } from "@/lib/languages";
import { messages } from "@/messages";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson",
  adjustFontFallback: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const t = messages[await getLanguageCode()];
  return {
    title: { default: "PostMaatje", template: "%s | PostMaatje" },
    description: t.meta.description,
    applicationName: "PostMaatje",
  };
}

export const viewport: Viewport = {
  themeColor: "#1d5c55",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const language = await getLanguageCode();
  const t = messages[language];
  const session = await auth();

  return (
    <html lang={language} dir={getLanguage(language).dir} className={atkinson.variable}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-2 focus:rounded-lg focus:bg-white focus:p-3"
        >
          {t.common.skip}
        </a>
        <I18nProvider language={language} t={t}>
          <Header email={session?.user?.email ?? null} />
          <p className="border-b border-line bg-primary-soft px-4 py-2 text-center text-base font-bold">
            {t.common.disclaimer}
          </p>
          {providerName() === "mock" && (
            <p className="bg-attention-soft px-4 py-2 text-center text-base text-attention">
              {t.common.example}
            </p>
          )}
          <main id="content" className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
            {children}
          </main>
          <footer className="border-t border-line bg-white">
            <ul className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-6">
              <li>
                <Link href="/privacy" className="link">
                  {t.nav.privacy}
                </Link>
              </li>
              <li>
                <Link href="/about" className="link">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <InstallButton />
              </li>
            </ul>
          </footer>
        </I18nProvider>
        <ServiceWorker />
      </body>
    </html>
  );
}
