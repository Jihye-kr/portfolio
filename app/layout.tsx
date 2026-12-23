import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { site } from "@/content/site";

const title = `${site.name} · ${site.role}`;

export const metadata: Metadata = {
  title: { default: title, template: `%s · ${site.name}` },
  description: site.intro,
  openGraph: { title, description: site.intro, locale: "ko_KR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#1F45D1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <a className="skip" href="#main">
          본문으로 건너뛰기
        </a>
        <header className="top">
          <Link href="/" className="top-name">
            {site.name}
          </Link>
          <nav aria-label="주요 메뉴">
            <Link href="/#work">사이트</Link>
            <Link href="/#about">소개</Link>
            <Link href="/#contact">연락</Link>
          </nav>
        </header>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
