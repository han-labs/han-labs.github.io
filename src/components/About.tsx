import { profile } from '../data/profile';
import { SectionHeader } from './SectionHeader';
import { useLanguage } from '../context/LanguageContext';

export function About() {
  const { lang, t } = useLanguage();

  const eduzHighlights = [
    {
      name: 'Corbenix',
      role: lang === 'en' ? 'Individual project' : 'Dự án cá nhân',
      summary:
        lang === 'en'
          ? 'Built a Python/FastAPI & LangGraph multi-agent AI workspace with hybrid RAG (Recall@5 83.3% → 91.7%), cloud LLM API + Ollama structured-output benchmarking, prompt versioning, embedding caching, and Dockerized services.'
          : 'Xây dựng không gian làm việc AI đa tác tử bằng Python/FastAPI và LangGraph với hybrid RAG (Recall@5 83.3% → 91.7%), benchmark structured-output giữa LLM API và Ollama, quản lý phiên bản prompt, cache embedding và đóng gói Docker.',
    },
    {
      name: 'JobVibe',
      role: lang === 'en' ? 'Team lead, 3 members' : 'Trưởng nhóm 3 thành viên',
      summary:
        lang === 'en'
          ? 'Led hybrid RAG (pgvector + RRF) and a tool-using AI agent with bounded execution and context budgeting; added multi-model failover, structured JSON guardrails (UAT pass rate 91.7% → 100%), and an LLM monitoring dashboard.'
          : 'Dẫn dắt nhóm xây dựng hybrid RAG (pgvector + RRF) và AI agent sử dụng công cụ có giới hạn bước chạy và tối ưu ngữ cảnh; triển khai failover đa mô hình, guardrail JSON có cấu trúc (UAT pass rate 91.7% → 100%) và dashboard giám sát LLM.',
    },
  ];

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
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-semibold text-ink">AI Software Engineer Intern · Eduz Company Limited</h3>
          <span className="font-mono text-xs text-ink/60">{lang === 'en' ? 'Aug 2026 – Nov 2026' : '08/2026 – 11/2026'}</span>
        </div>

        <div className="mt-3.5 grid gap-4 border-t border-ink/15 pt-3.5 md:grid-cols-2">
          {eduzHighlights.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-ink">{item.name}</span>
                <span className="border border-ink/25 bg-cream px-2 py-0.5 text-[10px] font-medium text-ink/75">
                  {item.role}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-ink/80">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
