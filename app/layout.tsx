import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Automation Test Portal',
  description: 'External portal for automation testing',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div style={{ padding: '20px' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
