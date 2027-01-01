import { createElement } from 'react';
import { socials } from '@/data';
export default function Contact({ c }) {
  return (
    <section id='contact' className='section-wrap'>
      <div className='panel max-[360px]:px-2'>
        <h2 className='section-title'>{c.contactTitle}</h2>
        <p className='section-lead'>{c.contact}</p>
        <div className='mt-6 flex flex-wrap gap-3'>
          {[...socials].reverse().map(([icon, name, url], i) => (
            <a
              key={name}
              className={
                (i ? 'secondary-button' : 'primary-button') +
                ' gap-2 px-2 min-w-0'
              }
              href={url}
              target='_blank'
            >
              {createElement(icon)}
              {name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
