import './globals.css';
import { Inter, Cormorant_Garamond } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-cormorant' });

export const metadata = {
  title: 'FAITHGUARD — Faith Gathering Safety',
  description: 'Specialized protection for churches, mosques, temples, and pilgrimage sites. Crowd safety, child safeguarding, and discreet security for all faith traditions.',
  icons: { icon: '/logo.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="bg-faith-deep text-white antialiased">{children}</body>
    </html>
  );
}
