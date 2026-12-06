"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/src/i18n/routing";

export function Navigation() {
  const t = useTranslations("nav");
  const common = useTranslations("common");
  const currentLocale = useLocale();
  const path = usePathname();
  const links = [
    ["/", t("home")],
    ["/experience", t("experience")],
    ["/#projects", t("projects")],
    ["/#skills", t("skills")],
    ["/#contact", t("contact")],
  ] as const;

  const toggleTheme = () => {
    const next =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // The selected theme remains active for this page session.
    }
  };

  return (
    <header className="sticky top-0 z-20 flex min-h-12 flex-wrap items-center gap-2 whitespace-nowrap border-b border-border-subtle bg-nav-surface px-3 text-[11px] sm:gap-4 sm:px-5 xl:px-[max(20px,calc((100vw-1440px)/2))]">
      <div className="flex shrink-0 gap-1" aria-hidden="true">
        <i className="size-2 rounded-full bg-[#ff776d]" />
        <i className="size-2 rounded-full bg-[#ffd17a]" />
        <i className="size-2 rounded-full bg-green" />
      </div>
      <span className="hidden lg:inline">guest@ahmed-asaad:~$</span>
      <nav
        className="order-3 flex w-full gap-1 overflow-x-auto sm:order-0 sm:mx-auto sm:w-auto sm:gap-3"
        aria-label={common("mainNavigation")}
      >
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className={`px-2 py-1 hover:text-cyan ${path === href ? "bg-raised text-cyan" : ""}`}
          >
            {label}
          </Link>
        ))}
      </nav>
      <span className="hidden bg-status-surface px-1.5 py-0.5 text-green md:inline">
        git:(main)
      </span>
      <span className="bg-status-surface px-1.5 py-0.5 text-green max-[420px]:hidden">
        ● {common("status")}
      </span>
      <button
        type="button"
        className="inline-flex size-8 items-center justify-center border border-line text-cyan transition-colors hover:bg-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan cursor-pointer"
        onClick={toggleTheme}
        aria-label={common("toggleTheme")}
        title={common("toggleTheme")}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="hidden size-4 fill-current dark:block"
        >
          <path d="M12 3a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V4a1 1 0 0 1 1-1Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 12a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1ZM4 11h1a1 1 0 1 1 0 2H4a1 1 0 1 1 0-2Zm15 0h1a1 1 0 1 1 0 2h-1a1 1 0 0 1 0-2ZM5.64 4.22l.71.71A1 1 0 1 1 4.93 6.35l-.71-.71a1 1 0 0 1 1.42-1.42Zm13.43 13.43.71.71a1 1 0 0 1-1.42 1.42l-.71-.71a1 1 0 0 1 1.42-1.42ZM19.07 4.93a1 1 0 0 1 0 1.42l-.71.71a1 1 0 1 1-1.42-1.42l.71-.71a1 1 0 0 1 1.42 0ZM6.35 17.65a1 1 0 0 1 0 1.42l-.71.71a1 1 0 0 1-1.42-1.42l.71-.71a1 1 0 0 1 1.42 0Z" />
        </svg>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4 fill-current dark:hidden"
        >
          <path d="M20.2 15.6A8.4 8.4 0 0 1 8.4 3.8 8.6 8.6 0 1 0 20.2 15.6Z" />
        </svg>
      </button>
      <Link
        className="border border-line px-2 py-1 text-cyan hover:bg-raised"
        href={path}
        locale={currentLocale === "en" ? "ar" : "en"}
      >
        {t("switch")}
      </Link>
    </header>
  );
}
