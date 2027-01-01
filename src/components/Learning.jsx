export default function Learning({ c }) {
  return (
    <section id='learning'>
      <h2 className='section-title'>{c.learningTitle}</h2>
      <div className='pair'>
        <ol className='panel glass-panel'>
          {c.learning.map(([name, text], i) => (
            <li key={name}>
              <h3>
                <span className='text-brand'>0{i + 1} / </span>
                {name}
              </h3>
              <p className='mb-5 text-muted'>{text}</p>
            </li>
          ))}
        </ol>
        <div className='panel glass-panel'>
          <h3>{c.coursesTitle}</h3>
          {c.courses.map(([title, provider]) => (
            <p className='my-4' key={title}>
              {title}
              <span className='block text-sm text-brand'>{provider}</span>
            </p>
          ))}
          <p className='text-sm text-muted'>{c.courseNote}</p>
        </div>
      </div>
      <h3 className='mt-8 text-2xl font-semibold'>{c.languagesTitle}</h3>
      <ul className='mt-4 flex flex-wrap gap-3'>
        {c.languages.map((l) => (
          <li className='chip py-2 text-sm' key={l}>
            {l}
          </li>
        ))}
      </ul>
    </section>
  );
}
