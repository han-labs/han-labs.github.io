export type ProjectMedia = {
  src: string;
  alt: { en: string; vi: string };
  caption?: { en: string; vi: string };
};

export type ProjectResource = {
  label: string;
  href: string;
};

export type LocalizedProject = {
  status: string;
  summary: string;
  role: string;
  contribution: string;
  overview?: string;
  findings?: string;
};

export type Project = {
  slug: string;
  name: string;
  period?: string;
  tech: string[];
  image?: string;
  imageFit?: 'contain' | 'cover';
  imagePosition?: 'top' | 'center';
  github?: string;
  live?: string;
  resources: ProjectResource[];
  gallery: ProjectMedia[];
  en: LocalizedProject;
  vi: LocalizedProject;
};

export const projects: Project[] = [
  {
    slug: 'emovis',
    name: 'EmoViS',
    period: '05/2026 – 09/2026',
    tech: ['Python', 'PyTorch', 'ViSoBERT', 'Hugging Face', 'Emoji2Vec', 'Multi-label NLP'],
    image: '/assets/emovis-thumbnail.png',
    imageFit: 'contain',
    github: 'https://github.com/FlynnBui399/vietnamese-emoji-emotion-recognition',
    resources: [{ label: 'Paper PDF', href: '/EmoViS-Public.pdf' }],
    gallery: [],
    en: {
      status: 'Research · AMI 2027',
      summary: 'Emoji-augmented ViSoBERT for fine-grained, multi-label emotion recognition in Vietnamese social media text.',
      role: 'Group research · Researcher, co-author & co-presenter',
      contribution: 'Reviewed related work, reproduced and evaluated the ViSoBERT baseline with PyTorch and Hugging Face Transformers, supported data preparation and annotation, and co-authored and co-presented the paper.',
      overview: 'A dual-branch system combines normalized-text representations from ViSoBERT with fixed Emoji2Vec features. The study evaluates 28 emotion labels on ViGoEmotions using multiple seeds, validation-selected thresholds, ablations, and paired bootstrap comparisons. The paper was accepted at AMI 2027; the project reached the 28th Euréka semifinals.',
      findings: 'The historical probability ensemble reports Macro-F1 0.6329 and mAP 0.6875 on 2,067 test comments. These are complete-pipeline results: controlled comparisons do not establish a statistically significant improvement from the emoji branch alone over the stronger baseline. The public paper documents both the findings and their limitations.',
    },
    vi: {
      status: 'Nghiên cứu · AMI 2027',
      summary: 'Kết hợp emoji và ViSoBERT để nhận diện cảm xúc chi tiết, đa nhãn trên văn bản mạng xã hội tiếng Việt.',
      role: 'Nghiên cứu nhóm · Thành viên, đồng tác giả & đồng trình bày',
      contribution: 'Tổng quan công trình liên quan, tái lập và đánh giá baseline ViSoBERT với PyTorch và Hugging Face Transformers, hỗ trợ chuẩn bị và gán nhãn dữ liệu, đồng tác giả và cùng trình bày bài báo.',
      overview: 'Hệ thống hai nhánh kết hợp biểu diễn văn bản chuẩn hóa từ ViSoBERT với đặc trưng Emoji2Vec cố định. Nghiên cứu đánh giá 28 nhãn cảm xúc trên ViGoEmotions bằng nhiều seed, ngưỡng chọn trên tập validation, ablation và paired bootstrap. Bài báo được chấp nhận tại AMI 2027; đề tài vào bán kết Euréka lần thứ 28.',
      findings: 'Probability ensemble trong lần chạy gốc đạt Macro-F1 0.6329 và mAP 0.6875 trên 2.067 bình luận kiểm thử. Đây là kết quả của toàn bộ pipeline: các so sánh có kiểm soát chưa chứng minh nhánh emoji riêng lẻ cải thiện có ý nghĩa thống kê so với baseline mạnh hơn. Bản PDF công khai trình bày cả kết quả và giới hạn của nghiên cứu.',
    },
  },
  {
    slug: 'corbenix',
    name: 'Corbenix',
    period: '08/2026 – 11/2026',
    tech: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'pgvector', 'Ollama', 'Docker', 'MCP'],
    image: '/assets/corbenix-board.png',
    imageFit: 'cover',
    imagePosition: 'top',
    github: 'https://github.com/han-labs/corbenix',
    resources: [],
    gallery: [
      {
        src: '/assets/corbenix-liod.png',
        alt: { en: 'Corbenix Liod multi-thread AI agent chat with approvals', vi: 'Trợ lý AI đa luồng Liod trên Corbenix với cơ chế phê duyệt' },
        caption: {
          en: 'Liod multi-thread AI agent with tool execution, human-in-the-loop approvals, and per-turn latency telemetry.',
          vi: 'Trợ lý AI đa luồng Liod hỗ trợ gọi công cụ, phê duyệt human-in-the-loop và theo dõi độ trễ từng lượt.',
        },
      },
      {
        src: '/assets/corbenix-architecture.png',
        alt: { en: 'Corbenix system architecture diagram', vi: 'Sơ đồ kiến trúc hệ thống Corbenix' },
        caption: {
          en: 'Modular FastAPI monolith, LangGraph workflows, PostgreSQL + pgvector hybrid RAG, MCP gateway, and cloud/Ollama failover.',
          vi: 'Kiến trúc FastAPI modular monolith, workflow LangGraph, hybrid RAG với PostgreSQL + pgvector, cổng MCP và failover cloud/Ollama.',
        },
      },
      {
        src: '/assets/corbenix-monitor.png',
        alt: { en: 'Corbenix LLM monitor dashboard', vi: 'Dashboard giám sát LLM của Corbenix' },
        caption: {
          en: 'Telemetry monitor tracking model routing, execution success/error counts, latency, and monthly budget.',
          vi: 'Dashboard giám sát theo dõi định tuyến mô hình, số lượt thành công/lỗi, độ trễ và ngân sách hàng tháng.',
        },
      },
    ],
    en: {
      status: 'Completed · Eduz',
      summary: 'Self-hosted Python/FastAPI & LangGraph multi-agent AI workspace combining Kanban task management, hybrid RAG, Maker–Critic digest curation, and MCP integration.',
      role: 'Eduz Company Limited · AI Software Engineer Intern (Individual project)',
      contribution: 'Designed and built the FastAPI modular monolith, LangGraph multi-agent workflows (Liod ReAct agent with 12 tools, lossless inbox capture, and Maker–Critic tech digest), and hybrid RAG over PostgreSQL + pgvector. Implemented YAML prompt versioning, LRU embedding caching, cloud LLM + Ollama structured-output benchmarking, and Dockerized deployment.',
      overview: 'Corbenix brings a bilingual (EN/VI) Kanban workspace, the Liod multi-thread agent with human-in-the-loop approvals, an automated Maker–Critic tech digest, and an Agent Station / default-deny MCP gateway into one self-hosted system. It supports cloud LLM failover alongside an optional self-hosted Ollama Docker profile, running at a ~221 MiB Docker RSS footprint.',
      findings: 'Hybrid retrieval tuning raised Recall@5 from 83.3% to 91.7%. Benchmarked cloud LLM APIs against local Ollama across 12 structured-output test cases to balance schema reliability, latency, and cost, backed by full prompt-version, tool-call, and budget telemetry.',
    },
    vi: {
      status: 'Hoàn thành · Eduz',
      summary: 'Không gian làm việc AI đa tác tử tự lưu trữ với Python/FastAPI và LangGraph, kết hợp quản lý Kanban, hybrid RAG, bản tin Maker–Critic và tích hợp MCP.',
      role: 'Công ty TNHH Eduz · AI Software Engineer Intern (Dự án cá nhân)',
      contribution: 'Thiết kế và xây dựng hệ thống FastAPI modular monolith, các workflow đa tác tử LangGraph (trợ lý ReAct Liod với 12 công cụ, hộp thư lossless và tổng hợp tin Maker–Critic) cùng hybrid RAG trên PostgreSQL + pgvector. Triển khai quản lý phiên bản prompt YAML, cache embedding LRU, benchmark structured-output giữa LLM cloud và Ollama, và đóng gói Docker.',
      overview: 'Corbenix hợp nhất bảng Kanban song ngữ (EN/VI), trợ lý đa luồng Liod có bước duyệt human-in-the-loop, hệ thống tổng hợp tin công nghệ Maker–Critic và Agent Station / cổng MCP mặc định từ chối trong cùng một ứng dụng tự lưu trữ. Hệ thống hỗ trợ failover LLM cloud cùng cấu hình Docker Ollama cục bộ, vận hành gọn nhẹ khoảng ~221 MiB Docker RSS.',
      findings: 'Tối ưu truy hồi hybrid giúp tăng Recall@5 từ 83.3% lên 91.7%. Thực hiện benchmark 12 kịch bản structured-output giữa cloud LLM API và Ollama cục bộ để cân bằng độ chính xác schema, độ trễ và chi phí, kết hợp theo dõi đầy đủ phiên bản prompt, lời gọi công cụ và ngân sách.',
    },
  },
  {
    slug: 'jobvibe',
    name: 'JobVibe',
    period: '08/2026 – 11/2026',
    tech: ['PostgreSQL', 'pgvector', 'Hybrid RAG', 'AI Agents', 'LLM Failover', 'Guardrails', 'Docker', 'Java', 'Spring Boot'],
    github: 'https://github.com/han-labs/career-simulation-platform',
    image: '/assets/jobvibe-thumbnail.jpg',
    imageFit: 'contain',
    resources: [],
    gallery: [
      {
        src: '/assets/jobvibe-thumbnail.jpg',
        alt: { en: 'JobVibe homepage', vi: 'Trang chủ JobVibe' },
        caption: {
          en: 'Beyond the CV. Experience the role — career quizzes, practical job experiences, and AI career guidance.',
          vi: 'Beyond the CV. Experience the role — trắc nghiệm nghề nghiệp, trải nghiệm công việc thực tế và trợ lý AI.',
        },
      },
    ],
    en: {
      status: 'Completed · Eduz',
      summary: 'Career experience platform powered by hybrid RAG (pgvector + RRF), a bounded tool-using AI agent, multi-model failover, and structured JSON guardrails.',
      role: 'Eduz Company Limited · AI Software Engineer Intern (Team lead, 3 members)',
      contribution: 'Led a 3-member team building the hybrid RAG pipeline (multi-format document parsing, PostgreSQL + pgvector, and Reciprocal Rank Fusion) and a tool-using AI agent with bounded execution, context budgeting, and conversation compaction. Engineered multi-model failover, structured JSON output validation, prompt-injection & access-control guardrails, and an LLM monitoring dashboard.',
      overview: 'JobVibe connects candidates and employers through practical job experiences, career quizzes, an enterprise workspace, employer analytics, and an AI career assistant grounded in authorized data. The platform supports bilingual Vietnamese/English workflows and ships with a reproducible Docker setup.',
      findings: 'Structured output validation, multi-model failover, and prompt-injection/access-control guardrails raised UAT pass rate from 91.7% to 100%, while the monitoring dashboard tracks per-request latency, model routing, and cost telemetry.',
    },
    vi: {
      status: 'Hoàn thành · Eduz',
      summary: 'Nền tảng trải nghiệm nghề nghiệp tích hợp hybrid RAG (pgvector + RRF), AI agent dùng công cụ có giới hạn bước chạy, failover đa mô hình và guardrail JSON.',
      role: 'Công ty TNHH Eduz · AI Software Engineer Intern (Trưởng nhóm 3 thành viên)',
      contribution: 'Dẫn dắt nhóm 3 thành viên xây dựng pipeline hybrid RAG (phân tích tài liệu đa định dạng, PostgreSQL + pgvector và Reciprocal Rank Fusion) cùng AI agent sử dụng công cụ có giới hạn bước chạy, tối ưu ngân sách ngữ cảnh và nén hội thoại. Triển khai failover đa mô hình, xác thực JSON có cấu trúc, guardrail chống prompt injection & kiểm soát truy cập, và dashboard giám sát LLM.',
      overview: 'JobVibe kết nối ứng viên và doanh nghiệp thông qua các bài trải nghiệm công việc thực tế, trắc nghiệm nghề nghiệp, không gian làm việc doanh nghiệp, phân tích tuyển dụng và trợ lý AI dựa trên dữ liệu được cấp quyền. Hệ thống hỗ trợ song ngữ Việt/Anh và đóng gói Docker nhất quán.',
      findings: 'Kết hợp xác thực đầu ra có cấu trúc, failover đa mô hình cùng các guardrail chống prompt injection và kiểm soát truy cập giúp nâng UAT pass rate từ 91.7% lên 100%, đi kèm dashboard theo dõi độ trễ, định tuyến mô hình và chi phí.',
    },
  },
  {
    slug: 'retinaseg',
    name: 'RetinaSeg',
    period: '10/2024 – 10/2025',
    tech: ['Python', 'FastAPI', 'PyTorch', 'U-Net++', 'EfficientNet-B4', 'OpenCV', 'Docker'],
    image: '/assets/retinaseg-thumbnail.png',
    imageFit: 'contain',
    github: 'https://github.com/han-labs/retinal-segmentation-service',
    resources: [],
    gallery: [],
    en: {
      status: 'Research · Euréka 2025',
      summary: 'High-resolution retinal vessel segmentation, connected to an interactive FastAPI web service.',
      role: 'Group research · Researcher, co-author & co-presenter',
      contribution: 'Reviewed literature, evaluated deep-learning segmentation models, co-authored the research report, and served as a co-presenter. The accompanying repository demonstrates how the model can be accessed through a web interface and API.',
      overview: 'The service uses U-Net++ with an EfficientNet-B4 backbone and patch-based inference for large retinal fundus images. A Bootstrap interface supports image upload and sample inputs; FastAPI serves inference, and Docker packages the application. The research was rated “Very Good” at university level and reached the 27th Euréka semifinals.',
      findings: 'A research and engineering demonstration of retinal image analysis, rather than a clinically validated diagnostic product.',
    },
    vi: {
      status: 'Nghiên cứu · Euréka 2025',
      summary: 'Phân đoạn mạch máu võng mạc độ phân giải cao, kết nối với dịch vụ web tương tác bằng FastAPI.',
      role: 'Nghiên cứu nhóm · Thành viên, đồng tác giả & đồng trình bày',
      contribution: 'Tổng quan tài liệu, đánh giá mô hình phân đoạn bằng deep learning, đồng viết báo cáo và cùng trình bày kết quả. Repository đi kèm minh họa việc đưa mô hình lên giao diện web và API.',
      overview: 'Dịch vụ dùng U-Net++ với backbone EfficientNet-B4 và suy luận theo patch cho ảnh đáy mắt kích thước lớn. Giao diện Bootstrap hỗ trợ tải ảnh và dữ liệu mẫu; FastAPI phục vụ suy luận, Docker đóng gói ứng dụng. Đề tài đạt loại “Rất tốt” cấp trường và vào bán kết Euréka lần thứ 27.',
      findings: 'Bản minh họa nghiên cứu và triển khai kỹ thuật cho phân tích ảnh võng mạc, chưa phải sản phẩm chẩn đoán được kiểm định lâm sàng.',
    },
  },
  {
    slug: 'peergradehub',
    name: 'PeerGradeHub',
    period: '03/2026 – 06/2026',
    tech: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Spring Data JPA', 'MySQL', 'Flyway', 'Docker', 'React'],
    image: '/assets/peergrade-hub-thumbnail.png',
    github: 'https://github.com/han-labs/peer-grade-hub',
    live: 'https://peer-grade-hub-frontend.vercel.app',
    resources: [],
    gallery: [],
    en: {
      status: 'Deployed',
      summary: 'Peer-review assessment management system for university courses.',
      role: 'Group project · Backend Developer',
      contribution: 'Led team delivery and implemented two end-to-end use cases—Monitor Progress and Assign Peer Review—from UML and specifications to full-stack development, testing, and public deployment.',
    },
    vi: {
      status: 'Đã triển khai',
      summary: 'Hệ thống quản lý đánh giá đồng cấp dành cho các học phần đại học.',
      role: 'Dự án nhóm · Lập trình viên Backend',
      contribution: 'Điều phối quá trình bàn giao của nhóm và triển khai hai use case hoàn chỉnh—Theo dõi tiến độ và Phân công đánh giá đồng cấp—từ UML, đặc tả đến phát triển full-stack, kiểm thử và triển khai công khai.',
    },
  },
  {
    slug: 'pocket',
    name: 'Pocket',
    tech: ['Java', 'Android SDK', 'MVVM', 'Firebase', 'CameraX', 'Cloudinary', 'Retrofit', 'OkHttp'],
    image: '/assets/pocket-thumbnail.png',
    github: 'https://github.com/FlynnBui399/MOPR-NHOM03',
    resources: [],
    gallery: [],
    en: {
      status: 'Completed',
      summary: 'Java Android application for sharing photos and videos, messaging friends, receiving notifications, and generating AI-assisted captions.',
      role: 'Group project · Android Developer',
      contribution: 'Developed and tested camera capture and media upload flows, implemented reaction features, and supported Gemini-powered caption generation using CameraX, Cloudinary, PhotoRepository, and ImageUtils.',
    },
    vi: {
      status: 'Hoàn thành',
      summary: 'Ứng dụng Android viết bằng Java để chia sẻ ảnh và video, nhắn tin với bạn bè, nhận thông báo và tạo chú thích với sự hỗ trợ của AI.',
      role: 'Dự án nhóm · Lập trình viên Android',
      contribution: 'Phát triển và kiểm thử luồng chụp ảnh, tải media; triển khai tính năng tương tác và hỗ trợ tạo chú thích bằng Gemini với CameraX, Cloudinary, PhotoRepository và ImageUtils.',
    },
  },
  {
    slug: 'online-academy',
    name: 'Online Academy',
    period: '03/2026 – 05/2026',
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Docker', 'AWS EC2'],
    image: '/assets/online-academy-thumbnail.png',
    github: 'https://github.com/han-labs/online-academy-devops-case-study',
    live: 'https://online-academy-hnnq.onrender.com',
    resources: [],
    gallery: [],
    en: {
      status: 'Completed',
      summary: 'Full-stack learning platform for course discovery, enrollment, progress tracking, and reviews.',
      role: 'Group project · Full-stack Developer',
      contribution: 'Built REST APIs, authentication, role-based access control, and the relational data model; tested core user flows and deployed the application for public access.',
    },
    vi: {
      status: 'Hoàn thành',
      summary: 'Nền tảng học tập full-stack hỗ trợ tìm kiếm khóa học, ghi danh, theo dõi tiến độ và đánh giá.',
      role: 'Dự án nhóm · Lập trình viên Full-stack',
      contribution: 'Xây dựng REST API, xác thực, phân quyền theo vai trò và mô hình dữ liệu quan hệ; kiểm thử các luồng người dùng cốt lõi và triển khai ứng dụng để truy cập công khai.',
    },
  },
];
