import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import { currentUser } from "@/auth";
import { requireAdmin } from "@/lib/admin-access";
import { ExampleBanner } from "@/components/example-banner";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { I18nProvider } from "@/components/i18n";
import { InstallPrompt } from "@/components/install-prompt";
import { LanguageOffer } from "@/components/language-offer";
import { MobileNav } from "@/components/mobile-nav";
import { SessionTimer } from "@/components/session-timer";
import { ServiceWorker } from "@/components/service-worker";
import { providerName } from "@/lib/ai";
import { getLanguageCode, hasChosenLanguage } from "@/lib/i18n";
import { getLanguage, languages } from "@/lib/languages";
import { idleMinutes, warningMinutes } from "@/lib/sessions";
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
      <body className="flex min-h-dvh flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] font-sans md:pb-0">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:m-2 focus:rounded-lg focus:bg-white focus:p-3"
        >
          {t.common.skip}
        </a>
        <I18nProvider language={language} t={t}>
          <Header email={user?.email ?? null} admin={Boolean(admin)} />
          {!(await hasChosenLanguage()) && <LanguageOffer offers={languageOffers()} />}
          {providerName() === "mock" && <ExampleBanner />}
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer t={t} />
          <InstallPrompt />
          <MobileNav loggedIn={Boolean(user)} admin={Boolean(admin)} />
          {user && !user.remember && (
            <SessionTimer idleMinutes={idleMinutes} warningMinutes={warningMinutes} />
          )}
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
