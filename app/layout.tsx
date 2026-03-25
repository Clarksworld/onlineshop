import type { Metadata } from 'next';
import { Inter, Noto_Serif } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const notoSerif = Noto_Serif({ subsets: ['latin'], variable: '--font-noto-serif', weight: ['400', '700'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  title: 'Velvet Botanical | The Tactile Curator',
  description: 'An editorial collection of rare botanicals and curated vessels designed to transform your living space into a sanctuary.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSerif.variable} scroll-smooth`}>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-surface font-body selection:bg-secondary-container selection:text-on-secondary-container">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
