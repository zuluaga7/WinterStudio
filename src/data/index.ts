export const NAV_LINKS = [
  { label: 'Sobre mí', href: '#about' },
  { label: 'Proyectos', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contacto', href: '#contact' },
]

export const PROJECTS = [
  {
    id: 1,
    title: 'Multi-Store E-Commerce',
    description:
      'Plataforma e-commerce multi-tienda con gestión centralizada de inventario, pagos y pedidos. Arquitectura serverless desplegada en Cloudflare Pages con backend en FastAPI.',
    tags: ['FastAPI', 'Python', 'Cloudflare Pages', 'React', 'PostgreSQL', 'Stripe'],
    liveUrl: '#',
    repoUrl: '#',
    featured: true,
    color: 'purple',
  },
  {
    id: 2,
    title: 'API Gateway Service',
    description:
      'Servicio de API Gateway con autenticación JWT, rate limiting y documentación automática. Desplegado en contenedores Docker con CI/CD integrado.',
    tags: ['FastAPI', 'Docker', 'Redis', 'JWT', 'OpenAPI'],
    liveUrl: '#',
    repoUrl: '#',
    featured: false,
    color: 'cyan',
  },
  {
    id: 3,
    title: 'Dashboard Analytics',
    description:
      'Panel de control con métricas en tiempo real, reportes exportables y visualizaciones interactivas de datos de ventas y usuarios.',
    tags: ['React', 'TypeScript', 'Recharts', 'TailwindCSS', 'FastAPI'],
    liveUrl: '#',
    repoUrl: '#',
    featured: false,
    color: 'purple',
  },
]

export const SKILLS = [
  {
    category: 'Backend',
    items: [
      { name: 'Python', level: 90 },
      { name: 'FastAPI', level: 88 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'Redis', level: 75 },
      { name: 'Docker', level: 78 },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 82 },
      { name: 'TailwindCSS', level: 90 },
      { name: 'Next.js', level: 75 },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'Cloudflare', level: 80 },
      { name: 'GitHub Actions', level: 78 },
      { name: 'Linux', level: 82 },
      { name: 'REST APIs', level: 92 },
    ],
  },
]

export const SOCIAL_LINKS = {
  github: 'https://github.com/zuluaga7',
  linkedin: 'https://linkedin.com/in/',
  email: 'mateozulu2122@gmail.com',
}
