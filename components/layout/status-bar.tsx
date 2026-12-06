import { getTranslations } from "next-intl/server";
import { profile } from "@/src/data/portfolio";
export async function StatusBar({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "common" });
  return (
    <footer className="flex min-h-9.5 flex-wrap items-center justify-between gap-3 border-t border-border-subtle bg-nav-surface px-3 py-2 text-center text-[10px] text-muted sm:px-5 xl:px-[max(20px,calc((100vw-1440px)/2))]">
      <span className="bg-green px-1.5 py-0.5 text-on-green">[0]: 1:25H</span>
      <span className="hidden md:inline">
        2:nvim · 3:server · UTC+2 Alexandria
      </span>
      <span>© 2026 Ahmed Asaad. {t("footer")}</span>
      <div className="flex gap-3">
        <a
          className="hover:text-cyan"
          href={profile.socials[0].href}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          className="hover:text-cyan"
          href={profile.socials[1].href}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a className="hover:text-cyan" href={`mailto:${profile.email}`}>
          Email
        </a>
        <a
          className="hover:text-green"
          href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </div>
    </footer>
  );
}
