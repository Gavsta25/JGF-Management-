
import './globals.css';

export const metadata = {
  title: 'JGF Management',
  description: 'Business Management, Coaching & Training'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-lightbg text-navy">{children}</body>
    </html>
  );
}
