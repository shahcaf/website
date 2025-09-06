import './globals.css';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({ subsets: ['latin'] });

export const metadata = {
  title: 'California Police Department | Roblox',
  description: 'Official website of the California Police Department - Roblox Tower Defense Pr0s',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} bg-primary-dark text-slate-300`}>
        {children}
      </body>
    </html>
  );
}
