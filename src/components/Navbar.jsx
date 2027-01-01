import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '@/assets/vitalieLozanLogo.webp';
import { ids } from '@/data';
export default function Navbar({ c, lang, setLang }) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState('hero');
  const toggle = useRef(null);
  useEffect(() => {
    function update() {
      const last =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActive(
        last
          ? 'contact'
          : ids
              .filter(
                (id) =>
                  document.getElementById(id).getBoundingClientRect().top <=
                  Math.max(108, window.innerHeight * 0.26),
              )
              .at(-1) || 'hero',
      );
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, []);
  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-site-bg/95 backdrop-blur-md'>
      <nav
        className='mx-auto flex h-19 max-w-6xl items-center justify-between gap-2 px-4 xl:px-0'
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false);
            toggle.current.focus();
          }
        }}
      >
        <a
          href='#hero'
          className='flex items-center gap-2 font-semibold'
          onClick={() => setOpen(false)}
        >
          <img
            className='w-32 object-contain sm:w-40'
            src={logo}
            alt='Vitalie Lozan'
          />
        </a>
        <div className='ml-auto flex items-center text-sm lg:order-last lg:ml-0'>
          {['de', 'en'].map((l) => (
            <button
              className='px-2 py-3 uppercase'
              key={l}
              lang={l}
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
            >
              {l}
            </button>
          ))}
        </div>
        <button
          className='p-2 lg:hidden'
          ref={toggle}
          aria-expanded={open}
          aria-controls='links'
          aria-label={c.menu[Number(open)]}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id='links' className={open ? 'expanded' : ''}>
          {ids.map((id, i) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {c.nav[i]}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
