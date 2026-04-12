import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

// The Serif font for the main vocabulary words
const playfair = Playfair_Display({ 
  subsets: ['latin'], 
  variable: '--font-playfair' 
});

// The clean Sans-Serif for the definitions
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter'
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-zinc-950 text-zinc-100 font-sans min-h-screen">
        {children}
      </body>
    </html>
  );
}