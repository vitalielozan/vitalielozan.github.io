import { labs } from './labs';
import { webProjects } from './projects';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
export const email = 'vitalielozan17@outlook.com';
export const socials = [
  [
    FaLinkedin,
    'LinkedIn',
    'https://www.linkedin.com/in/vitalie-lozan-122745350',
  ],
  [FaGithub, 'GitHub', 'https://github.com/vitalielozan'],
  [FaEnvelope, email, 'mailto:' + email],
];
export const ids = [
  'hero',
  'technologies',
  'homelab',
  'projects',
  'experience',
  'learning',
  'contact',
];
export function content(lang) {
  const t = (de, en) => (lang === 'de' ? de : en);
  const lab = t('HomeLab-Praxis', 'HomeLab practice'),
    basics = t('Grundlagen', 'Fundamentals'),
    practice = t('Eigene Projekte', 'Practical experience'),
    studying = t('Im Selbststudium', 'Currently learning');
  return {
    labs: labs(t),
    web: webProjects(t),
    contactTitle: t('Kontakt aufnehmen', "Let's Connect"),
    experienceTitle: t('Werdegang & Ausbildung', 'Experience & Education'),
    back: t('Nach oben', 'Back to top'),
    illustration: t(
      'Aufbau einer Webanwendung mit Frontend, Backend und Datenbank',
      'Web application architecture with frontend, backend and database',
    ),
    location: t('Raum Nürnberg', 'Near Nuremberg, Germany'),
    portfolio: t('Digitales Portfolio', 'Digital Portfolio'),
    learningTitle: t('Aktuelle Lernziele', 'Currently Learning'),
    coursesTitle: t('Abgeschlossene Kurse', 'Completed Courses'),
    courseNote: t(
      'Die Kurse sind Weiterbildungen. Auf die offizielle CCNA-Prüfung bereite ich mich vor.',
      'These are training courses. I am preparing for the official CCNA exam.',
    ),
    languagesTitle: t('Sprachen', 'Languages'),
    live: t('Online', 'Live'),
    offline: t('Ohne öffentliche Demo', 'No public demo'),
    demo: t('Live-Demo', 'Live Demo'),
    skillsTitle: t('Technische Kompetenzen', 'Technical Skills'),
    concept: t('Vereinfachte Topologie', 'Conceptual topology'),
    choose: t('Gerät auswählen', 'Select a device'),
    nav: t(
      [
        'Start',
        'Kompetenzen',
        'HomeLab',
        'Projekte',
        'Werdegang',
        'Weiterbildung',
        'Kontakt',
      ],
      [
        'Home',
        'Skills',
        'HomeLab',
        'Projects',
        'Experience',
        'Learning',
        'Contact',
      ],
    ),
    headline: t(
      'IT-Systeme | Netzwerke | Full-Stack-Entwicklung',
      'IT Systems | Networking | Full-Stack Development',
    ),
    status: t('Offen für IT-Positionen', 'Open to IT opportunities'),
    intro: t(
      'Ich entwickle Webanwendungen und konfiguriere Netzwerke. Dabei interessiert mich besonders, wie Anwendungen, Linux-Server und Cisco-Netzwerke zusammenspielen.',
      'I build web applications, configure networks and explore the infrastructure behind modern IT systems. My current focus is system integration, Cisco networking, Linux administration and full-stack development.',
    ),
    pitch: t(
      'Mein Ziel ist es, Fachinformatiker für Systemintegration zu werden. Mit meiner technischen Ausbildung und Erfahrung im IT-Support vertiefe ich mein Wissen im eigenen Testnetz und in Softwareprojekten.',
      'My goal is to qualify as a Fachinformatiker für Systemintegration. With a technical background and previous IT support experience, I am developing my skills through hands-on labs, real hardware and independent software projects.',
    ),
    cta: t(
      ['Projekte ansehen', 'HomeLab entdecken', 'Lebenslauf laden'],
      ['Explore Projects', 'Explore HomeLab', 'Download CV'],
    ),
    focus: t(
      [
        'Cisco-Netzwerke & CCNA-Vorbereitung',
        'Linux- & Windows-Administration',
        'Full-Stack-Webentwicklung',
        'IT-Infrastruktur & Automatisierung',
      ],
      [
        'Cisco Networking & CCNA Preparation',
        'Linux & Windows Administration',
        'Full-Stack Web Development',
        'IT Infrastructure & Automation',
      ],
    ),
    skills: [
      [
        t('Netzwerke & Infrastruktur', 'Networking & Infrastructure'),
        [basics, 'TCP/IP · IPv4 / IPv6 · Subnetting · VLSM · DHCP · DNS'],
        [
          lab,
          'Cisco IOS · Cisco Packet Tracer · VLANs · Trunking · Inter-VLAN Routing · ' +
            t('Statisches Routing', 'Static Routing') +
            ' · OSPF · HSRP · STP · Rapid PVST+ · EtherChannel · LACP · ACLs',
        ],
        [studying, 'NAT · Cisco ASA Firewall'],
      ],
      [
        t('Systemadministration', 'Systems Administration'),
        [
          basics,
          'Linux · Windows 10/11 · Bash · PowerShell · ' +
            t(
              'Benutzer- und Rechteverwaltung · Paketverwaltung · systemd und Linux-Dienste',
              'User and permission management · Package management · systemd and Linux services',
            ),
        ],
        [
          lab,
          'AlmaLinux · Raspberry Pi · SSH · Nginx · BIND9 · Prometheus · Grafana',
        ],
      ],
      [
        t('Frontend-Entwicklung', 'Frontend Development'),
        [
          practice,
          'HTML5 · CSS3 · JavaScript · TypeScript · React · Next.js · Tailwind CSS · Bootstrap · Framer Motion · Responsive Design',
        ],
      ],
      [
        t('Backend & Datenbanken', 'Backend & Databases'),
        [
          practice,
          'Node.js · Express.js · REST APIs · MongoDB · ' +
            t('Client-Server-Architektur', 'Client-server architecture'),
        ],
      ],
      [
        t('Automatisierung & Tools', 'Automation & Development Tools'),
        [practice, 'Git · GitHub · VS Code · Vercel · Render'],
        [basics, 'Python · OpenAI Codex · Claude Code'],
      ],
    ],
    experience: [
      [
        t('2025 – heute', '2025 – Present'),
        t(
          'IT-HomeLab und Netzwerkprojekte',
          'IT HomeLab and networking projects',
        ),
        lab,
        t(
          'Ich übe an Cisco-Hardware, verwalte Linux-Dienste und simuliere ein Campusnetz in Packet Tracer.',
          'I practise on Cisco hardware, manage Linux services and simulate a campus network in Packet Tracer.',
        ),
      ],
      [
        t('Okt. 2024 – heute', 'Oct 2024 – Present'),
        t(
          'Selbstständige Weiterbildung in IT und Webentwicklung',
          'Independent IT and Web Development Training',
        ),
        t(
          'Onlinekurse und eigene Projekte',
          'Online courses and practical projects',
        ),
        t(
          'Systemintegration, Netzwerktechnik, Linux-Administration und Full-Stack-Entwicklung.',
          'System integration, networking, Linux administration and full-stack development.',
        ),
      ],
      [
        t('Juni 2017 – Okt. 2024', 'Jun 2017 – Oct 2024'),
        t(
          'Berufskraftfahrer und Disponent',
          'Professional Driver and Dispatcher',
        ),
        'Spedition Prottengeier GmbH, Nürnberg',
        t(
          'Ich koordinierte Transporte und trug Verantwortung für Termine. Bei Störungen klärte ich die Ursache, entschied eigenständig über Anpassungen und stimmte sie mit den Beteiligten ab.',
          'I coordinated transport schedules and took responsibility for deadlines. When plans changed, I identified the cause, made independent decisions and communicated adjustments to everyone involved.',
        ),
      ],
      // [
      //   '11/2016 – 06/2017',
      //   t('Autokranfahrer', 'Mobile crane operator'),
      //   'Chișinău',
      // ],
      [
        '01/2006 – 10/2016',
        t(
          'Berufskraftfahrer im internationalen Fernverkehr',
          'International long-haul driver',
        ),
        'Malitrans Europe SRL',
      ],
      [
        '2004 – 2006',
        t('Ausbildung zum Berufskraftfahrer', 'Professional driver training'),
        t('Republik Moldau · Abschluss 2006', 'Moldova · Completed in 2006'),
      ],
      [
        t('Sept. 2003 - Nov. 2004', 'Sep 2003 - Nov 2004'),
        t(
          'IT-Systementwickler / IT-Support',
          'IT System Development / IT Support',
        ),
        'Medical University „Toma Ciorba“, Chișinău',
        t(
          'Ich unterstützte Anwender, analysierte Fehler und half bei der Betreuung der Systeme und Netzwerke.',
          'I supported users, investigated faults and assisted with system and network maintenance.',
        ),
      ],
      [
        '1994 - 1999',
        t(
          'Technische Ausbildung in Computerbetrieb und -wartung',
          'Technical Education in Computer Operation and Maintenance',
        ),
        'CRMTC, Chișinău',
        t(
          'Technisches Diplom, in Deutschland derzeit nicht offiziell anerkannt.',
          'Technical diploma, currently without formal recognition in Germany.',
        ),
      ],
    ],
    learning: [
      [
        t('Netzwerktechnik', 'Networking'),
        t(
          'Cisco CCNA 200-301 vorbereiten, Routing und Switching üben und Netzwerkfehler eingrenzen.',
          'Prepare for Cisco CCNA 200-301, practise routing and switching and troubleshoot network issues.',
        ),
      ],
      [
        t('Systeme und Sicherheit', 'Systems and security'),
        t(
          'Linux-Systeme verwalten, Cisco ASA konfigurieren und Grundlagen der Netzwerksicherheit vertiefen.',
          'Study Linux system administration, Cisco ASA firewall configuration and network security fundamentals.',
        ),
      ],
      [
        t('Automatisierung und Entwicklung', 'Automation and development'),
        t(
          'Mit Python automatisieren, Ansible-Grundlagen lernen und Infrastruktur-Monitoring sowie Full-Stack-Entwicklung vertiefen.',
          'Explore Python automation, Ansible fundamentals, infrastructure monitoring and full-stack development.',
        ),
      ],
    ],
    courses: [
      ['Master Cisco CCNA 200-301 - All-in-One Course', 'Udemy'],
      ['Complete Linux Training Course', 'Udemy'],
      ['Frontend Web Development', 'TeachBit.ro'],
    ],
    languages: t(
      [
        'Rumänisch · Muttersprache',
        'Russisch · C2',
        'Deutsch · B2 zertifiziert',
        'Englisch · A2',
      ],
      [
        'Romanian · Native',
        'Russian · C2',
        'German · B2 certified',
        'English · A2',
      ],
    ),
    contact: t(
      'Ich suche im Raum Nürnberg eine Aufgabe im IT-Support, in der Systemintegration, der Netzwerktechnik oder der Webentwicklung. Ich möchte meine praktische Erfahrung einbringen und mich fachlich weiterentwickeln.',
      'I am interested in opportunities near Nuremberg in IT support, system integration, networking and web development where I can contribute my practical experience and continue growing professionally.',
    ),
    categories: t(
      [
        'Alle Projekte',
        'Netzwerke',
        'Systemadministration',
        'Full-Stack',
        'Frontend',
      ],
      [
        'All Projects',
        'Networking',
        'System Administration',
        'Full-Stack',
        'Frontend',
      ],
    ),
    details: t('Details ansehen', 'View Details'),
    featured: t('Ausgewählt', 'Featured'),
    menu: t(['Menü öffnen', 'Menü schließen'], ['Open menu', 'Close menu']),
    labTitle: t('Mein IT-HomeLab', 'My IT HomeLab'),
    subtitle: t(
      'Ich plane, konfiguriere und teste IT-Infrastruktur. Wenn etwas ausfällt, suche ich Schritt für Schritt nach der Ursache.',
      'Learning by designing, configuring, breaking and troubleshooting real-world IT infrastructure.',
    ),
    fields: t(
      [
        'Architektur',
        'Technologien',
        'Umsetzung',
        'Herausforderung',
        'Fehlersuche',
        'Erkenntnis',
      ],
      [
        'Architecture',
        'Technologies',
        'Implementation',
        'Challenges',
        'Troubleshooting',
        'Lessons learned',
      ],
    ),
  };
}
