export const locales = ["ru", "en"] as const;
export type Locale = (typeof locales)[number];

export interface ProjectLink {
  href: string;
  label: string;
}

export interface Project {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  status?: string;
  /** Первая ссылка — основная: по ней открывается вся карточка. */
  links?: ProjectLink[];
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    projects: string;
    experience: string;
    skills: string;
    about: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    role: string;
    specialty: string[];
    tagline: string;
    cta: string;
    ctaSecondary: string;
    available: string;
    portraitAlt: string;
  };
  facts: string[];
  projects: { title: string; subtitle: string; items: Project[] };
  experience: {
    title: string;
    items: {
      role: string;
      org: string;
      period: string;
      location: string;
      points: string[];
    }[];
  };
  skills: { title: string; groups: { label: string; items: string[] }[] };
  about: { title: string; paragraphs: string[] };
  education: {
    title: string;
    school: string;
    degree: string;
    period: string;
    note: string;
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    emailLabel: string;
    github: string;
    githubLabel: string;
    telegram: string;
    telegramLabel: string;
    phone: string;
    phoneLabel: string;
  };
  footer: string;
}

const email = "tverkgvorov@gmail.com";
const github = "https://github.com/t-kobes";
const telegram = "https://t.me/singersh";
const phone = "+7 705 965 6076";

const tabysBot = "https://t.me/TabysApp_bot";
const tabysCode = "https://github.com/t-kobes/TabysApp-Saas";
const tabysMiniAppCode = "https://github.com/t-kobes/tabys-miniapp";
const careerVerseApp = "https://careerverse-web-tau.vercel.app";
const careerVerseCode = "https://github.com/t-kobes/CareerVerse";
const cityPulseApp = "https://city-pulseai.vercel.app";
const cityPulseCode = "https://github.com/t-kobes/citypulse-ai";
const snowSchoolApp = "https://snow-school-almaty.vercel.app";
const snowSchoolCode = "https://github.com/t-kobes/snow-school";
const almatyTravelApp = "https://almaty-travel-redesign.vercel.app";
const almatyTravelCode = "https://github.com/t-kobes/almaty-travel";

