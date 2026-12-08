import { profile } from '../data/profile';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '../context/LanguageContext';

export function About() {
  const { lang, t } = useLanguage();

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-5 md:px-6 md:py-6">
      <SectionHeader
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
      />
      <div className="brutal-card p-4 text-sm font-normal leading-7 text-ink/90 md:p-5 md:text-[15px]">
        <p>{profile[lang].about}</p>
      </div>
      <div className="brutal-card mt-4 bg-paper p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="border border-ink bg-yellow-pop px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ink">
              {lang === 'en' ? 'Experience' : 'Kinh nghiệm'}
            </span>
            <h3 className="text-sm font-semibold text-ink md:text-base">
              AI Software Engineer Intern · Eduz Company Limited
            </h3>
          </div>
          <span className="font-mono text-xs text-ink/60">
            {lang === 'en' ? 'Aug 2026 – Nov 2026' : '08/2026 – 11/2026'}
          </span>
        </div>
      </div>
    </section>
  );
}
