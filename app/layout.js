import './globals.css';
import { Lato } from 'next/font/google';
import localFont from 'next/font/local';
import { SiteShell } from '@/components/templates/SiteShell';

const lato = Lato({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '700'],
  variable: '--font-lato',
  display: 'swap',
});

const playfair = localFont({
  src: [
    { path: '../public/fonts/PlayfairDisplay-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../public/fonts/PlayfairDisplay-Italic.ttf', weight: '400', style: 'italic' },
    { path: '../public/fonts/PlayfairDisplay-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: '../public/fonts/PlayfairDisplay-Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-playfair',
  display: 'swap',
});

const lora = localFont({
  src: [
    { path: '../public/fonts/Lora-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../public/fonts/Lora-Italic.ttf', weight: '400', style: 'italic' },
    { path: '../public/fonts/Lora-SemiBold.ttf', weight: '600', style: 'normal' },
    { path: '../public/fonts/Lora-Bold.ttf', weight: '700', style: 'normal' },
  ],
  variable: '--font-lora',
  display: 'swap',
});

export const metadata = {
  title: 'Fadas do Bem',
  description: 'Blog editorial · tarot, oráculos e autoconhecimento',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${lato.variable} ${playfair.variable} ${lora.variable}`}>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
