import { createElement } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  Network,
  Server,
  CodeXml,
  Workflow,
  Download,
  ArrowDownRight,
  MapPin,
} from 'lucide-react';
import profileImg from '@/assets/ProfileImg.webp';
import { socials } from '@/data';
const icons = [Network, Server, CodeXml, Workflow];
export default function Hero({ c }) {
  return (
    <Motion.section
      id='hero'
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className='grid items-center gap-9 lg:grid-cols-[1.45fr_1fr]'>
        <div>
          <span className='eyebrow inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-3 py-2 text-brand!'>
            <span className='size-2 rounded-full bg-brand' />
            {c.status}
          </span>
          <h1 className='mt-5 text-[clamp(2.4rem,6.6vw,5.25rem)] leading-[1.05] font-bold'>
            Vitalie Lozan
          </h1>
          <p className='mt-4 text-lg font-semibold text-brand sm:text-xl'>
            {c.headline}
          </p>
          <p className='section-lead'>{c.intro}</p>
          <p className='mt-3 text-muted'>{c.pitch}</p>
          <div className='mt-7 flex flex-wrap items-center gap-3'>
            <a className='primary-button gap-2' href='#projects'>
              {c.cta[0]}
              <ArrowDownRight size={17} />
            </a>
            <a className='secondary-button' href='#homelab'>
              {c.cta[1]}
            </a>
            <a
              className='inline-flex items-center gap-2 p-2 text-sm font-semibold hover:text-brand'
              href={import.meta.env.BASE_URL + 'Lebenslauf_Vitalie_Lozan.pdf'}
              download
            >
              <Download size={17} />
              {c.cta[2]}
            </a>
          </div>
        </div>
        <div className='glass-panel mx-auto w-full max-w-lg p-3'>
          <img
            src={profileImg}
            alt={c.illustration}
            width={1672}
            height={941}
            className='h-auto w-full rounded-2xl'
            fetchPriority='high'
          />
          <div className='flex items-center justify-between gap-1 pt-3 sm:px-2'>
            <span className='flex items-center gap-1 text-sm'>
              <MapPin className='text-brand-alt' size={16} />
              {c.location}
            </span>
            <div className='flex'>
              {socials.map(([icon, name, url]) => (
                <a
                  key={name}
                  className='p-2.5 hover:text-brand'
                  href={url}
                  aria-label={name}
                >
                  {createElement(icon, { size: 19 })}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className='mt-10 grid gap-5 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4'>
        {c.focus.map((item, i) => {
          const Icon = icons[i];
          return (
            <div
              key={i}
              className='flex items-center gap-3 text-sm font-semibold'
            >
              <Icon className='shrink-0 text-brand' size={26} />
              {item}
            </div>
          );
        })}
      </div>
      <p className='mt-3 text-right text-xs tracking-widest text-muted'>
        {c.portfolio} {new Date().getFullYear()}
      </p>
    </Motion.section>
  );
}
