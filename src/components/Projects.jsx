import { useState } from 'react';
import ProjectCard from './ProjectCard.jsx';

export default function Projects({ c }) {
  const [category, setCategory] = useState(0);
  const items = [...c.labs, ...c.web].filter(
    (p) => !category || p.categories.includes(category),
  );
  return (
    <section id='projects'>
      <h2 className='section-title'>{c.nav[3]}</h2>
      <div className='filters mt-6 flex flex-wrap gap-2'>
        {c.categories.map((label, i) => (
          <button
            key={i}
            aria-pressed={category === i}
            onClick={() => setCategory(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className='pair projects'>
        {items.map((item) => (
          <ProjectCard key={item.id} item={item} c={c} />
        ))}
      </div>
    </section>
  );
}
