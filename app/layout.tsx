import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Goodness Ehimen — Systems with a human edge',
  description: 'A multidisciplinary portfolio across software, infrastructure, design, and support.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
