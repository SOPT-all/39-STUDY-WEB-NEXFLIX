import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './style.css';

export const metadata: Metadata = {
  title: 'Next.js 캐시 실습',
  description: 'Next.js 16 Cache Components 실습',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="header">
          <Link className="logo" href="/">Next.js 캐시 실습</Link>
          <span>Week 5</span>
        </header>
        {children}
      </body>
    </html>
  );
}
