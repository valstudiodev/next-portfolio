import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages } from 'next-intl/server';

import { StoreProvider } from '@/app/providers/StoreProvider';
import { routing } from '@/i18n/routing';
import { Header } from '@/widgets/Header';
import { InputModeProvider } from '../providers/InputModeProvider';
import { Footer } from '@/widgets/Footer';
import Wrapper from '@/shared/ui/Wrapper/Wrapper';
import Page from '@/shared/ui/Page/Page';
import { ScrollToTop } from '../providers/ScrollToTop';
import './globals.css';
import '@/app/styles/globals.scss';
import { ThemeProvider } from '@/features/theme-toggle/model/theme-context';
import BootstrapProvider from '../providers/bootstrap-provider/ui/BootstrapProvider';
import useBootstrap from '../providers/bootstrap-provider/lib/useBootstrap';
import GlobalLoader from '@/shared/ui/GlobalLoader/ui/GlobalLoader';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'Portfolio',
    template: '%s | Portfolio',
  },
  description: 'Web developer portfolio',
};


type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
      data-app-state="loading"
      data-mobile-menu="closed"
    >
      <body>
        <BootstrapProvider>
          <GlobalLoader />
          <ThemeProvider>
            <Wrapper>
              <InputModeProvider>
                <StoreProvider>
                  <NextIntlClientProvider messages={messages}>
                    <Header />
                    <Page>
                      <ScrollToTop />
                      {children}
                    </Page>
                    <Footer />
                  </NextIntlClientProvider>
                </StoreProvider>
              </InputModeProvider>
            </Wrapper>
          </ThemeProvider>
        </BootstrapProvider>
      </body>
    </html>
  );
}
