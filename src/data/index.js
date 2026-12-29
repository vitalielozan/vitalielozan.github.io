import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaBootstrap, FaNodeJs, FaPython } from 'react-icons/fa';
import { FcLinux } from 'react-icons/fc';
import { SiCisco } from 'react-icons/si';
import { RiReactjsLine, RiTailwindCssFill } from 'react-icons/ri';
import { SiMongodb } from 'react-icons/si';
import { TbBrandJavascript } from 'react-icons/tb';

export const PROFILE = {
  name: 'Vitalie Lozan',
  role: 'Frontend Developer',
  availability: 'Open to Junior Frontend Roles',
  location: 'Germany | Remote-friendly',
};

export const HERO_CONTENT =
  'I build responsive websites and React applications, from business websites to full-stack learning projects. Based in Germany and looking for my next opportunity in frontend development.';

export const HERO_PITCH =
  'My background in IT and logistics taught me to solve practical problems, communicate clearly, and follow through. I bring that approach to every project.';

export const LEARNING_FOCUS = [
  'React Architecture',
  'TypeScript Foundations',
  'UI Animation with Framer Motion',
  'Networking & Cybersecurity Basics',
];

export const TECHNOLOGY_GROUPS = [
  {
    title: 'Frontend Core',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React'],
  },
  {
    title: 'Styling Systems',
    items: ['Tailwind CSS', 'Bootstrap', 'Responsive Design', 'Accessibility'],
  },
  {
    title: 'Backend & Data',
    items: ['Node.js', 'Python', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'Infrastructure',
    items: ['Git/GitHub', 'Render', 'Vercel', 'Linux CLI'],
  },
];

export const SOCIAL_LINK = [
  {
    icon: FaLinkedin,
    color: 'from-sky-600 to-blue-700',
    href: 'https://www.linkedin.com/in/vitalie-lozan-122745350',
    title: 'LinkedIn',
  },
  {
    icon: FaGithub,
    color: 'from-slate-700 to-slate-900',
    href: 'https://github.com/vitalielozan',
    title: 'Github',
  },
  {
    icon: FaEnvelope,
    color: 'from-orange-500 to-rose-600',
    href: 'mailto:vitalielozan17@outlook.com',
    title: 'Email',
  },
];

export const EXPERIENCES = [
  {
    year: '2024 - Present',
    role: 'Frontend Development Student',
    company: 'TeachBit.ro',
    description:
      'Building production-style projects with React, Tailwind CSS, and modern JavaScript. Focused on reusable components, responsive layouts, and cleaner architecture for maintainable UI code.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    year: '2025 - Present',
    role: 'Network Engineering & Cybersecurity Student',
    company: 'Cisco Networking Academy',
    description:
      'Developing practical networking knowledge through CLI configuration, packet analysis, and simulated infrastructures. Expanding into Linux workflows and Python-based automation for future infrastructure roles.',
    technologies: ['CCNA', 'Linux', 'CLI', 'Cisco Packet Tracer', 'Python'],
  },
  {
    year: '2017 - 2024',
    role: 'Truck Driver & Dispatcher',
    company: 'Spedition Prottengeier GmbH',
    description:
      'Coordinated transport operations and route planning under strict delivery constraints. This experience sharpened execution discipline, communication clarity, and fast decision-making under pressure.',
    technologies: ['Operations', 'Planning', 'Dispatching'],
  },
  {
    year: '2002 - 2005',
    role: 'System Administrator',
    company: 'Medical University',
    description:
      'Maintained and improved institutional IT systems, troubleshooting hardware/software issues and supporting daily technical operations across multiple users and environments.',
    technologies: ['Windows', 'Network', 'Security'],
  },
  {
    year: '1993 - 1999',
    role: 'Student',
    company: 'CRMTC',
    description:
      'Studied core principles of computer science, including architecture, operating systems, and early programming logic. This technical foundation later supported my return to software development.',
    technologies: ['C', 'Assembler', 'Foundational CS'],
  },
];

export const CONTACT = {
  address: 'Germany',
  phoneNo: '+49 176 45 95 3071',
  email: 'vitalielozan17@outlook.com',
  preferredChannel: 'Email or LinkedIn',
};

export const navItems = [
  { name: 'Work', href: '#projects', ariaLabel: 'Selected projects' },
  { name: 'Skills', href: '#technologies', ariaLabel: 'Technical skills' },
  {
    name: 'About',
    href: '#experience',
    ariaLabel: 'Background and experience',
  },
  { name: 'Contact', href: '#contact', ariaLabel: 'Contact' },
];

export const iconCards = [
  {
    name: 'JavaScript',
    detail: 'Core language and async flows',
    icon: TbBrandJavascript,
    className: 'text-amber-400',
  },
  {
    name: 'React',
    detail: 'Component architecture and state',
    icon: RiReactjsLine,
    className: 'text-cyan-300',
  },
  {
    name: 'Node.js',
    detail: 'REST services and tooling',
    icon: FaNodeJs,
    className: 'text-emerald-400',
  },
  {
    name: 'MongoDB',
    detail: 'Document-first data modeling',
    icon: SiMongodb,
    className: 'text-green-500',
  },
  {
    name: 'Bootstrap',
    detail: 'Rapid prototyping and grids',
    icon: FaBootstrap,
    className: 'text-indigo-300',
  },
  {
    name: 'Tailwind CSS',
    detail: 'Scalable utility-based styling',
    icon: RiTailwindCssFill,
    className: 'text-sky-300',
  },
  {
    name: 'Python',
    detail: 'Automation and scripting workflows',
    icon: FaPython,
    className: 'text-sky-300',
  },
  {
    name: 'Linux CLI',
    detail: 'Workflow and system confidence',
    icon: FcLinux,
    className: '',
  },
  {
    name: 'Cisco Networks',
    detail: 'Network infrastructure & connectivity',
    icon: SiCisco,
    className: '',
  },
];
