import {
  Space_Grotesk,
  Inter,
  Instrument_Serif,
  IBM_Plex_Mono,
} from 'next/font/google';
import '../styles/index.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata = {
  title: 'FORME Athletic Club | Performance Is a Form of Art',
  description:
    'Discover FORME Athletic Club. Explore strength training, conditioning, mobility and personalized coaching in a premium fitness environment.',
  openGraph: {
    type: 'website',
    title: 'FORME Athletic Club | Performance Is a Form of Art',
    description:
      'Discover FORME Athletic Club. Explore strength training, conditioning, mobility and personalized coaching in a premium fitness environment.',
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport = {
  themeColor: '#171916',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${spaceGrotesk.variable} ${inter.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[#F4F3EE] text-[#171916] antialiased selection:bg-[#C5F467] selection:text-[#171916]">
        {children}
      </body>
    </html>
  );
}
