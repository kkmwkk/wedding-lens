import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Layout({ children, compareList = [], onClearCompare }) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--color-bg-primary)" }}>
      {/* Header */}
      <header className="glass sticky top-0 z-50" style={{
        borderBottom: "1px solid var(--color-border-light)",
      }}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 no-underline group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white text-lg"
                style={{
                  background: "linear-gradient(135deg, var(--color-gold-400), var(--color-gold-600))",
                  boxShadow: "var(--shadow-glow)",
                }}>
                💍
              </div>
              <div>
                <span className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>
                  Wedding
                </span>
                <span className="text-xl font-bold" style={{ color: "var(--color-gold-500)" }}>
                  Lens
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <NavLink href="/" active={router.pathname === "/"}>
                🗺️ 지도 탐색
              </NavLink>
              <NavLink href="/compare" active={router.pathname === "/compare"}>
                📊 비교하기
                {compareList.length > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.5 text-xs font-bold rounded-full text-white"
                    style={{ background: "var(--color-rose-400)" }}>
                    {compareList.length}
                  </span>
                )}
              </NavLink>
            </nav>

            {/* Compare Floating Button (Mobile) */}
            {compareList.length > 0 && (
              <Link href="/compare"
                className="md:hidden flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold text-white no-underline"
                style={{
                  background: "linear-gradient(135deg, var(--color-gold-400), var(--color-gold-600))",
                }}>
                비교 <span className="px-1.5 py-0.5 rounded-full text-xs"
                  style={{ background: "rgba(255,255,255,0.3)" }}>
                  {compareList.length}
                </span>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 rounded-lg"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ color: "var(--color-text-secondary)" }}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                {mobileMenuOpen
                  ? <path d="M6 6l12 12M6 18L18 6" />
                  : <path d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden animate-fadeIn border-t"
            style={{ borderColor: "var(--color-border-light)" }}>
            <div className="px-4 py-3 flex flex-col gap-1">
              <MobileNavLink href="/" active={router.pathname === "/"} onClick={() => setMobileMenuOpen(false)}>
                🗺️ 지도 탐색
              </MobileNavLink>
              <MobileNavLink href="/compare" active={router.pathname === "/compare"} onClick={() => setMobileMenuOpen(false)}>
                📊 비교하기 {compareList.length > 0 && `(${compareList.length})`}
              </MobileNavLink>
            </div>
          </div>
        )}
      </header>

      {/* Main */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t py-6 px-4 text-center"
        style={{
          borderColor: "var(--color-border-light)",
          background: "var(--color-bg-secondary)",
        }}>
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          © 2025 WeddingLens — AI 기반 웨딩홀 분석 플랫폼 | 블로그 후기 데이터 기반 분석 결과입니다
        </p>
      </footer>
    </div>
  );
}

function NavLink({ href, active, children }) {
  return (
    <Link href={href}
      className="px-4 py-2 rounded-lg text-sm font-medium no-underline transition-all duration-200 flex items-center"
      style={{
        background: active ? "var(--color-cream-200)" : "transparent",
        color: active ? "var(--color-gold-600)" : "var(--color-text-secondary)",
      }}>
      {children}
    </Link>
  );
}

function MobileNavLink({ href, active, onClick, children }) {
  return (
    <Link href={href} onClick={onClick}
      className="px-4 py-3 rounded-lg text-sm font-medium no-underline transition-all duration-200"
      style={{
        background: active ? "var(--color-cream-200)" : "transparent",
        color: active ? "var(--color-gold-600)" : "var(--color-text-secondary)",
      }}>
      {children}
    </Link>
  );
}
