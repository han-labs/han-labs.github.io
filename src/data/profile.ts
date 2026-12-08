export type ResumeOption = {
  id: string;
  href: string;
  featured?: boolean;
  en: {
    title: string;
    badge: string;
    description: string;
  };
  vi: {
    title: string;
    badge: string;
    description: string;
  };
};

export const profile = {
  name: 'Huynh Gia Han',
  email: 'hgiahan.it@gmail.com',
  educationEmail: '23110019@student.hcmute.edu.vn',
  github: 'https://github.com/han-labs',
  linkedin: 'https://www.linkedin.com/in/huynh-gia-han',
  portfolio: 'https://han-labs.github.io/',
  cv: '/HuynhGiaHan_AI_Engineer_CV.pdf',
  avatar: '/assets/avatar.png',
  resumes: [
    {
      id: 'ai-engineer',
      href: '/HuynhGiaHan_AI_Engineer_CV.pdf',
      featured: true,
      en: {
        title: 'AI Engineer CV',
        badge: 'AI Engineering · Latest',
        description:
          'Focused on LLM applications, hybrid RAG pipelines, LangGraph multi-agent systems (Corbenix & JobVibe), FastAPI, and Docker.',
      },
      vi: {
        title: 'CV AI Engineer',
        badge: 'Kỹ sư AI · Mới nhất',
        description:
          'Tập trung vào ứng dụng LLM, hybrid RAG, hệ thống multi-agent LangGraph (Corbenix & JobVibe), FastAPI và Docker.',
      },
    },
    {
      id: 'researcher',
      href: '/HuynhGiaHan_CV_2026.pdf',
      en: {
        title: 'Researcher CV',
        badge: 'Academic & Research',
        description:
          'Focused on AI/NLP & Deep Learning research (EmoViS at AMI 2027, RetinaSeg at Euréka), publications, and academic scholarships.',
      },
      vi: {
        title: 'CV Nghiên cứu',
        badge: 'Học thuật & Nghiên cứu',
        description:
          'Tập trung vào nghiên cứu AI/NLP & Deep Learning (EmoViS tại AMI 2027, RetinaSeg tại Euréka), công bố và học bổng học thuật.',
      },
    },
  ] as ResumeOption[],
  en: {
    role: 'Researcher | AI & Software Engineer',
    location: 'Ho Chi Minh City',
    about:
      'Final-year Information Technology student at HCM-UTE with experience in AI research and software engineering. I co-authored the EmoViS paper accepted at AMI 2027 and build RAG pipelines, LangGraph multi-agent workflows, and LLM services with reliability guardrails. From August to November 2026, I interned as an AI Software Engineer at Eduz Company Limited, building Corbenix and JobVibe. Recipient of the 9th Chien Hsing Industrial Technology Scholarship, I am interested in AI systems, Generative Information Retrieval, Trustable AI, and research collaboration.',
    highlights: [
      { title: 'HCMC University of Technology and Engineering (HCM-UTE)', detail: 'Information Technology · 2023–2027 (expected)' },
      { title: 'GPA 3.38/4.0', detail: '“Very Good Student” for 3 consecutive years · All courses passed on the first attempt' },
    ],
  },
  vi: {
    role: 'Researcher | AI & Software Engineer',
    location: 'Thành phố Hồ Chí Minh',
    about:
      'Sinh viên năm cuối ngành Công nghệ Thông tin tại HCM-UTE, có kinh nghiệm nghiên cứu AI và phát triển phần mềm. Tôi đồng tác giả bài báo EmoViS được chấp nhận tại AMI 2027, đồng thời xây dựng pipeline RAG, workflow multi-agent với LangGraph và các dịch vụ LLM có cơ chế kiểm soát độ tin cậy. Từ tháng 8 đến tháng 11/2026, tôi thực tập vị trí AI Software Engineer tại Công ty TNHH Eduz, phát triển Corbenix và JobVibe. Là người nhận Học bổng Kỹ thuật Công nghiệp Chấn hưng Việt Nam lần IX, tôi quan tâm đến hệ thống AI, truy hồi thông tin tạo sinh, AI đáng tin cậy và các cơ hội hợp tác nghiên cứu.',
    highlights: [
      { title: 'Trường Đại học Công nghệ Kỹ thuật TP.HCM (HCM-UTE)', detail: 'Công nghệ Thông tin · 2023–2027 (dự kiến)' },
      { title: 'GPA 3.38/4.0', detail: 'Sinh viên Giỏi 3 năm liên tiếp · Hoàn thành 100% học phần ngay lần đầu' },
    ],
  },
};
