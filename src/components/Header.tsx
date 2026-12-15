"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  const isEnglish =
    pathname === "/en" || pathname.startsWith("/en/");

  const japanesePath = isEnglish
    ? pathname.replace(/^\/en/, "") || "/"
    : pathname;

  const englishPath = isEnglish
    ? pathname
    : pathname === "/"
      ? "/en"
      : `/en${pathname}`;

  const switchLanguage = (
    language: "ja" | "en",
    destination: string
  ) => {
    document.cookie =
      `biztools-language=${language}; path=/; max-age=31536000; samesite=lax`;

    setOpenPath(null);
    router.push(destination);
    router.refresh();
  };

  const links = [
    {
      href: isEnglish ? "/en" : "/",
      label: isEnglish ? "Home" : "ホーム",
    },
    {
      href: isEnglish ? "/en/calculators" : "/calculators",
      label: isEnglish ? "Calculators" : "計算ツール",
    },
    ...(!isEnglish
      ? [{ href: "/guides", label: "ビジネスガイド" }]
      : []),
    {
      href: isEnglish ? "/en/about" : "/about",
      label: isEnglish ? "About" : "BizToolsについて",
    },
    {
      href: isEnglish ? "/en/contact" : "/contact",
      label: isEnglish ? "Contact" : "お問い合わせ",
    },
  ];

  const languageButtons = (
    <>
      <button
        type="button"
        onClick={() => switchLanguage("en", englishPath)}
        className={`cursor-pointer ${
          isEnglish
            ? "font-bold text-blue-600"
            : "font-medium text-gray-500"
        }`}
      >
        English
      </button>

      <button
        type="button"
        onClick={() => switchLanguage("ja", japanesePath)}
        className={`cursor-pointer ${
          isEnglish
            ? "font-medium text-gray-500"
            : "font-bold text-blue-600"
        }`}
      >
        日本語
      </button>
    </>
  );

  return (
    <header className="sticky top-0 z-[100] border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between gap-3 px-4 py-3 min-[1024px]:px-6 min-[1024px]:py-[18px]">
        <Link
          href={isEnglish ? "/en" : "/"}
          onClick={() => setOpenPath(null)}
          style={{ color: "#111827", textDecoration: "none" }}
          className="shrink-0 text-2xl font-extrabold text-gray-900 hover:no-underline min-[1024px]:text-[28px]"
        >
          BizTools
        </Link>

        <nav
          aria-label={isEnglish ? "Main navigation" : "メインナビゲーション"}
          className="hidden items-center gap-6 min-[1024px]:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ color: "#374151", textDecoration: "none" }}
              className="whitespace-nowrap text-gray-700"
            >
              {link.label}
            </Link>
          ))}

          <div className="h-[22px] w-px bg-gray-300" />

          {languageButtons}
        </nav>

        <button
          type="button"
          aria-label={
            isEnglish
              ? menuOpen ? "Close menu" : "Open menu"
              : menuOpen ? "メニューを閉じる" : "メニューを開く"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setOpenPath(menuOpen ? null : pathname)}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-900 min-[1024px]:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        aria-label={isEnglish ? "Mobile navigation" : "モバイルナビゲーション"}
        className={`${
          menuOpen ? "block" : "hidden"
        } max-h-[70dvh] overflow-y-auto border-t border-gray-200 px-4 pb-4 min-[1024px]:hidden`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpenPath(null)}
            style={{ color: "#374151", textDecoration: "none" }}
            className="block border-b border-gray-100 py-3 text-gray-700"
          >
            {link.label}
          </Link>
        ))}

        <div className="flex flex-wrap items-center gap-6 pt-4">
          {languageButtons}
        </div>
      </nav>
    </header>
  );
}
