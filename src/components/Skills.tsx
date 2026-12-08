import { skills } from '../data/skills';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '../context/LanguageContext';

const GROUP_TRANSLATIONS: Record<string, Record<string, string>> = {
  'Backend & Languages': { en: 'Backend & Languages', vi: 'Backend & Ngôn ngữ' },
  'AI / LLM & Agents': { en: 'AI / LLM & Agents', vi: 'AI / LLM & Agents' },
  'ML / DL & NLP': { en: 'ML / DL & NLP', vi: 'ML / DL & NLP' },
  'Database & Tools': { en: 'Database & Tools', vi: 'CSDL & Công cụ' },
  'Spoken Languages': { en: 'Spoken Languages', vi: 'Ngoại ngữ' },
};

const ITEM_TRANSLATIONS: Record<string, Record<string, string>> = {
  'English · TOEIC 785/990': { en: 'English · TOEIC 785/990', vi: 'Tiếng Anh · TOEIC 785/990' },
  'Vietnamese · Native': { en: 'Vietnamese · Native', vi: 'Tiếng Việt · Bản ngữ' },
};

export function Skills() {
  const { lang, t } = useLanguage();
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-5 md:px-6 md:py-6">
      <SectionHeader eyebrow={t('skills.eyebrow')} title={t('skills.title')} />
      <div className="mt-3 grid grid-cols-1 gap-y-2.5 md:grid-cols-2 md:gap-x-12">
        {skills.map((skill, index) => {
          const translatedGroup = GROUP_TRANSLATIONS[skill.group]?.[lang] || skill.group;
          const isLast = index === skills.length - 1;
          return (
            <div
              key={skill.group}
              className={`flex items-start gap-3 pb-2.5 ${
                isLast ? 'md:col-span-2 border-b-0 pb-0' : 'border-b border-ink/10'
              }`}
            >
              <span className="w-28 shrink-0 pt-1 text-[11px] font-bold uppercase tracking-wider text-ink md:w-36">
                {translatedGroup}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="border border-ink/20 bg-cream px-2 py-1 text-[10px] font-normal text-ink"
                  >
                    {ITEM_TRANSLATIONS[item]?.[lang] ?? item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
