export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  topics: string[];
  duration: string;
  format: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  tags: string[];
  date: string;
  readTime: number;
}

export interface Talk {
  id: string;
  title: string;
  description: string;
  audience: string;
  icon: string;
}

export const courses: Course[] = [
  {
    id: "1",
    title: "Marketing Digital com IA: Da Estratégia à Execução",
    category: "Marketing & IA",
    description: "Domine as estratégias de marketing digital potencializadas por inteligência artificial para alcançar resultados extraordinários.",
    topics: [
      "Fundamentos de Marketing Digital e IA",
      "Automação de campanhas com IA",
      "Personalização em escala",
      "Análise preditiva e tomada de decisão",
      "Ferramentas de IA para marketing",
      "Casos práticos e implementação"
    ],
    duration: "40 horas",
    format: "Online ao vivo"
  },
  {
    id: "2",
    title: "ChatGPT e IA Generativa para Marketing",
    category: "IA Generativa",
    description: "Aprenda a utilizar ChatGPT e outras ferramentas de IA generativa para criar conteúdo, campanhas e estratégias inovadoras.",
    topics: [
      "Introdução à IA Generativa",
      "Prompt engineering para marketing",
      "Criação de conteúdo com IA",
      "Automação de copy e criativos",
      "Ética e boas práticas",
      "Integração com ferramentas de marketing"
    ],
    duration: "24 horas",
    format: "Online gravado + mentoria"
  },
  {
    id: "3",
    title: "Automação de Marketing e CRM Inteligente",
    category: "Automação",
    description: "Construa jornadas automatizadas e personalizadas usando CRM inteligente e ferramentas de automação de marketing.",
    topics: [
      "Fundamentos de automação de marketing",
      "CRM e gestão de leads",
      "Segmentação avançada com IA",
      "Email marketing automatizado",
      "Lead scoring e nutrição",
      "Integração de ferramentas"
    ],
    duration: "32 horas",
    format: "Híbrido"
  },
  {
    id: "4",
    title: "Analytics e Decisões Data-Driven",
    category: "Analytics",
    description: "Transforme dados em insights acionáveis e tome decisões baseadas em evidências para otimizar suas estratégias de marketing.",
    topics: [
      "Google Analytics 4 avançado",
      "Dashboards e visualização de dados",
      "Attribution modeling",
      "Análise de ROI e métricas",
      "Business intelligence para marketing",
      "Machine learning aplicado a analytics"
    ],
    duration: "36 horas",
    format: "Online ao vivo"
  }
];

export const articles: Article[] = [
  {
    id: "1",
    title: "Como a IA está Revolucionando o Marketing de Conteúdo",
    slug: "ia-revolucionando-marketing-conteudo",
    excerpt: "Descubra como a inteligência artificial está transformando a criação, distribuição e otimização de conteúdo no marketing digital.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop",
    tags: ["IA", "Marketing de Conteúdo"],
    date: "15 de Janeiro, 2025",
    readTime: 8
  },
  {
    id: "2",
    title: "10 Ferramentas de IA que Todo Profissional de Marketing Deveria Conhecer",
    slug: "10-ferramentas-ia-marketing",
    excerpt: "Uma lista completa das ferramentas de IA mais essenciais para profissionais de marketing que desejam se manter competitivos.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop",
    tags: ["Ferramentas", "IA"],
    date: "10 de Janeiro, 2025",
    readTime: 12
  },
  {
    id: "3",
    title: "ROI em Marketing Digital: Métricas que Realmente Importam",
    slug: "roi-marketing-digital-metricas",
    excerpt: "Entenda quais métricas realmente refletem o sucesso das suas campanhas e como calcular o retorno sobre investimento de forma precisa.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
    tags: ["Estratégia", "Analytics"],
    date: "5 de Janeiro, 2025",
    readTime: 10
  },
  {
    id: "4",
    title: "Automação de Email Marketing com ChatGPT",
    slug: "automacao-email-marketing-chatgpt",
    excerpt: "Aprenda a usar o ChatGPT para criar sequências de email personalizadas e automatizadas que convertem.",
    image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=800&auto=format&fit=crop",
    tags: ["IA", "Email Marketing"],
    date: "28 de Dezembro, 2024",
    readTime: 7
  },
  {
    id: "5",
    title: "O Papel do Profissional de Marketing na Era da IA",
    slug: "profissional-marketing-era-ia",
    excerpt: "Como os profissionais de marketing precisam evoluir suas habilidades para prosperar em um mundo cada vez mais automatizado.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop",
    tags: ["Tendências", "Carreira"],
    date: "20 de Dezembro, 2024",
    readTime: 9
  },
  {
    id: "6",
    title: "Ética e IA: Considerações para Profissionais de Marketing",
    slug: "etica-ia-marketing",
    excerpt: "Explore os dilemas éticos do uso de IA no marketing e como criar estratégias responsáveis e transparentes.",
    image: "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&auto=format&fit=crop",
    tags: ["Ética", "IA"],
    date: "15 de Dezembro, 2024",
    readTime: 11
  }
];

export const talks: Talk[] = [
  {
    id: "1",
    title: "O Futuro do Marketing na Era da IA",
    description: "Uma visão abrangente sobre como a inteligência artificial está moldando o futuro do marketing e quais habilidades serão essenciais.",
    audience: "Executivos, gestores de marketing e profissionais de TI",
    icon: "Sparkles"
  },
  {
    id: "2",
    title: "Transformação Digital: Do Conceito à Prática",
    description: "Estratégias práticas para implementar a transformação digital em sua organização com foco em resultados mensuráveis.",
    audience: "C-Level, gerentes de projeto e líderes de transformação",
    icon: "Zap"
  },
  {
    id: "3",
    title: "IA Generativa: Oportunidades para Negócios",
    description: "Descubra as oportunidades práticas de aplicação de IA generativa para impulsionar inovação e eficiência nos negócios.",
    audience: "Empreendedores, gestores e profissionais de inovação",
    icon: "Brain"
  },
  {
    id: "4",
    title: "Marketing Data-Driven e ROI",
    description: "Como construir uma cultura de marketing orientada por dados e demonstrar o valor real das suas iniciativas.",
    audience: "Equipes de marketing e analytics",
    icon: "BarChart"
  },
  {
    id: "5",
    title: "Automação Inteligente de Processos",
    description: "Aprenda a identificar oportunidades de automação e implementar soluções inteligentes que otimizam operações.",
    audience: "Gestores de operações e processos",
    icon: "Cog"
  },
  {
    id: "6",
    title: "Estratégias de Growth com IA",
    description: "Técnicas avançadas de growth hacking potencializadas por inteligência artificial para escalar seu negócio rapidamente.",
    audience: "Startups, PMEs e equipes de growth",
    icon: "TrendingUp"
  }
];
