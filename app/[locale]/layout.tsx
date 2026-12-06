import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import { hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/src/i18n/routing";
import { Navigation } from "@/components/layout/navigation";
import { StatusBar } from "@/components/layout/status-bar";
import { ThemeBootstrap } from "@/components/ui/theme-bootstrap";
import "../globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--cairo-font",
  display: "swap",
});

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;

  return {
    title:
      locale === "ar"
        ? "أحمد أسعد | مطور ويب "
        : "Ahmed Asaad | Full-Stack Web Developer",
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-theme="dark"
      suppressHydrationWarning
      className={`${cairo.variable} scroll-smooth scroll-pt-18 bg-bg`}
    >
      <body
        className={`m-0 bg-bg ${locale === "ar" ? "font-arabic" : "font-mono"} text-[13px] leading-[1.55] text-fg [&_*:focus-visible]:outline-2 [&_*:focus-visible]:outline-offset-2 [&_*:focus-visible]:outline-cyan`}
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeBootstrap />
          <Navigation />
          <main>{children}</main>
          <StatusBar locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
