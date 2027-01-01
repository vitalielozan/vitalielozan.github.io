import { Network, Server, CodeXml, Database, Workflow } from 'lucide-react';
const icons = [Network, Server, CodeXml, Database, Workflow];
export default function Technologies({ c }) {
  return (
    <section id='technologies'>
      <h2 className='section-title'>{c.skillsTitle}</h2>
      <div className='skills'>
        {c.skills.map(([title, ...groups], i) => {
          const Icon = icons[i];
          return (
            <article
              key={i}
              className='glass-panel panel transition hover:ring-brand/50'
            >
              <Icon className='text-brand' />
              <h3>{title}</h3>
              {groups.map(([label, items]) => (
                <div key={label}>
                  <h4 className='eyebrow'>{label}</h4>
                  <p className='text-sm leading-6 text-muted'>{items}</p>
                </div>
              ))}
            </article>
          );
        })}
      </div>
    </section>
  );
}
