import { getTranslations } from "next-intl/server";
import { profile, projects, skills } from "@/src/data/portfolio";
import { SectionTitle } from "@/components/ui/section-title";
import { Reveal } from "@/components/ui/reveal";
import { TerminalTyping } from "@/components/ui/terminal-typing";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return (
    <div className="mx-auto max-w-360 px-3 pb-6 sm:px-6">
      <Reveal className="mb-4 flex flex-wrap justify-between gap-x-3 gap-y-1 border-b border-line py-2 text-[10px] text-green">
        <span>● SYS_ONLINE: 99.98%</span>
        <span>NODE_ENV: production</span>
        <span>LATENCY: 22ms</span>
        <span>SEC_LEVEL: PUBLIC_TERMINAL</span>
      </Reveal>
      <Reveal className="grid grid-cols-1 gap-4 min-[900px]:grid-cols-[minmax(0,2fr)_minmax(270px,.95fr)] [direction:ltr]">
        <article className="border border-border-subtle bg-panel rtl:[direction:rtl] rtl:text-right">
          <div className="flex min-h-8.25 items-center justify-between gap-3 border-b border-line bg-raised px-3 text-[10px] text-muted">
            <span className="flex shrink-0 gap-1">
              <i className="size-2 rounded-full bg-[#ff776d]" />
              <i className="size-2 rounded-full bg-[#ffd17a]" />
              <i className="size-2 rounded-full bg-green" />
            </span>
            <span>ahmed@workstation: ~/portfolio/init (zsh)</span>
            <span className="text-green">PID: 4096 [RUNNING]</span>
          </div>
          <div className="px-4 py-6 sm:px-[clamp(18px,3vw,44px)] rtl:text-right">
            <TerminalTyping
              prompt={t("hero.prompt")}
              lines={[
                { label: locale === "ar" ? "الاسم" : "Name", value: t("hero.name") },
                { label: locale === "ar" ? "الدور" : "Role", value: t("hero.role") },
                { label: locale === "ar" ? "الموقع" : "Location", value: t("hero.location") },
                { label: locale === "ar" ? "الحالة" : "Status", value: `● ${t("common.available")}`, accent: true },
              ]}
            />
            <span className="my-1 inline-block bg-chip-surface px-1.5 py-0.5 text-[10px] text-cyan">
              EXEC_FILE: ~/whoami --engineering --verbose --color=green
            </span>
            <h1 className="my-2 max-w-195 text-[clamp(29px,4vw,47px)] leading-[1.12] tracking-[-.045em]">{t("hero.headline")}</h1>
            <p className="max-w-187.5 text-soft-text">{t("hero.description")}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a className="inline-flex cursor-pointer items-center justify-center border border-cyan bg-cyan px-3 py-2 font-bold text-accent-ink transition-shadow hover:shadow-[0_0_12px_#00f0ff55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan" href="#projects">
                {t("hero.projects")}
              </a>
              <a className="inline-flex items-center justify-center border border-line bg-raised px-3 py-2 font-bold text-fg hover:text-cyan focus-visible:outline-2 focus-visible:outline-cyan" href="/Ahmed_Asaad_CV.pdf" target="_blank" rel="noopener noreferrer">
                {t("hero.resume")}
              </a>
            </div>
          </div>
        </article>
        <aside className="grid content-start gap-3.5">
          <div className="border border-border-subtle bg-panel pb-2.5">
            <div className="flex min-h-8.25 items-center justify-between gap-3 border-b border-line bg-raised px-3 text-[10px] text-muted">
              <span>◈ TELEMETRY_VIEW</span>
            </div>
            <div className="relative m-2.5 overflow-hidden border border-image-border bg-image-surface text-[10px] text-green">
              <img className="block h-auto w-full object-contain" src={profile.photo} alt={profile.name} />
              <span className="block bg-nav-surface px-2 py-1">AHMED ASAAD</span>
            </div>
            {[
              ["ARCH", "Full-Stack / Software Engineer"],
              ["SPECIALTY", "Next.js & RTL Engine"],
              ["GCC_TARGET", "UAE / KSA Markets"],
              ["COMMIT", "1,840+"],
            ].map(([a, b]) => (
              <div className="flex justify-between px-3 py-1 text-[10px] [direction:ltr]" key={a}>
                <span className="text-muted">{a}:</span>
                <b className="text-right text-cyan">{b}</b>
              </div>
            ))}
            <div className="mt-2 flex items-center justify-center gap-5 border-t border-border-subtle px-3 py-2.5 text-muted">
              <a className="transition-colors hover:text-cyan" href={profile.socials[0].href} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.64-1.24-1.64-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.93.1-.72.39-1.21.71-1.49-2.47-.28-5.06-1.24-5.06-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.08 5.5.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
              </a>
              <a className="transition-colors hover:text-cyan" href={profile.socials[1].href} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12 10.74h-2.97v-4.6c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.68H9.19V9h2.85v1.29h.04c.4-.74 1.37-1.53 2.82-1.53 3.01 0 3.57 1.98 3.57 4.55v5.14Z"/></svg>
              </a>
              <a className="transition-colors hover:text-green" href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp">
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.1 0C5.55 0 .22 5.32.22 11.87c0 2.1.55 4.14 1.6 5.94L.12 24l6.34-1.66a11.9 11.9 0 0 0 5.64 1.44h.01c6.54 0 11.87-5.32 11.87-11.87 0-3.17-1.23-6.15-3.46-8.43ZM12.1 21.78a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.67-.24-.38a9.87 9.87 0 1 1 8.4 4.65Zm5.42-7.4c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.48.71.3 1.26.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg>
              </a>
            </div>
          </div>
        </aside>
      </Reveal>
      <Reveal>
        <section>
          <SectionTitle
            id="skills"
            command={t("sections.skills")}
            title={locale === "ar" ? "المهارات التقنية" : "Technical Arsenal"}
          />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4 [direction:ltr]">
            {skills.map((group, index) => (
              <Reveal key={group.group} delay={index * 0.06} liftOnHover>
                <article className="h-full border border-border-subtle bg-panel p-2.5 rtl:[direction:rtl] rtl:text-right">
                  <div className="mb-2 flex justify-between border-b border-line pb-2 text-[10px] text-cyan">
                    <b>{group.group}</b>
                    <span>{group.version}</span>
                  </div>
                  {group.items.map((skill, i) => (
                    <div className="my-1 flex justify-between gap-1 bg-raised p-1.5 text-[10px]" key={skill}>
                      <span>{skill}</span>
                    <small className="text-[9px] text-green">
                        {
                          group.group === "styling/"
                            ? ["[fluid]", "[native]", "[semantic]"][i]
                            : [
                            "[master]",
                            "[app-router]",
                            "[strict]",
                            "[native]",
                            "[semantic]",
                            ][i]
                        }
                      </small>
                    </div>
                  ))}
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>
      <Reveal>
        <section>
          <SectionTitle
            id="projects"
            command={t("sections.projects")}
            title={
              locale === "ar"
                ? "مشاريع مختارة"
                : "Featured Production Repositories"
            }
          />
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 [direction:ltr]">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.07} liftOnHover>
                <article className="h-full border border-border-subtle border-t-2 border-t-green bg-panel p-3.5 transition duration-200 hover:-translate-y-1 hover:border-cyan hover:shadow-[0_5px_20px_#00f0ff0c] motion-reduce:transform-none rtl:[direction:rtl] rtl:text-right">
                  <div className="mb-2 flex justify-between border-b border-line pb-2 text-[10px] text-cyan [direction:ltr]">
                    <span>● repo: {project.id}</span>
                    <small>{project.date[locale as "en" | "ar"]}</small>
                  </div>
                  <span className="my-1 inline-block bg-chip-surface px-1.5 py-0.5 text-[10px] text-cyan">[{project.category}]</span>
                  <h3 className="my-2 text-base">{project.name}</h3>
                  <p className="text-[11px] text-soft-text">{project.description[locale as "en" | "ar"]}</p>
                  <div className="flex flex-wrap gap-1 [direction:ltr]">
                    {project.stack.map((x) => (
                      <code key={x}>[{x}]</code>
                    ))}
                  </div>
                  <a className="mt-3 block text-right text-[10px] text-cyan hover:underline" href={project.live} target="_blank" rel="noopener noreferrer">
                    preview --live ↗
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>
      <Reveal>
        <section>
          <SectionTitle
            id="contact"
            command={t("sections.contact")}
            title={t("contact.title")}
          />
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.4fr_1fr] [direction:ltr]">
            <form
              className="border border-border-subtle bg-panel p-4 sm:p-4.5 rtl:[direction:rtl] rtl:text-right"
              action={`mailto:${profile.email}`}
              method="post"
              encType="text/plain"
            >
              <p className="mb-3">{t("contact.intro")}</p>
              <label className="my-3 grid gap-1 text-[11px] text-green">
                {t("contact.name")}
                <input
                  name="name"
                  className="w-full border border-input-border bg-raised p-2.5 text-fg placeholder:text-muted focus:border-cyan focus:outline-none"
                  placeholder={t("contact.placeholderName")}
                  required
                />
              </label>
              <label className="my-3 grid gap-1 text-[11px] text-green">
                {t("contact.email")}
                <input
                  type="email"
                  name="email"
                  className="w-full border border-input-border bg-raised p-2.5 text-fg placeholder:text-muted focus:border-cyan focus:outline-none"
                  placeholder={t("contact.placeholderEmail")}
                  required
                />
              </label>
              <label className="my-3 grid gap-1 text-[11px] text-green">
                {t("contact.message")}
                <textarea
                  name="message"
                  className="w-full resize-y border border-input-border bg-raised p-2.5 text-fg placeholder:text-muted focus:border-cyan focus:outline-none"
                  placeholder={t("contact.placeholderMessage")}
                  required
                  rows={4}
                />
              </label>
              <button className="inline-flex cursor-pointer items-center justify-center border border-cyan bg-cyan px-3 py-2 font-bold text-accent-ink transition-shadow hover:shadow-[0_0_12px_#00f0ff55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan" type="submit">
                {t("contact.send")}
              </button>
            </form>
            <aside className="border border-border-subtle bg-panel p-4 sm:p-4.5 rtl:[direction:rtl] rtl:text-right">
              <h3 className="my-1 text-[15px]">HARDWARE COMM PORTS</h3>
              <p className="my-3 bg-raised p-2.5 text-[10px] text-muted">
                MOBILE / WHATSAPP
                <br />
                <a className="inline-block text-green [direction:ltr] [unicode-bidi:isolate]" href={`tel:${profile.phone}`}>{profile.phone}</a>
              </p>
              <p className="my-3 bg-raised p-2.5 text-[10px] text-muted">
                PRIMARY_INBOX
                <br />
                <a className="inline-block text-green [direction:ltr] [unicode-bidi:isolate]" href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
              <p className="my-3 bg-raised p-2.5 text-[10px] text-muted">
                STATION_LOC:
                <br />
                {t("hero.location")}
              </p>
            </aside>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
