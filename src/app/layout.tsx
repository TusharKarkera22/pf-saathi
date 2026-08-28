import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from './_components/language-context';

export const metadata: Metadata = {
  title: 'PF Saathi | EPFO Citizen Companion & Fast-Lane Claim Portal',
  description:
    'A modern, plain-language EPFO claim and status companion for Indian workers. Check available money, resolve blockers before submitting, and track claims with zero jargon.',
  keywords: [
    'EPFO',
    'PF Saathi',
    'Provident Fund',
    'UAN',
    'Passbook',
    'Claim Status',
    'Form 31',
    'Form 19',
    'Auto Settlement',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
