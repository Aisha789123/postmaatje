import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import { currentUser } from "@/auth";
import { requireAdmin } from "@/lib/admin-access";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { I18nProvider } from "@/components/i18n";
import { InstallPrompt } from "@/components/install-prompt";
import { LanguageOffer } from "@/components/language-offer";
import { ServiceWorker } from "@/components/service-worker";
import { providerName } from "@/lib/ai";
import { getLanguageCode, hasChosenLanguage } from "@/lib/i18n";
import { getLanguage, languages } from "@/lib/languages";
import { messages, type Messages } from "@/messages";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson",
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
  const user = await currentUser();
  const admin = await requireAdmin();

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
          <Header email={user?.email ?? null} admin={Boolean(admin)} />
          {!(await hasChosenLanguage()) && <LanguageOffer offers={languageOffers()} />}
          {providerName() === "mock" && (
            <p className="bg-attention-soft py-2 text-center text-base text-attention">
              <span className="page-width block">{t.common.example}</span>
            </p>
          )}
          <main id="content" className="page-width flex-1 py-10 sm:py-14">
            {children}
          </main>
          <Footer t={t} />
          <InstallPrompt />
        </I18nProvider>
        <ServiceWorker />
      </body>
    </html>
  );
}

function languageOffers() {
  return Object.fromEntries(
    languages.map((language) => [language.code, messages[language.code].languageOffer]),
  ) as Record<(typeof languages)[number]["code"], Messages["languageOffer"]>;
}
