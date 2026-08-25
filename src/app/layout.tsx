import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PF Saathi',
  description: 'A plain-language PF claim companion for Indian workers',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
