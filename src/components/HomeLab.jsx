import Topology from './Topology';
export default function HomeLab({ c }) {
  return (
    <section id='homelab'>
      <h2 className='section-title'>{c.labTitle}</h2>
      <p className='section-lead'>{c.subtitle}</p>
      <div className='pair'>
        {c.labs.map((lab) => (
          <article className='glass-panel panel' id={lab.id} key={lab.id}>
            <p className='eyebrow'>{lab.status}</p>
            <h3>{lab.title}</h3>
            <p className='mb-5 text-muted'>{lab.copy[0]}</p>
            <Topology lab={lab} c={c} />
            <details>
              <summary>{c.details}</summary>
              {[
                lab.notes[0],
                lab.technologies.join(' · '),
                ...lab.notes.slice(1),
              ].map((note, i) => (
                <div key={i}>
                  <h4>{c.fields[i]}</h4>
                  <p>{note}</p>
                  {i === 0 && lab.vlans && (
                    <ul className='mt-3 grid gap-1 text-sm sm:grid-cols-2'>
                      {lab.vlans.map((v, j) => (
                        <li key={v}>
                          <b className='text-brand'>VLAN {(j + 1) * 10}</b> {v}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
