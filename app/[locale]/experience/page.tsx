import { getTranslations } from 'next-intl/server';
import { education, experience, profile } from '@/src/data/portfolio';
import { SectionTitle } from '@/components/ui/section-title';
import { Reveal } from '@/components/ui/reveal';
import { Link } from '@/src/i18n/routing';

export default async function ExperiencePage({ params }: PageProps<'/[locale]/experience'>) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const rtl = locale === 'ar';

  return (
    <div className="mx-auto max-w-360 px-3 pb-6 sm:px-6">
      <Reveal>
        <section className="my-5 border border-border-subtle bg-panel">
          <div className="flex min-h-8.25 items-center justify-between gap-3 border-b border-line bg-raised px-3 text-[10px] text-muted">
            <span className="flex shrink-0 gap-1"><i className="size-2 rounded-full bg-[#ff776d]"/><i className="size-2 rounded-full bg-[#ffd17a]"/><i className="size-2 rounded-full bg-green"/></span>
            <span className="truncate">ahmed@devbox:~/trajectory$ git log --oneline --graph --decorate --all</span>
            <span className="shrink-0 text-cyan">▣ pts/2 | ASCII_UTF8</span>
          </div>
          <div className={`relative min-h-36 p-4 sm:p-6 ${rtl ? 'text-right' : ''}`}>
            <span className="my-1 inline-block bg-chip-surface px-1.5 py-0.5 text-[10px] text-cyan">◈ ENGINEERING LOG // COMMIT PIPELINE</span>
            <h1 className="my-2 text-[clamp(28px,4vw,40px)] leading-tight">{t('sections.experience')}</h1>
            <p className="max-w-155 text-soft-text">Chronological history of production platforms, enterprise clients, and engineering education across MENA regions.</p>
            <span className="mt-3 inline-block bg-raised px-3 py-2 text-green sm:absolute sm:right-5 sm:bottom-6">● 4 DEPLOYED &nbsp; MAIN_STABLE</span>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <div className="my-5 flex flex-wrap justify-between gap-3 bg-raised p-2 text-[10px] text-muted">
          <span>DISPLAY MODE: <b className="bg-cyan px-1 py-0.5 text-accent-ink">GIT GRAPH</b> &nbsp; DIFF SUMMARY &nbsp; STATS</span>
          <span>● UAE Production &nbsp; ● KSA Enterprise &nbsp; ● Direct E-Com</span>
        </div>
      </Reveal>

      <Reveal>
        <section className="relative grid grid-cols-1 gap-x-9 gap-y-6 py-3 pb-9 [direction:ltr] min-[681px]:grid-cols-2 min-[681px]:before:absolute min-[681px]:before:top-0 min-[681px]:before:bottom-8 min-[681px]:before:left-1/2 min-[681px]:before:w-px min-[681px]:before:-translate-x-1/2 min-[681px]:before:bg-line">
          {experience.map((item, index) => {
            const accent = item.color === 'green' ? 'border-t-green' : item.color === 'amber' ? 'border-t-amber' : 'border-t-cyan';
            const dot = item.color === 'green' ? 'bg-green shadow-[0_0_0_1px_var(--color-green)]' : item.color === 'amber' ? 'bg-amber shadow-[0_0_0_1px_var(--color-amber)]' : 'bg-cyan shadow-[0_0_0_1px_var(--color-cyan)]';
            const right = index % 2 === 1;
            return (
              <article key={item.id} className={`relative min-h-44 ${right ? 'min-[681px]:col-start-2 min-[681px]:mt-24' : 'min-[681px]:col-start-1'}`}>
                <span className={`absolute top-6 z-10 size-3 rounded-full border-[3px] border-bg ${dot} ${right ? 'min-[681px]:-left-6' : 'min-[681px]:left-[calc(100%+12px)]'} max-[680px]:-left-1.75`} />
                <div className={`w-full border border-border-subtle border-t-2 bg-panel p-3.5 ${accent} min-[681px]:w-[calc(100%-18px)] ${right ? 'min-[681px]:ml-4.5' : ''} ${rtl ? 'text-right [direction:rtl]' : ''}`}>
                  <div className="flex justify-between gap-2 text-[10px] [direction:ltr]">
                    <code className="text-green">✦ {item.id.slice(0,7)} tag: v1.0.0-{item.type.toLowerCase()}</code>
                    <span className="text-cyan">◷ {item.date[locale as 'en'|'ar']}</span>
                  </div>
                  <div className="mt-2 inline-block bg-chip-surface px-1.5 py-0.5 text-[10px] text-cyan">{item.place}</div>
                  <h2 className="my-1.5 text-[21px] leading-tight">{item.name}</h2>
                  <b className="text-green">◎ Commit: &quot;feat(core): production milestone&quot;</b>
                  <p className="my-2 text-[11px] text-soft-text">{item.description[locale as 'en'|'ar']}</p>
                  <div className="flex flex-wrap gap-1 [direction:ltr]">{item.stack.map(tag => <code className="text-[9px] text-cyan" key={tag}>[{tag}]</code>)}</div>
                  <div className="mt-2 flex justify-between gap-2 bg-raised p-1.5 text-[10px] [direction:ltr]"><span className="text-green">{item.impact[locale as 'en'|'ar']}</span><b className="text-cyan">exit: 0 [SUCCESS]</b></div>
                  <span className="mt-2 block max-w-full wrap-break-word text-end text-[9px] text-muted [direction:ltr]">{right ? 'pipeline: ci/cd verified /' : '// merge: origin/dubai-cluster'}</span>
                </div>
              </article>
            );
          })}
        </section>
      </Reveal>

      <Reveal>
        <section>
          <SectionTitle command={t('sections.education')} title={rtl ? 'التعليم والتدريب' : 'Education & Intensive Training'} />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {education.map((item, i) => <Reveal key={item.title} delay={i * 0.08} liftOnHover>
              <article className={`relative h-full border border-border-subtle bg-panel p-4 ${rtl ? 'text-right' : ''}`}>
                <span className="my-1 inline-block bg-chip-surface px-1.5 py-0.5 text-[10px] text-cyan">◉ OBJECT[{i}] :: {i ? 'INTENSIVE_ACCELERATOR' : 'HIGHER_EDUCATION'}</span>
                <small className="float-right text-cyan">{item.period}</small>
                <h2 className="my-3 text-lg leading-tight">{rtl ? (i ? 'معسكر مطوري الويب Full Stack' : 'بكالوريوس نظم المعلومات') : item.title}</h2>
                <p className="text-green">▣ {item.org}</p>
                <pre className="my-3 overflow-x-auto whitespace-pre-wrap wrap-break-word bg-raised p-3 text-[10px] text-green">{`{\n  "academic_record": "${item.details}",\n  "verification": "Verified"\n}`}</pre>
                <span className="text-green">● Verified Credential</span>
              </article>
            </Reveal>)}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mt-6 border border-border-subtle bg-raised p-4">
          <h2 className="mb-3 text-base">● Telemetry Console &amp; Executable Hooks</h2>
          <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <a className="bg-bg p-3 text-[10px] text-muted hover:text-cyan" href="/Ahmed_Asaad_CV.pdf" target="_blank" rel="noopener noreferrer"><b className="text-green">$ wget Ahmed_Asaad_CV.pdf</b><br/>Download CV / Bio</a>
            <Link className="bg-bg p-3 text-[10px] text-muted hover:text-cyan" href="/#projects"><b className="text-green">$ git clone --interactive</b><br/>Inspect repositories</Link>
            <a className="bg-bg p-3 text-[10px] text-muted hover:text-cyan" href={`mailto:${profile.email}`}><b className="text-green">$ ssh -i contact.rsa</b><br/>Initiate contact</a>
          </div>
          <small>[LOG_COMPLETE] 4 commits indexed in main sequence</small>
        </section>
      </Reveal>
    </div>
  );
}
