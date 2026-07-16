// src/app/layout.tsx

import Script from "next/script";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://camorix.com"),
  title: {
    template: "%s | CAMORIX",
    default: "CAMORIX | 인공지능 솔루션 전문기업",
  },
  description:
    "CAMORIX(캐모릭스)는 오프라인 현장의 다양한 데이터를 실시간으로 분석하고 디지털화하며, 이를 통해 운영 효율을 극대화하는 인공지능 솔루션을 제공합니다.",
  keywords:
    "CAMORIX, 캐모릭스, 온디바이스 AI, 엣지 AI, 오프라인 현장 운영 효율, 디지털 전환, 데이터 분석, 실시간 모니터링, 스마트 운영, AI 영상 분석, On-device AI, Edge AI",
  authors: [{ name: "CAMORIX" }],
  creator: "CAMORIX",
  publisher: "CAMORIX",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "naver-site-verification": "aa1fc6ac3c034c19348499b59e7cd037258f660d",
  },
  openGraph: {
    title: "CAMORIX | 인공지능 솔루션 전문기업",
    description:
      "오프라인 현장의 데이터를 가시화하고, 현장 지능화와 운영 효율을 위한 인공지능 솔루션을 제공합니다.",
    type: "website",
    url: "https://camorix.com",
    siteName: "CAMORIX (캐모릭스)",
    locale: "ko_KR",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "CAMORIX 엣지 AI 솔루션",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CAMORIX | 인공지능 솔루션 전문기업",
    description:
      "CAMORIX는 AI 모델을 현장 기기에 최적화해 데이터 기반의 스마트 운영 솔루션을 제공합니다.",
    images: ["/og.png"],
    creator: "@camorix",
  },
  icons: {
    icon: "/favicon/favicon.ico",
    shortcut: "/favicon/favicon-16x16.png",
    apple: "/favicon/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Pretendard Web Font */}
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-EVS7Q9EH47"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EVS7Q9EH47');
          `}
        </Script>
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
