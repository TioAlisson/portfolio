import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';

import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from './hooks/useTheme';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import { Toaster } from 'react-hot-toast';

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alisson Assis | Web Developer",
  description: "Portfólio de Alisson — Desenvolvedor Web",
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${openSans.variable} antialiased flex flex-col min-h-screen !relative`} suppressHydrationWarning={true}>
        <NextIntlClientProvider locale={locale}>
          <ThemeProvider>
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <Toaster position="top-left" />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