export const content: Record<Locale, Content> = {
  ru: {
    meta: {
      title: "Тамерлан Кобес — full-stack разработчик",
      description:
        "Full-stack разработчик на TypeScript из Казахстана. Строю продукты для селлеров маркетплейсов и образовательные платформы: Табыс, CareerVerse, CityPulse AI, KazTeenCommunity.",
    },
    nav: {
      projects: "Проекты",
      experience: "Опыт",
      skills: "Стек",
      about: "Обо мне",
      contact: "Контакты",
    },
    hero: {
      greeting: "Привет, я",
      name: "Тамерлан Кобес",
      role: "Full-stack разработчик",
      specialty: ["TypeScript", "Node.js · NestJS", "PostgreSQL", "React · Next.js"],
      tagline:
        "Сильная сторона — бэкенд на TypeScript и Node.js: архитектура API, схемы баз данных, авторизация и интеграции внешних сервисов. Делаю продукты полного цикла: serverless-бэкенды, Telegram Mini Apps и AI-интеграции.",
      cta: "Смотреть проекты",
      ctaSecondary: "Написать мне",
      available: "Открыт к стажировкам",
      portraitAlt: "Тамерлан Кобес, full-stack разработчик",
    },
    facts: [
      "Табыс — собственный B2B-продукт, запущен и работает",
      "CTO платформы KazTeenCommunity",
      "4 хакатона, лучший результат — DC HACK 2026: топ-3 из 50, соло",
      "Волонтёр UNICEF Kazakhstan",
    ],
    projects: {
      title: "Проекты",
      subtitle:
        "Не учебные задачи — работающие системы с пользователями, данными и деплоем в продакшен. Нажмите на карточку, чтобы открыть проект.",
      items: [
        {
          name: "Табыс",
          tagline: "B2B-платформа для продавцов Kaspi и Wildberries",
          status: "Работает в проде",
          description:
            "Telegram Mini App и бот, которые помогают селлерам находить прибыльные ниши, отслеживать цены конкурентов, считать маржу и генерировать SEO-карточки на русском и казахском. Запущен: радары ниш и цен, юнит-экономика, кабинет продавца.",
          highlights: [
            "Serverless-архитектура на Supabase Edge Functions — без постоянного сервера",
            "Авторизация: HMAC-проверка Telegram initData → JWT → Row Level Security",
            "Ежедневные сборщики рыночных данных по расписанию и алерты о ценах в Telegram",
            "Двуязычная генерация SEO-контента через Gemini",
          ],
          stack: [
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "Edge Functions",
            "Telegram Mini Apps",
            "React 19",
            "Gemini API",
          ],
          links: [
            { href: tabysBot, label: "Открыть в Telegram" },
            { href: tabysCode, label: "Код бэкенда" },
            { href: tabysMiniAppCode, label: "Код Mini App" },
          ],
        },
        {
          name: "CareerVerse",
          tagline: "Профориентация для школьников Казахстана · CTO",
          status: "Живое демо",
          description:
            "Разговор с ИИ вместо теста с вариантами ответов: каждый следующий вопрос строится на предыдущем ответе, а на выходе — профессии из каталога на 102 позиции, зарплаты и спрос по РК. Как CTO вёл архитектуру и технические решения, первую версию бэкенда написал сам.",
          highlights: [
            "Бэкенд на NestJS и Prisma: начисление наград защищено от race conditions интерактивными транзакциями",
            "Дашборд без N+1 — единый агрегирующий запрос",
            "Соответствие закону РК об ИИ: согласие перед тестом, маркировка сгенерированного контента, никаких контактов подростков",
          ],
          stack: ["NestJS", "Prisma", "PostgreSQL", "Supabase", "Next.js", "Vercel"],
          links: [
            { href: careerVerseApp, label: "Открыть демо" },
            { href: careerVerseCode, label: "Код на GitHub" },
          ],
        },
        {
          name: "Snow School и Kazakhstan Travel",
          tagline: "Два сайта для реального заказчика за один день",
          status: "Топ-3 из 50 · DC HACK 2026",
          description:
            "Финалист и топ-3 из 50 участников — заказчик отдельно отметил работу. Соло сделал обе задачи хакатона для туркомпании Kazakhstan Travel и её школы сноуборда; оба сайта в продакшене: запись на уроки с AI-подбором и редизайн сайта туров на двух языках.",
          highlights: [
            "Запись в 3 шага с живым ски-пассом: цена по прайсу школы, QR-код в WhatsApp, заявки в Supabase с RLS и панель школы со статусами",
            "AI-подбор урока на Gemini: структурированный ответ, параллельные модели и запасной подбор по правилам — цену AI не выдумает",
            "Сайт туров RU/EN с автоопределением языка, SVG-схема маршрутов и конструктор поездки с готовой заявкой в WhatsApp",
          ],
          stack: ["Next.js 16", "TypeScript", "Supabase", "Gemini API", "Tailwind CSS", "Vercel"],
          links: [
            { href: snowSchoolApp, label: "Открыть Snow School" },
            { href: almatyTravelApp, label: "Kazakhstan Travel" },
            { href: snowSchoolCode, label: "Код Snow School" },
            { href: almatyTravelCode, label: "Код Kazakhstan Travel" },
          ],
        },
        {
          name: "CityPulse AI",
          tagline: "Ситуационный центр качества воздуха Алматы",
          status: "Первый хакатон → продукт",
          description:
            "Начинался на моём первом хакатоне — AITK 2026, 72 команды: всё делал один, на старом ноутбуке и без платных подписок на нейросети. Через полгода пересобрал с нуля: реальные станции Казгидромета и AirKaz по восьми районам, инциденты, разбор причин смога и поручения городским службам.",
          highlights: [
            "Сбор данных каждые 10 минут через pg_cron: станции привязываются к районам по границам OpenStreetMap",
            "Инциденты с гистерезисом, прогнозное предупреждение о смоге и учения для отработки действий",
            "Разбор причин по погоде — штиль, инверсия, слой перемешивания; ИИ отвечает по схеме, есть запасные правила",
          ],
          stack: ["Next.js 16", "TypeScript", "Supabase", "MapLibre", "Gemini API", "Vercel"],
          links: [
            { href: cityPulseApp, label: "Открыть CityPulse" },
            { href: cityPulseCode, label: "Код на GitHub" },
          ],
        },
        {
          name: "KazTeenCommunity",
          tagline: "Платформа профориентации для подростков Казахстана · CTO",
          status: "CTO",
          description:
            "Подбор университетов и хобби, дневник поступления, база вузов и грантов, ИИ-анализ профиля. Отвечаю за техническую часть платформы как CTO.",
          highlights: [
            "ИИ-инструменты: профориентация, подбор вуза и хобби",
            "Supabase Auth и Edge Functions, обращения в поддержку через email и Telegram",
            "Интерфейс на shadcn/ui с TanStack Query и Framer Motion",
          ],
          stack: [
            "React 18",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "shadcn/ui",
            "Supabase",
          ],
        },
      ],
    },
    experience: {
      title: "Опыт",
      items: [
        {
          role: "IT-специалист по интеграции (Integration Junior Specialist)",
          org: "Digital College (KZ)",
          period: "май 2026 — н. в.",
          location: "Алматы",
          points: [
            "Поддержка и интеграция IT-инфраструктуры колледжа в связке с ведущим системным инженером",
            "Развёртывание и настройка ПО, диагностика оборудования, конфигурация локальной сети",
            "Администрирование Windows и Linux, автоматизация рутинных задач обслуживания",
          ],
        },
        {
          role: "Специалист международного отдела",
          org: "Digital College · KazGASA",
          period: "сентябрь 2025 — февраль 2026",
          location: "Алматы",
          points: [
            "Развитие партнёрств с зарубежными университетами, подготовка меморандумов о сотрудничестве",
            "Сопровождение программ академической мобильности и приёма иностранных студентов",
            "Официальная переписка, перевод документов, аналитические отчёты для руководства",
          ],
        },
      ],
    },
    skills: {
      title: "Стек",
      groups: [
        { label: "Языки", items: ["TypeScript", "JavaScript", "SQL"] },
        {
          label: "Frontend",
          items: ["React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui"],
        },
        {
          label: "Backend",
          items: [
            "Supabase",
            "PostgreSQL",
            "NestJS",
            "Prisma",
            "Edge Functions",
            "Node.js",
          ],
        },
        {
          label: "Инструменты",
          items: ["Telegram Bot API", "Gemini API", "n8n", "Docker", "Git", "Vercel"],
        },
      ],
    },
    about: {
      title: "Обо мне",
      paragraphs: [
        "Студент Digital College и разработчик из Казахстана. Параллельно с учёбой строю и запускаю настоящие продукты: с базами данных, авторизацией, платёжной логикой и живыми пользователями — а не учебные примеры.",
        "Мне важно, как система устроена под капотом: защита бизнес-логики от гонок, безопасность на уровне базы данных, архитектура без лишних затрат. Помимо кода — опыт роли CTO в командном проекте и волонтёрство в UNICEF Kazakhstan. Открыт к стажировкам и интересным задачам.",
      ],
    },
    education: {
      title: "Образование",
      school: "Digital College Almaty",
      degree: "Software Engineering",
      period: "2024 — 2028",
      note: "2-й курс · повышенная стипендия",
    },
    contact: {
      title: "Контакты",
      subtitle: "Открыт к предложениям о стажировке и работе.",
      email,
      emailLabel: "Почта",
      github,
      githubLabel: "GitHub",
      telegram,
      telegramLabel: "Telegram · @singersh",
      phone,
      phoneLabel: "Телефон",
    },
    footer: "Тамерлан Кобес",
  },
  en: {
    meta: {
      title: "Tamerlan Kobes — full-stack developer",
      description:
        "TypeScript full-stack developer from Kazakhstan. Building products for marketplace sellers and education platforms: Tabys, CareerVerse, CityPulse AI, KazTeenCommunity.",
    },
    nav: {
      projects: "Projects",
      experience: "Experience",
      skills: "Stack",
      about: "About",
      contact: "Contact",
    },
    hero: {
      greeting: "Hi, I'm",
      name: "Tamerlan Kobes",
      role: "Full-stack developer",
      specialty: ["TypeScript", "Node.js · NestJS", "PostgreSQL", "React · Next.js"],
      tagline:
        "My strength is the backend — TypeScript and Node.js: API architecture, database schemas, auth and third-party integrations. I build products end to end: serverless backends, Telegram Mini Apps and AI integrations.",
      cta: "View projects",
      ctaSecondary: "Get in touch",
      available: "Open to internships",
      portraitAlt: "Tamerlan Kobes, full-stack developer",
    },
    facts: [
      "Tabys — my own B2B product, launched and running",
      "CTO of the KazTeenCommunity platform",
      "4 hackathons, best result — DC HACK 2026: top 3 of 50, solo",
      "UNICEF Kazakhstan volunteer",
    ],
    projects: {
      title: "Projects",
      subtitle:
        "Not coursework — working systems with users, data and production deployments. Click a card to open the project.",
      items: [
        {
          name: "Tabys",
          tagline: "B2B platform for Kaspi and Wildberries sellers",
          status: "Live in production",
          description:
            "A Telegram Mini App and bot that help marketplace sellers find profitable niches, track competitor prices, calculate margins and generate SEO listings in Russian and Kazakh. Live: niche and price radars, unit economics, seller dashboard.",
          highlights: [
            "Serverless architecture on Supabase Edge Functions — no always-on server",
            "Auth: HMAC verification of Telegram initData → JWT → Row Level Security",
            "Scheduled daily market-data collectors and price alerts in Telegram",
            "Bilingual SEO content generation with Gemini",
          ],
          stack: [
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "Edge Functions",
            "Telegram Mini Apps",
            "React 19",
            "Gemini API",
          ],
          links: [
            { href: tabysBot, label: "Open in Telegram" },
            { href: tabysCode, label: "Backend code" },
            { href: tabysMiniAppCode, label: "Mini App code" },
          ],
        },
        {
          name: "CareerVerse",
          tagline: "Career guidance for school students in Kazakhstan · CTO",
          status: "Live demo",
          description:
            "A conversation with AI instead of a multiple-choice test: each question builds on the previous answer, and the result is a set of professions from a 102-item catalogue with salaries and demand in Kazakhstan. As CTO I led the architecture and technical decisions and wrote the first version of the backend myself.",
          highlights: [
            "NestJS and Prisma backend: reward accrual protected from race conditions with interactive transactions",
            "N+1-free dashboard via a single aggregated query",
            "Compliant with Kazakhstan's AI law: consent before the test, labelling of generated content, no contact data collected from teenagers",
          ],
          stack: ["NestJS", "Prisma", "PostgreSQL", "Supabase", "Next.js", "Vercel"],
          links: [
            { href: careerVerseApp, label: "Open the demo" },
            { href: careerVerseCode, label: "Code on GitHub" },
          ],
        },
        {
          name: "Snow School & Kazakhstan Travel",
          tagline: "Two websites for a real client in one day",
          status: "Top 3 of 50 · DC HACK 2026",
          description:
            "Finalist and top 3 of 50 participants — the client singled out my work. Solo, I built both hackathon tasks for the Kazakhstan Travel tour company and its snowboard school; both sites are in production: lesson booking with an AI picker and a bilingual redesign of the tours website.",
          highlights: [
            "3-step booking with a live ski pass: prices from the school's price list, a QR code to WhatsApp, bookings in Supabase with RLS and a status-based admin panel",
            "AI lesson picker on Gemini: structured output, parallel models and a rule-based fallback — the AI can't make up a price",
            "RU/EN tours site with automatic language detection, an SVG route map and a trip builder that sends a ready request to WhatsApp",
          ],
          stack: ["Next.js 16", "TypeScript", "Supabase", "Gemini API", "Tailwind CSS", "Vercel"],
          links: [
            { href: snowSchoolApp, label: "Open Snow School" },
            { href: almatyTravelApp, label: "Kazakhstan Travel" },
            { href: snowSchoolCode, label: "Snow School code" },
            { href: almatyTravelCode, label: "Kazakhstan Travel code" },
          ],
        },
        {
          name: "CityPulse AI",
          tagline: "Air-quality situation room for Almaty",
          status: "First hackathon → product",
          description:
            "Started at my first hackathon — AITK 2026, 72 teams — where I did everything myself, on an old laptop and without any paid AI subscriptions. Six months later I rebuilt it from scratch: real Kazhydromet and AirKaz stations across eight districts, incidents, smog cause analysis and assignments to city services.",
          highlights: [
            "Data collected every 10 minutes via pg_cron; stations are mapped to districts by OpenStreetMap boundaries",
            "Incidents with hysteresis, a smog forecast warning and drills to rehearse the response",
            "Weather-based cause analysis — calm, inversion, mixing height; the AI answers to a schema, with a rule-based fallback",
          ],
          stack: ["Next.js 16", "TypeScript", "Supabase", "MapLibre", "Gemini API", "Vercel"],
          links: [
            { href: cityPulseApp, label: "Open CityPulse" },
            { href: cityPulseCode, label: "Code on GitHub" },
          ],
        },
        {
          name: "KazTeenCommunity",
          tagline: "Career guidance platform for teenagers in Kazakhstan · CTO",
          status: "CTO",
          description:
            "University and hobby matching, an admission diary, a database of universities and grants, AI profile analysis. I own the technical side of the platform as CTO.",
          highlights: [
            "AI tools: career guidance, university and hobby matching",
            "Supabase Auth and Edge Functions, support requests via email and Telegram",
            "UI built with shadcn/ui, TanStack Query and Framer Motion",
          ],
          stack: [
            "React 18",
            "TypeScript",
            "Vite",
            "Tailwind CSS",
            "shadcn/ui",
            "Supabase",
          ],
        },
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          role: "Integration Junior Specialist",
          org: "Digital College (KZ)",
          period: "May 2026 — present",
          location: "Almaty",
          points: [
            "Maintain and integrate the college's IT infrastructure alongside the Lead Systems Engineer",
            "Deploy and configure software, troubleshoot hardware, set up the local network",
            "Administer Windows and Linux, automate routine maintenance tasks",
          ],
        },
        {
          role: "International Relations Officer",
          org: "Digital College · KazGASA",
          period: "September 2025 — February 2026",
          location: "Almaty",
          points: [
            "Developed partnerships with international universities, drafted Memorandums of Understanding",
            "Supported academic mobility programs and international student admissions",
            "Official correspondence, document translation, analytical reports for senior leadership",
          ],
        },
      ],
    },
    skills: {
      title: "Stack",
      groups: [
        { label: "Languages", items: ["TypeScript", "JavaScript", "SQL"] },
        {
          label: "Frontend",
          items: ["React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui"],
        },
        {
          label: "Backend",
          items: [
            "Supabase",
            "PostgreSQL",
            "NestJS",
            "Prisma",
            "Edge Functions",
            "Node.js",
          ],
        },
        {
          label: "Tools",
          items: ["Telegram Bot API", "Gemini API", "n8n", "Docker", "Git", "Vercel"],
        },
      ],
    },
    about: {
      title: "About",
      paragraphs: [
        "A Digital College student and developer from Kazakhstan. Alongside my studies I build and ship real products — with databases, auth, payment logic and live users, not textbook exercises.",
        "I care about how a system works under the hood: protecting business logic from race conditions, database-level security, architecture without unnecessary overhead. Beyond code — experience as CTO on a team project and volunteering with UNICEF Kazakhstan. Open to internships and interesting challenges.",
      ],
    },
    education: {
      title: "Education",
      school: "Digital College Almaty",
      degree: "Software Engineering",
      period: "2024 — 2028",
      note: "2nd year · merit scholarship",
    },
    contact: {
      title: "Contact",
      subtitle: "Open to internship and job opportunities.",
      email,
      emailLabel: "Email",
      github,
      githubLabel: "GitHub",
      telegram,
      telegramLabel: "Telegram · @singersh",
      phone,
      phoneLabel: "Phone",
    },
    footer: "Tamerlan Kobes",
  },
};
