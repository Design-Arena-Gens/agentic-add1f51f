import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'The Living Archive - Decentralized Creative Consciousness',
  description: 'A self-organizing ecosystem for creative knowledge',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
