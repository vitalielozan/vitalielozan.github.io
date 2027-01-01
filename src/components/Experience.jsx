export default function Experience({ c }) {
  return (
    <section id='experience'>
      <h2 className='section-title'>{c.experienceTitle}</h2>
      <div className='mt-8 ml-3 space-y-4 border-l border-line'>
        {c.experience.map(([date, title, place, text]) => (
          <article
            key={date}
            className='timeline-item grid gap-2 md:grid-cols-[14rem_1fr]'
          >
            <p className='font-semibold text-brand'>{date}</p>
            <div>
              <h3 className='text-xl font-semibold'>{title}</h3>
              <p className='text-brand-alt'>{place}</p>
              {text && <p className='mt-2 text-muted'>{text}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
