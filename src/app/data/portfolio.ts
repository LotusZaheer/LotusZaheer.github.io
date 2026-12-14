/**
 * Contenido del portafolio.
 *
 * - Los textos visibles son claves de traducción: su texto vive en public/i18n/es.json y public/i18n/en.json.
 * - Las rutas de imágenes y CV son relativas a public/ (por ejemplo, media/projects/beatride-platform-1.png).
 * - Los proyectos se muestran en el orden de este archivo. Uno con featured: true ocupa todo el ancho.
 * - Los nombres de skills de un proyecto deben coincidir con los de skillCategories.
 */

export interface Link {
  name: string;
  nick: string;
  url: string;
  icon: string;
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Experience {
  company: string;
  company_url?: string;
  role_key: string;
  duration_key: string;
  location_key: string;
  description_key: string;
  bullets_keys: string[];
  stack: string[];
  is_current: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  company?: string;
  companyUrl?: string;
  images?: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  additional_info?: string;
  skills?: string[];
}

export const cvUrl: Record<string, string> = {
  es: 'cv/ESP_HV_Andres_Uribe_Garcia_2026.pdf',
  en: 'cv/ENG_HV_Andres_Uribe_Garcia_2026.pdf'
};

export const socialNetworks: Link[] = [
  {
    name: 'LinkedIn',
    nick: 'andresfuribeg',
    url: 'https://www.linkedin.com/in/andresfuribeg/',
    icon: 'media/social/linkedin.svg'
  },
  {
    name: 'GitHub',
    nick: 'LotusZaheer',
    url: 'https://github.com/LotusZaheer',
    icon: 'media/social/github.png'
  }
];

export const contactMethods: Link[] = [
  {
    name: 'LinkedIn',
    nick: 'andresfuribeg',
    url: 'https://www.linkedin.com/in/andresfuribeg/',
    icon: 'media/contact/linkedin.svg'
  },
  {
    name: 'Email',
    nick: 'andresfelipeuribe11@gmail.com',
    url: 'mailto:andresfelipeuribe11@gmail.com',
    icon: 'media/contact/email.svg'
  },
  {
    name: 'WhatsApp',
    nick: 'WhatsApp',
    url: 'https://wa.me/573016561380',
    icon: 'media/contact/whatsapp.svg'
  }
];

export const skillCategories: SkillCategory[] = [
  {
    name: 'skills.categories.architecture',
    skills: [
      { name: 'Domain-Driven Design' },
      { name: 'Hexagonal Architecture' },
      { name: 'Event-Driven Architecture' }
    ]
  },
  {
    name: 'skills.categories.languages',
    skills: [
      { name: 'C++', icon: 'media/skills/cpp.svg' },
      { name: 'JavaScript', icon: 'media/skills/javascript.png' },
      { name: 'Python', icon: 'media/skills/python.svg' },
      { name: 'TypeScript', icon: 'media/skills/typescript.svg' }
    ]
  },
  {
    name: 'skills.categories.ai',
    skills: [
      { name: 'Claude API', icon: 'media/skills/claude.png' },
      { name: 'MCP', icon: 'media/skills/mcp.svg' },
      { name: 'skills.items.aiAgents' },
      { name: 'skills.items.aiAssisted' }
    ]
  },
  {
    name: 'skills.categories.frameworks',
    skills: [
      { name: 'Angular', icon: 'media/skills/angular.svg' },
      { name: 'Hono', icon: 'media/skills/hono.svg' },
      { name: 'Next.js', icon: 'media/skills/nextjs.png' },
      { name: 'Node.js', icon: 'media/skills/nodejs.svg' },
      { name: 'React', icon: 'media/skills/react.png' }
    ]
  },
  {
    name: 'skills.categories.data',
    skills: [
      { name: 'Drizzle ORM', icon: 'media/skills/drizzle.png' },
      { name: 'PostgreSQL', icon: 'media/skills/postgresql.svg' },
      { name: 'RabbitMQ', icon: 'media/skills/rabbitmq.svg' }
    ]
  },
  {
    name: 'skills.categories.testing',
    skills: [
      { name: 'Grafana', icon: 'media/skills/grafana.svg' },
      { name: 'k6', icon: 'media/skills/k6.svg' },
      { name: 'Loki', icon: 'media/skills/loki.png' },
      { name: 'Prometheus', icon: 'media/skills/prometheus.svg' },
      { name: 'Stryker', icon: 'media/skills/stryker.svg' },
      { name: 'Vitest', icon: 'media/skills/vitest.svg' }
    ]
  },
  {
    name: 'skills.categories.markup',
    skills: [
      { name: 'CSS', icon: 'media/skills/css.webp' },
      { name: 'HTML', icon: 'media/skills/html.png' },
      { name: 'SCSS', icon: 'media/skills/scss.png' },
      { name: 'Tailwind CSS', icon: 'media/skills/tailwind.svg' }
    ]
  },
  {
    name: 'skills.categories.libraries',
    skills: [
      { name: 'GeoPandas', icon: 'media/skills/geopandas.webp' },
      { name: 'Numpy', icon: 'media/skills/numpy.svg' },
      { name: 'OR-Tools', icon: 'media/skills/or-tools.png' },
      { name: 'Pandas', icon: 'media/skills/pandas.svg' },
      { name: 'Pyomo', icon: 'media/skills/pyomo.png' },
      { name: 'RxJS', icon: 'media/skills/rxjs.png' },
      { name: 'Scipy', icon: 'media/skills/scipy.svg' }
    ]
  },
  {
    name: 'skills.categories.platforms',
    skills: [
      { name: 'AWS', icon: 'media/skills/aws.png' },
      { name: 'Docker', icon: 'media/skills/docker.png' },
      { name: 'GitHub Actions', icon: 'media/skills/github-actions.png' }
    ]
  },
  {
    name: 'skills.categories.apis',
    skills: [
      { name: 'Google Maps', icon: 'media/skills/google-maps.svg' },
      { name: 'OpenStreetMap', icon: 'media/skills/openstreetmap.svg' }
    ]
  },
  {
    name: 'skills.categories.tools',
    skills: [
      { name: 'i18n' },
      { name: 'Vite', icon: 'media/skills/vite.png' }
    ]
  }
];

export const experiences: Experience[] = [
  {
    company: 'Inerxia',
    company_url: 'https://www.inerxia.ai/',
    role_key: 'experience.items.inerxia.role',
    duration_key: 'experience.items.inerxia.duration',
    location_key: 'experience.items.inerxia.location',
    description_key: 'experience.items.inerxia.description',
    bullets_keys: [
      'experience.items.inerxia.bullet1',
      'experience.items.inerxia.bullet2',
      'experience.items.inerxia.bullet3',
      'experience.items.inerxia.bullet4'
    ],
    stack: ['TypeScript', 'Node.js', 'Hono', 'PostgreSQL', 'Drizzle ORM', 'RabbitMQ', 'Next.js', 'AWS', 'Claude API', 'Grafana'],
    is_current: true
  },
  {
    company: 'OrusXpert SAS',
    role_key: 'experience.items.orusxpert.role',
    duration_key: 'experience.items.orusxpert.duration',
    location_key: 'experience.items.orusxpert.location',
    description_key: 'experience.items.orusxpert.description',
    bullets_keys: [
      'experience.items.orusxpert.bullet1',
      'experience.items.orusxpert.bullet2',
      'experience.items.orusxpert.bullet3',
      'experience.items.orusxpert.bullet4'
    ],
    stack: ['Angular', 'Python', 'C++', 'GeoPandas', 'SciPy', 'React', 'Docker'],
    is_current: false
  }
];

export const projects: Project[] = [
  {
    id: 'inerxiaPlatform',
    title: 'projects.items.inerxiaPlatform.title',
    description: 'projects.items.inerxiaPlatform.description',
    role: 'projects.items.inerxiaPlatform.role',
    company: 'Inerxia',
    companyUrl: 'https://www.inerxia.ai/',
    images: [
      'media/projects/inerxia-site-1.webp',
      'media/projects/inerxia-help-center-1.webp',
      'media/projects/inerxia-architecture.svg'
    ],
    liveUrl: 'https://www.inerxia.ai/',
    featured: true,
    additional_info: 'projects.items.inerxiaPlatform.details',
    skills: [
      'TypeScript',
      'Node.js',
      'Hono',
      'Next.js',
      'Tailwind CSS',
      'PostgreSQL',
      'Drizzle ORM',
      'RabbitMQ',
      'AWS',
      'Claude API',
      'MCP',
      'Grafana',
      'Vitest',
      'Stryker',
      'k6',
      'Domain-Driven Design',
      'Hexagonal Architecture',
      'Event-Driven Architecture'
    ]
  },
  {
    id: 'beatridePlatform',
    title: 'projects.items.beatridePlatform.title',
    description: 'projects.items.beatridePlatform.description',
    role: 'projects.items.beatridePlatform.role',
    company: 'OrusXpert',
    companyUrl: 'https://orusxpert.co/home',
    images: ['media/projects/beatride-platform-1.png', 'media/projects/beatride-landing-1.jpeg'],
    liveUrl: 'https://platform.beatride.co/',
    featured: true,
    additional_info: 'projects.items.beatridePlatform.details',
    skills: [
      'Python',
      'C++',
      'TypeScript',
      'JavaScript',
      'Angular',
      'React',
      'HTML',
      'SCSS',
      'RxJS',
      'Numpy',
      'Pandas',
      'GeoPandas',
      'Scipy',
      'Pyomo',
      'OR-Tools',
      'Docker',
      'Google Maps',
      'OpenStreetMap'
    ]
  }
];
