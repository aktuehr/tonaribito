"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { ActionLink } from "@/components/ui/ActionLink";
import { container } from "@/components/ui/Section";
import { acceptingInquiries, inquiryNotice, nav } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/80 backdrop-blur-xl transition-shadow duration-500 ${
        scrolled ? "border-b border-line/70 shadow-[0_10px_30px_-24px_rgba(22,48,61,0.35)]" : ""
      }`}
    >
      <div className={`${container} flex h-16 items-center justify-between gap-6 sm:h-18`}>
        <Link
          href="/"
          aria-label="tonaribito ホーム"
          className="-mx-2 flex shrink-0 items-center rounded-full px-2 py-2"
        >
          <Logo priority className="h-6 w-auto sm:h-7" sizes="180px" />
        </Link>

        <nav aria-label="サイト内" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[0.9rem] text-ink-soft transition-colors duration-300 hover:bg-brand-50 hover:text-brand-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* ActionLink 自身が inline-flex を持つため、表示切り替えは外側で行う */}
          {acceptingInquiries ? (
            <div className="hidden sm:block">
              <ActionLink href="#contact">相談してみる</ActionLink>
            </div>
          ) : null}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            className="glass-quiet inline-flex size-11 items-center justify-center rounded-full text-ink lg:hidden"
          >
            <span className="sr-only">{menuOpen ? "メニューを閉じる" : "メニューを開く"}</span>
            {menuOpen ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!menuOpen}
        className="border-t border-line/70 bg-white/95 backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="サイト内（モバイル）" className={`${container} py-6`}>
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-300 hover:bg-brand-50"
                >
                  <span className="text-ink">{item.label}</span>
                  <span className="font-en text-[0.68rem] tracking-[0.16em] text-ink-muted/80 uppercase">
                    {item.en}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {acceptingInquiries ? (
            <ActionLink
              href="#contact"
              size="lg"
              className="mt-5 w-full"
              onClick={() => setMenuOpen(false)}
            >
              相談してみる
            </ActionLink>
          ) : (
            <p className="mt-6 rounded-2xl border border-line/80 bg-mist px-4 py-4 text-[0.9rem] leading-[1.85] text-ink-muted">
              {inquiryNotice.headline}
            </p>
          )}
        </nav>
      </div>
    </header>
  );
}
