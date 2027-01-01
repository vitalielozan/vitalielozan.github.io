import { useState } from 'react';
import { Router, Network, Shield, Server, Monitor, Cable } from 'lucide-react';
const physical = [
  [90, 40],
  [310, 40],
  [200, 130],
  [90, 220],
  [310, 220],
];
const campus = [
  [90, 40],
  [310, 40],
  [90, 130],
  [310, 130],
  [90, 220],
  [310, 220],
];
export default function Topology({ lab, c, preview = false }) {
  const [selected, select] = useState(0);
  const dual = !!lab.vlans;
  const points = dual ? campus : physical;
  const icons = dual
    ? [Router, Router, Network, Network, Cable, Cable]
    : [Shield, Router, Network, Server, Monitor];
  const label = c.concept;
  return (
    <div>
      <div
        className='diagram'
        role={preview ? 'img' : 'group'}
        aria-label={label}
      >
        <svg viewBox='0 0 400 260' aria-hidden='true'>
          <path
            stroke='currentColor'
            strokeWidth='2'
            fill='none'
            d={
              dual
                ? 'M90 40H310V220M90 40V220M90 130H310'
                : 'M90 40H310L200 130L90 220M200 130L310 220'
            }
          />
          {dual && (
            <path
              stroke='#ff9a55'
              strokeDasharray='5 5'
              fill='none'
              d='M90 40L310 130L90 220M310 40L90 130L310 220'
            />
          )}
        </svg>
        {points.map(([x, y], i) => {
          const Icon = icons[i],
            Tag = preview ? 'span' : 'button';
          return (
            <Tag
              key={i}
              style={{ left: x / 4 + '%', top: y / 2.6 + '%' }}
              {...(preview
                ? {}
                : { onClick: () => select(i), 'aria-pressed': selected === i })}
            >
              <Icon aria-hidden size={18} />
              {lab.nodes[i][0]}
            </Tag>
          );
        })}
      </div>
      {!preview && (
        <>
          <p className='mt-3 text-xs text-muted'>
            {label} · {c.choose}
          </p>
          <p className='mt-2 text-sm' aria-live='polite'>
            <b className='text-brand'>{lab.nodes[selected][0]}</b> —{' '}
            {lab.nodes[selected][1]}
          </p>
        </>
      )}
    </div>
  );
}
