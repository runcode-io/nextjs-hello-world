import './globals.css';

export const metadata = { title: 'Hello from Next.js' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
