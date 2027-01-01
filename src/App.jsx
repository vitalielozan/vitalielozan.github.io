import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { content } from './data';

import HomeLab from './components/HomeLab';
import Learning from './components/Learning';
import Navbar from '@/components/Navbar.jsx';
import Hero from '@/components/Hero.jsx';
import Technologies from '@/components/Technologies.jsx';
import Projects from '@/components/Projects.jsx';
import Experience from '@/components/Experience.jsx';
import Contact from '@/components/Contact.jsx';
import Footer from '@/components/Footer.jsx';

function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('language') === 'en' ? 'en' : 'de';
    } catch {
      return 'de';
    }
  });
  const c = content(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = 'Vitalie Lozan | ' + c.headline;
    document.querySelector('meta[name=description]').content = c.intro;
    try {
      localStorage.setItem('language', lang);
    } catch {
      /* Storage may be disabled. */
    }
  }, [lang, c.headline, c.intro]);
  return (
    <div className='site-shell text-text antialiased'>
      <div className='pointer-events-none fixed inset-0 -z-30'>
        <div className='site-grid absolute inset-0'></div>
        <div className='absolute -left-30 top-20 h-72 w-72 rounded-full bg-brand/20 blur-3xl'></div>
        <div className='absolute bottom-0 -right-30 h-80 w-80 rounded-full bg-brand-alt/20 blur-3xl'></div>
      </div>

      <Navbar c={c} lang={lang} setLang={setLang} />

      <main className='mx-auto flex w-[calc(100%-2.5rem)] max-w-6xl flex-col gap-20 pb-16 pt-28 sm:w-[calc(100%-4rem)]'>
        <MotionConfig reducedMotion='user'>
          <Hero c={c} />
        </MotionConfig>
        <Technologies c={c} />
        <HomeLab c={c} />
        <Projects c={c} />
        <Experience c={c} />
        <Learning c={c} />
        <Contact c={c} />
      </main>

      <Footer c={c} />
    </div>
  );
}

export default App;
