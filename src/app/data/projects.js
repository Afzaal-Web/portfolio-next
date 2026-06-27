export const projects = [
  {
    id: 'eliteny',
    title: 'EliteNY.com',
    category: 'WordPress Development',
    description:
      'Developed and maintained a large-scale limousine and transportation website using a custom WordPress theme with advanced business functionality.',
    technologies: ['WordPress', 'PHP', 'JavaScript', 'MySQL'],
    filterTags: ['wordpress', 'dashboard'],
    featured: true,
  },
  {
    id: 'soundviewtech',
    title: 'SoundViewTech.com',
    category: 'Web Development',
    description:
      'Corporate technology company website developed using Next.js with a modern UI and optimized performance.',
    technologies: ['Next.js', 'React', 'JavaScript', 'Bootstrap'],
    filterTags: ['react', 'nextjs'],
    featured: true,
  },
  {
    id: 'blink-ride',
    title: 'Ride Hailing App (Blink Ride)',
    category: 'UI/UX Design',
    description:
      'Designed a complete ride-hailing application in Figma from wireframes to final UI design and complete workflow mapping.',
    technologies: ['Figma', 'UX Design', 'Wireframing', 'Prototyping'],
    filterTags: ['uiux'],
    featured: true,
  },
  {
    id: 'flight-view',
    title: 'Flight View Dashboard',
    category: 'Dashboard',
    description:
      'Flight monitoring dashboard displaying airline and flight information through API integrations.',
    technologies: ['Next.js', 'React', 'REST APIs'],
    filterTags: ['react', 'nextjs', 'dashboard', 'api'],
    featured: true,
  },
  {
    id: 'db-logs',
    title: 'Database Logs Viewer',
    category: 'Dashboard',
    description:
      'Modern platform for monitoring API requests, responses, and database logs.',
    technologies: ['Next.js', 'MySQL', 'REST APIs'],
    filterTags: ['dashboard', 'api', 'mysql'],
    featured: true,
  },
  {
    id: 'property-agent',
    title: 'Property Agent Manager',
    category: 'WordPress Development',
    description:
      'Custom WordPress plugin enabling dynamic agent-based content personalization using URL parameters.',
    technologies: ['WordPress', 'PHP', 'JavaScript', 'Elementor'],
    filterTags: ['wordpress'],
    featured: true,
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    category: 'Personal Project',
    description:
      'Personal portfolio website showcasing professional experience, projects, services, and technical expertise.',
    technologies: ['React', 'Bootstrap', 'Framer Motion'],
    filterTags: ['react'],
    featured: true,
  },
];

export const projectFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'wordpress', label: 'WordPress' },
  { id: 'react', label: 'React' },
  { id: 'nextjs', label: 'Next.js' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'api', label: 'API Integration' },
  { id: 'mysql', label: 'MySQL' },
];
