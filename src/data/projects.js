export function webProjects(t) {
  return [
    {
      id: 'ordnungpilot',
      title: 'OrdnungPilot',
      categories: [3],
      featured: true,
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Next.js',
        'Node.js',
      ],
      image: new URL('../assets/projects/ordnungpilot.webp', import.meta.url)
        .href,
      copy: t(
        [
          'Fristenverwaltung mit Kalender und E-Mail-Erinnerungen.',
          'Das Dashboard bündelt anstehende Termine. Der Kalender zeigt, wie sie sich über den Monat verteilen.',
        ],
        [
          'Deadline tracking with calendar and email reminders.',
          'The dashboard brings upcoming deadlines together, while the calendar shows how they fall across the month.',
        ],
      ),
    },
    {
      id: 'frizeria-xely',
      title: 'Frizeria Xely',
      categories: [4],
      featured: false,
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
      image: new URL('../assets/projects/frizeria-xely.webp', import.meta.url)
        .href,
      demoUrl: 'https://www.frizeria-xely.com/',
      copy: t(
        [
          'Mobile Website für einen Friseursalon.',
          'Die Navigation führt auf kleinen Bildschirmen direkt zu Leistungen, Preisen und Team.',
        ],
        [
          'Mobile-first website for a local barbershop.',
          'Mobile navigation gives visitors direct access to services, prices and team profiles.',
        ],
      ),
    },
    {
      id: 'spedition-prottengeier',
      title: 'Spedition Prottengeier',
      categories: [4],
      featured: false,
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      image: new URL('../assets/projects/sped-prott.webp', import.meta.url)
        .href,
      demoUrl: 'https://www.spedition-prottengeier.com/',
      copy: t(
        [
          'Responsive Unternehmenswebsite für eine Spedition.',
          'Die Seitenstruktur trennt das Firmenprofil von den Transportleistungen, damit Besucher gezielt Informationen finden.',
        ],
        [
          'Responsive company website for a transport business.',
          'The navigation separates company information from transport services so visitors can find the right information quickly.',
        ],
      ),
    },
    {
      id: 'quiz-app',
      title: 'Quiz App',
      categories: [4],
      featured: false,
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap'],
      image: new URL('../assets/projects/quiz-app.webp', import.meta.url).href,
      demoUrl: 'https://quiz-app-react-js-beta.vercel.app/',
      githubUrl: 'https://github.com/vitalielozan/Quiz-App-ReactJS',
      copy: t(
        [
          'Interaktives Quiz mit direkter Auswertung.',
          'React verwaltet die aktuelle Frage und den Punktestand während des Durchlaufs.',
        ],
        [
          'Interactive quiz with instant scoring.',
          'React tracks the current question and updates the score as the user progresses.',
        ],
      ),
    },
    {
      id: 'vitalflix',
      title: 'Vital Flix · Movie App',
      categories: [4],
      featured: false,
      technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
      image: new URL('../assets/projects/vital-flix.webp', import.meta.url)
        .href,
      demoUrl: 'https://vital-flix.vercel.app/',
      githubUrl: 'https://github.com/vitalielozan/VitalFlix',
      copy: t(
        [
          'Filmsuche mit persönlicher Favoritenliste.',
          'Filmdaten kommen über eine öffentliche API. Favoriten bleiben über localStorage im Browser gespeichert.',
        ],
        [
          'Movie discovery with a personal favourites list.',
          'A public API supplies movie data. The browser keeps favourites between visits using localStorage.',
        ],
      ),
    },
    {
      id: 'task-manager',
      title: 'Task Management App',
      categories: [3],
      featured: false,
      technologies: [
        'HTML',
        'CSS',
        'React',
        'JavaScript',
        'Node.js',
        'Express.js',
        'MongoDB',
      ],
      image: new URL('../assets/projects/todotasks.webp', import.meta.url).href,
      demoUrl: 'https://todolist-app-react-js.onrender.com',
      githubUrl: 'https://github.com/vitalielozan/ToDoList-APP-React-JS',
      copy: t(
        [
          'Full-Stack-Lernprojekt für die tägliche Aufgabenplanung.',
          'Über die React-Oberfläche lassen sich Aufgaben anlegen, lesen, ändern und löschen. Express verbindet die Anwendung mit MongoDB.',
        ],
        [
          'Full-stack training project for daily planning.',
          'The React interface supports creating, reading, updating and deleting tasks. Express connects the app to MongoDB.',
        ],
      ),
    },
    {
      id: 'dental-practices',
      title: 'Dental Practice Information',
      categories: [3],
      featured: true,
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'React',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
      ],
      image: new URL('../assets/projects/denta-find.webp', import.meta.url)
        .href,
      demoUrl: 'https://dental-practices-info.onrender.com',
      githubUrl: 'https://github.com/vitalielozan/Dental-Practices-Info',
      copy: t(
        [
          'Verzeichnis von Zahnarztpraxen mit Bewertungen.',
          'Im React-Frontend können Nutzer Praxisdetails lesen, Bewertungen abgeben und Kommentare schreiben. Das Backend nutzt Node.js und Express.',
        ],
        [
          'Dental directory with ratings and reviews.',
          'Users browse clinic details, rate practices and post comments in React. Node.js and Express power the backend.',
        ],
      ),
    },
  ].sort((a, b) => Number(b.featured) - Number(a.featured));
}
