import { motion as Motion } from 'framer-motion';
import { iconCards } from '@/data/index.js';
import { TECHNOLOGY_GROUPS } from '@/data/index.js';

function Technologies() {
  return (
    <Motion.section
      id='technologies'
      className=''
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <span className='section-kicker'>Technical Stack</span>
      <h2 className='section-title'>
        Tools I use to build reliable interfaces
      </h2>
      <p className='section-lead'>
        I combine frontend development with practical deployment and
        system-level awareness. The goal is not just writing code, but shipping
        maintainable products with clear user experience.
      </p>

      <div className='mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
        {iconCards.map((card) => (
          <article key={card.name} className='glass-panel rounded-2xl p-4'>
            <div className='flex items-start gap-3'>
              <div className='rounded-xl bg-surface-strong/85 p-2.5 shadow-[inset_0_0_0_1px_hsl(var(--line)/0.42)]'>
                <card.icon className={`text-3xl ${card.className}`} />
              </div>
              <div>
                <h3 className='text-lg font-semibold text-text'>{card.name}</h3>
                <p className='mt-1 text-sm text-muted'>{card.detail}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className='mt-8 grid gap-4 md:grid-cols-2'>
        {TECHNOLOGY_GROUPS.map((group) => (
          <article key={group.title} className='glass-panel rounded-2xl p-5'>
            <h3 className='text-xl font-semibold text-text'>{group.title}</h3>
            <div className='mt-4 flex flex-wrap gap-2'>
              {group.items.map((item) => (
                <span key={item} className='chip'>
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Motion.section>
  );
}

export default Technologies;
