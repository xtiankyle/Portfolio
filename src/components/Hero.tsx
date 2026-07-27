import { useEffect, useState, lazy, Suspense } from 'react';

const PhotoBackground = lazy(() => import('../three/PhotoBackground'));

const roles = ['Web Developer', 'Aspiring Cybersecurity Analyst', 'AI Enthusiast', 'Problem Solver'];

function useTyping() {
  const [text, setText] = useState('');
  useEffect(() => {
    let ri = 0, ci = 0, deleting = false, alive = true;
    function tick() {
      if (!alive) return;
      const word = roles[ri];
      if (!deleting) {
        ci++;
        setText(word.slice(0, ci));
        if (ci === word.length) { deleting = true; setTimeout(tick, 1500); return; }
      } else {
        ci--;
        setText(word.slice(0, ci));
        if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
      }
      setTimeout(tick, deleting ? 35 : 65);
    }
    tick();
    return () => { alive = false; };
  }, []);
  return text;
}

export default function Hero() {
  const typed = useTyping();

  return (
    <section id="hero">
      <Suspense fallback={null}>
        <PhotoBackground imageUrl="/portrait.jpg" />
      </Suspense>
      <div className="hero-inner">
        <div className="eyebrow">Status: Online // Baguio City, PH</div>
        <h1 className="hero-name">
          Christian Kyle<br /><em>Ramirez.</em>
        </h1>
        <div className="role-line">
          &gt; {typed}<span style={{ borderRight: '2px solid var(--sage)', paddingRight: 4 }} />
        </div>
        <p className="hero-desc">
          Computer Science student at Saint Louis University, Baguio City. I build things end-to-end —
          clean interfaces, solid backends — and I'm currently pushing deeper into AI and cybersecurity
          to decide which frontier to specialize in next.
        </p>
        <div className="hero-btns">
          <a href="#work" className="btn btn-primary">View Work →</a>
          <a href="#contact" className="btn btn-ghost">Get In Touch</a>
        </div>
        <div className="hero-socials">
          <a href="https://github.com/xtiankyle" target="_blank" rel="noopener" aria-label="GitHub">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.7 5.6.7 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6A10.9 10.9 0 0 0 23.3 12C23.3 5.6 18.3.5 12 .5z"/></svg>
          </a>
          <a href="https://www.linkedin.com/in/christian-ramirez-73114a306/" target="_blank" rel="noopener" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.5-2.1 3v5.6H9.4V9h3.4v1.6c.5-.8 1.6-1.7 3.3-1.7 3.5 0 4.3 2.3 4.3 5.3v6.2zM5.3 7.4a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM7 20.4H3.6V9H7v11.4z"/></svg>
          </a>
          <a href="https://www.facebook.com/christian.kyle.292478/" target="_blank" rel="noopener" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.4h2.5l.4-2.9h-2.9v-1.9c0-.8.2-1.4 1.5-1.4h1.5V4.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2h-2.5v2.9H10V21h3.5z"/></svg>
          </a>
          <a href="mailto:christiankylemoldez@gmail.com" aria-label="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 5h18v14H3V5zm0 0l9 7 9-7"/></svg>
          </a>
        </div>
      </div>
      <div className="scroll-cue"><div className="stick" />Scroll</div>
    </section>
  );
}
