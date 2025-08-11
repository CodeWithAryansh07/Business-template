import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://artisan-furniture.com'),
  title: 'Artisan - Premium Handcrafted Furniture',
  description: 'Discover heirloom-quality furniture through traditional craftsmanship and sustainable practices. Three generations of woodworking excellence.',
  keywords: 'handcrafted furniture, custom furniture, artisan, premium furniture, sustainable furniture',
  authors: [{ name: 'Artisan Furniture' }],
  openGraph: {
    title: 'Artisan - Premium Handcrafted Furniture',
    description: 'Discover heirloom-quality furniture through traditional craftsmanship and sustainable practices.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased scroll-smooth`}>
        {children}
      </body>
    </html>
  );
}