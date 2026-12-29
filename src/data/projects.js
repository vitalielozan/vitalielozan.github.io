export const PROJECTS = [
  {
    title: 'Quiz App',
    id: 'quiz-app',
    category: 'Applications',
    focus: 'Quiz flow & scoring',
    image: new URL('../assets/projects/quiz-app.jpeg', import.meta.url).href,
    description:
      'Interactive quiz experience built with React. Features smooth progression, instant scoring, and responsive layouts while exercising clean component-driven state management.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'],
    demoUrl: 'https://quiz-app-react-js-beta.vercel.app/',
    githubUrl: 'https://github.com/vitalielozan/Quiz-App-ReactJS',
  },
  {
    title: 'Movie App',
    id: 'vitalflix',
    category: 'Applications',
    focus: 'API integration & local storage',
    image: new URL('../assets/projects/vital-flix.jpeg', import.meta.url).href,
    description:
      'Movie discovery app using a public API with local favorite persistence via localStorage. Built for fast browsing, practical state handling, and clean responsive behavior.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind'],
    demoUrl: 'https://vital-flix.vercel.app/',
    githubUrl: 'https://github.com/vitalielozan/VitalFlix',
  },
  {
    title: 'E-Commerce Website',
    id: 'e-commerce',
    category: 'Full stack',
    focus: 'Product browsing & cart flow',
    image: new URL('../assets/projects/e-commerce.jpeg', import.meta.url).href,
    description:
      'MERN learning project featuring product browsing, cart flow, and admin-oriented capabilities. Focused on end-to-end architecture, secure authentication patterns, and deployment.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    demoUrl: 'https://e-commerce-mern-app-jes3.onrender.com',
    githubUrl: 'https://github.com/vitalielozan/E-Commerce-MERN-App',
  },
  {
    title: 'Task Management App',
    id: 'task-manager',
    category: 'Full stack',
    focus: 'Task management & CRUD',
    image: new URL('../assets/projects/todotasks.jpeg', import.meta.url).href,
    description:
      'Task manager designed to improve daily planning with CRUD flows and intuitive UI states. Built as a full-stack training project with practical deployment workflows.',
    technologies: [
      'HTML',
      'CSS',
      'React',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    demoUrl: 'https://todolist-app-react-js.onrender.com',
    githubUrl: 'https://github.com/vitalielozan/ToDoList-APP-React-JS',
  },
  {
    title: 'Frizeria Xely',
    id: 'frizeria-xely',
    category: 'Websites',
    focus: 'Services & mobile navigation',
    image: new URL('../assets/projects/frizeria-xely.jpeg', import.meta.url)
      .href,
    description:
      'Brand-focused website for a local barbershop, designed with a mobile-first approach. Showcases services, pricing, and team presentation with polished transitions and clear navigation.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind'],
    demoUrl: 'https://www.frizeria-xely.com/',
    githubUrl: 'https://github.com/vitalielozan/Frizeria-Xely',
  },
  {
    title: 'Spedition Prottengeier',
    id: 'spedition-prottengeier',
    category: 'Websites',
    focus: 'Company & service presentation',
    image: new URL('../assets/projects/sped-prott.jpeg', import.meta.url).href,
    description:
      'Corporate presentation website for a transportation company. Built to communicate services and trust signals through structured content and responsive, performance-oriented UI.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind'],
    demoUrl: 'https://www.spedition-prottengeier.com/',
    githubUrl: 'https://github.com/vitalielozan/SpeditionProttengeier',
  },
  {
    title: 'Dental Practice Information',
    id: 'dental-practices',
    category: 'Full stack',
    focus: 'Clinic directory & reviews',
    image: new URL('../assets/projects/denta-find.jpeg', import.meta.url).href,
    description:
      'A fullstack web application for browsing dental clinics, viewing details, and adding ratings and comments. The project is split into two main parts: a Node.js/Express backend and a React frontend.',
    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Tailwind',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
    demoUrl: 'https://dental-practices-info.onrender.com',
    githubUrl: 'https://github.com/vitalielozan/Dental-Practices-Info',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Websites',
  'Applications',
  'Full stack',
];

export function filterProjects(category) {
  return category === 'All'
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === category);
}
