import { Cormorant_Garamond, Inter } from 'next/font/google';
import { AppProvider } from '../components/AppProvider.js';
import TabBar from '../components/TabBar.js';
import ArrivalCard from '../components/ArrivalCard.js';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});
const sans = Inter({ subsets: ['latin', 'cyrillic'], variable: '--font-sans' });

export const metadata = {
  title: 'Road to Mordor',
  description: 'Walk from the Shire to Mount Doom with your real steps.',
  appleWebApp: { title: 'Mordor', statusBarStyle: 'black-translucent' },
  icons: { icon: '/icons/icon-192.png', apple: '/icons/apple-touch-icon.png' },
};

export const viewport = {
  themeColor: '#15120e',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <AppProvider>
          <main className="screen">{children}</main>
          <ArrivalCard />
          <TabBar />
        </AppProvider>
      </body>
    </html>
  );
}
