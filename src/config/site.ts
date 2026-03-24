export const siteConfig = {
  name: 'Your Name',
  title: 'Your Name | Builder, Thinker, Writer',
  description:
    'A personal corner of the internet for who I am, what I build, what I have achieved, and what I am thinking about now.',
  email: 'hello@yourdomain.com',
  baseUrl: (import.meta.env.PUBLIC_SITE_URL || 'https://website.reyncorp.xyz').replace(/\/$/, ''),
  socials: [
    { label: 'GitHub', href: 'https://github.com/your-handle' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
    { label: 'X', href: 'https://x.com/your-handle' },
  ],
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Writings', href: '/writings' },
  ],
} as const;

export const nowItems = [
  'Designing AI-native products with intentional UX.',
  'Writing about systems, taste, and long-term thinking.',
  'Experimenting with creative coding and narrative interfaces.',
];

export const achievements = [
  { title: 'Shipped 12+ production systems', context: 'Across product, infra, and automation.' },
  { title: 'Built teams and tooling', context: 'From zero-to-one prototypes to scalable workflows.' },
  { title: 'Documented public thinking', context: 'Regular essays, notes, and technical breakdowns.' },
];
