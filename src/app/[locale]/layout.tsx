import type { Metadata } from "next";
import Script from "next/script";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing, localeMeta, locales, type Locale } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GtmLoader } from "@/components/GtmLoader";
import { IpLanguageBanner } from "@/components/IpLanguageBanner";
import { SITE } from "@/config/site";
import { alternatesFor, CONTENT_LOCALES, isContentLocale, robotsFor, socialImages } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE.url),
    title: {
      default: t("defaultTitle"),
      template: `%s | ${SITE.name}`,
    },
    description: t("defaultDescription"),
    applicationName: SITE.name,
    authors: [{ name: SITE.name, url: SITE.url }],
    creator: SITE.name,
    publisher: SITE.name,
    formatDetection: { telephone: false, address: false, email: false },
    icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
    other: {
      "google-adsense-account": SITE.adsensePublisherId,
    },
    alternates: alternatesFor(locale, "", {
      allowedLocales: CONTENT_LOCALES,
      canonicalLocale: isContentLocale(locale) ? locale : "en",
    }),
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title: t("defaultTitle"),
      description: t("defaultDescription"),
      url: `${SITE.url}/${isContentLocale(locale) ? locale : "en"}`,
      locale,
      images: socialImages.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: t("defaultTitle"),
      description: t("defaultDescription"),
      images: socialImages.twitter,
    },
    robots: robotsFor(isContentLocale(locale)),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  const meta = localeMeta[locale as Locale];

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      url: `${SITE.url}/logo.png`,
      width: 512,
      height: 512,
    },
    email: SITE.email,
    telephone: SITE.phone,
    sameAs: [SITE.telegram],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressRegion: SITE.address.region,
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SITE.email,
      telephone: SITE.phone,
      availableLanguage: locales,
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    inLanguage: locales,
  };

  return (
    <html lang={locale} dir={meta.dir} className="h-full">
      <head>
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE.adsensePublisherId}`}
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-full flex-col">
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <GtmLoader />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WWTH7SDZ"
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <NextIntlClientProvider messages={messages} locale={locale} timeZone="UTC">
          <Header />
          {/* Server-rendered inside Suspense so cookie access does not block
              static prerendering. The markup streams in the initial response;
              it is not injected by a client effect. */}
          <Suspense fallback={null}>
            <IpLanguageBanner locale={locale as Locale} />
          </Suspense>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
        <JsonLd data={[organization, website]} />
      </body>
    </html>
  );
}
