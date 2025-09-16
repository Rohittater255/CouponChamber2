import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './globals.css'; // Assuming this file exists for Tailwind CSS directives.

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CouponChamber - Find Your Next Great Deal',
  description: 'Search for the best referral codes and discounts from top brands.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-800`}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow container mx-auto px-4 py-8">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
