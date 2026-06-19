import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Blog',
  description: '소설처럼 읽는 Next.js 블로그',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <header>
          <nav>
            <a href="/">홈</a>
            <a href="/about">소개</a>
            <a href="/posts">블로그</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>© 2025 My Blog. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
