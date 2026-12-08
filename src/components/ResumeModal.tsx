import { useEffect } from 'react';
import { profile } from '../data/profile';
import { useLanguage } from '../context/LanguageContext';

type ResumeModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="article-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="brutal-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-paper p-5 md:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="brutal-button absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center bg-pink-pop text-base font-semibold text-ink md:right-5 md:top-5"
          aria-label={t('resume.close')}
        >
          ×
        </button>

        <div className="pr-12">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/55">
            {t('resume.eyebrow')}
          </span>
          <h3 id="resume-modal-title" className="section-title mt-1.5 text-2xl font-semibold text-ink md:text-3xl">
            {t('resume.title')}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">{t('resume.subtitle')}</p>
        </div>

        <div className="mt-5 flex flex-col gap-3.5">
          {profile.resumes.map((resume) => {
            const copy = resume[lang];
            const isFeatured = Boolean(resume.featured);

            return (
              <a
                key={resume.id}
                href={resume.href}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className={`brutal-card group flex flex-col justify-between gap-4 p-4 transition-transform duration-150 hover:-translate-y-0.5 sm:flex-row sm:items-center md:p-5 ${
                  isFeatured ? 'bg-cream' : 'bg-paper'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`border border-ink px-2 py-0.5 text-[10px] font-semibold text-ink ${
                        isFeatured ? 'bg-yellow-pop' : 'bg-blue-pop'
                      }`}
                    >
                      {copy.badge}
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-semibold text-ink md:text-lg">{copy.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/80 md:text-sm">{copy.description}</p>
                </div>

                <span
                  className={`brutal-button shrink-0 self-start px-3.5 py-2 text-xs font-semibold text-ink sm:self-center ${
                    isFeatured ? 'bg-green-pop' : 'bg-paper'
                  }`}
                >
                  {t('resume.open')} ↗
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
