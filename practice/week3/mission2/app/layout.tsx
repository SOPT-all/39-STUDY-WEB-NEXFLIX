import type { Metadata } from 'next';
<<<<<<< HEAD
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = { title: '넥플릭스 | Server & Client Components' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <nav>
          <Link href="/">미션 1~3</Link>
          <Link href="/static">미션 4 · /static</Link>
          <Link href="/dynamic">미션 4 · /dynamic</Link>
        </nav>
        {children}
      </body>
    </html>
  );
=======
import type { ReactNode } from 'react';
import './style.css';

export const metadata: Metadata = { title: '넥플릭스 | Rendering Lab' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ko"><body>{children}</body></html>;
>>>>>>> 5b4d0fa646a033191ea6eeb23a495ae5fc3c83ff
}
