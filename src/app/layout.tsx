import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hello World App',
  description: 'A simple hello world application',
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