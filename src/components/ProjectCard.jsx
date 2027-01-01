function ProjectCard({ item, c }) {
  const isLab = c.labs.includes(item);
  const { title, image, technologies, copy, demoUrl, githubUrl } = item;
  return (
    <article
      className={
        'project-card flex flex-col ' + (item.featured ? 'featured' : '')
      }
    >
      <img
        className={isLab ? 'project-image' : 'project-image object-top'}
        src={image}
        alt={title}
        loading='lazy'
      />
      <div className='panel flex grow flex-col'>
        <p className='eyebrow'>
          {item.featured && <span className='text-brand'>{c.featured} · </span>}
          {item.categories.map((i) => c.categories[i]).join(' / ')}
        </p>
        <h3>{title}</h3>
        <span className='mb-3 text-xs text-brand'>
          {item.status || (demoUrl ? c.live : c.offline)}
        </span>
        <p className='text-muted'>{copy[0]}</p>
        <ul className='my-5 flex flex-wrap gap-2'>
          {technologies.map((tech) => (
            <li className='chip' key={tech}>
              {tech}
            </li>
          ))}
        </ul>
        <div className='mt-auto flex flex-wrap gap-5 text-sm font-semibold text-brand'>
          {demoUrl && (
            <a href={demoUrl} target='_blank' rel='noopener noreferrer'>
              {c.demo} ↗
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target='_blank' rel='noopener noreferrer'>
              GitHub ↗
            </a>
          )}
        </div>
        {!isLab ? (
          <details>
            <summary>{c.details}</summary>
            <p>{copy[1]}</p>
          </details>
        ) : (
          <a
            className='mt-4 border-t border-line pt-4 font-semibold text-brand'
            href={'#' + item.id}
            onClick={() => {
              document.querySelector('#' + item.id + ' details').open = true;
            }}
          >
            {c.details} ↑
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
