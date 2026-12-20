"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// 에러 상황을 바로 확인하는 바로가기
const shortcuts = [
  { href: "/title/999", label: "없는 작품" },
  { href: "/watch/999", label: "없는 작품 재생" },
  { href: "/asdf", label: "없는 주소" },
  { href: "/demo/layout-error", label: "레이아웃 데모" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <>
      <header className="header">
        <Link href="/" className="logo">
          NEXFLIX
        </Link>
        <nav className="nav">
          <Link href="/" className={pathname === "/" ? "active" : ""}>
            홈
          </Link>
        </nav>
      </header>
      <div className="shortcut-bar">
        <span className="shortcut-title">🧪 에러 확인</span>
        {shortcuts.map((s) => (
          <Link key={s.href} href={s.href} className={pathname === s.href ? "shortcut active" : "shortcut"}>
            {s.label}
            <code>{s.href}</code>
          </Link>
        ))}
      </div>
    </>
  );
}
