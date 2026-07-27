import { useEffect, useState } from 'react';

const links = [
  { href: '#about', label: 'About', i: '01' },
  { href: '#skills', label: 'Stack', i: '02' },
  { href: '#work', label: 'Work', i: '03' },
  { href: '#objectives', label: 'Goals', i: '04' },
  { href: '#contact', label: 'Contact', i: '05' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '22px clamp(20px,4vw,56px)',
        background: scrolled ? 'rgba(13,15,13,0.75)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
        transition: 'all .3s ease',
      }}
    >
      <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          className="serif"
          style={{
            width: 40, height: 40, borderRadius: '50%', border: '1px solid var(--gold)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gold)', fontSize: 15,
          }}
        >CR</div>
        <div style={{ fontSize: 12, lineHeight: 1.3, color: 'var(--muted)' }}>
          <b className="serif" style={{ display: 'block', fontSize: 14, color: 'var(--bone)' }}>Christian Kyle Ramirez</b>
          Web Developer
        </div>
      </a>

      <nav className="desktop-nav" style={{ display: 'flex', gap: 34 }}>
        {links.map((l) => (
          <a key={l.href} href={l.href} className="mono" style={{ color: 'var(--muted)' }}>
            <span style={{ color: 'var(--muted-2)', marginRight: 4 }}>{l.i} /</span>{l.label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="mono desktop-cta" style={{ border: '1px solid var(--gold)', padding: '10px 20px', borderRadius: 0, color: 'var(--gold)' }}>
        Get in touch
      </a>

      <button
        className="mobile-menu-btn"
        aria-label="menu"
        onClick={() => setOpen((o) => !o)}
        style={{ display: 'none', flexDirection: 'column', gap: 5 }}
      >
        <span style={{ width: 22, height: 2, background: 'var(--bone)', display: 'block' }} />
        <span style={{ width: 22, height: 2, background: 'var(--bone)', display: 'block' }} />
        <span style={{ width: 22, height: 2, background: 'var(--bone)', display: 'block' }} />
      </button>

      {open && (
        <div
          style={{
            position: 'fixed', top: 72, right: 20, background: 'var(--surface)', border: '1px solid var(--line)',
            padding: 20, display: 'flex', flexDirection: 'column', gap: 16, zIndex: 600,
          }}
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className="mono" onClick={() => setOpen(false)} style={{ color: 'var(--bone)' }}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
