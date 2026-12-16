import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '1211WRLD Business OS',
  description: 'Modular Business Operating System',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
