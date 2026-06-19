import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "나의 블로그", // 기본 제목
    template: "%s | 나의 블로그", // 하위 페이지 제목 형식
  },
  description: "개발 이야기를 씁니다",
  keywords: ["Next.js", "React", "TypeScript", "블로그"],
  authors: [{ name: "홍길동", url: "https://myblog.com" }],
  creator: "홍길동",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://myblog.com",
    siteName: "나의 블로그",
    title: "나의 블로그",
    description: "개발 이야기를 씁니다",
    images: [
      {
        url: "https://myblog.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "나의 블로그",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "나의 블로그",
    description: "개발 이야기를 씁니다",
    images: ["https://myblog.com/og-image.png"],
  },
};
