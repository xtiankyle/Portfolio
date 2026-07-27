import { useEffect, useState } from 'react';

export default function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    let raf = 0;
    let start: number | null = null;
    const duration = 1300;
    function tick(ts: number) {
      if (start === null) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else finish();
    }
    raf = requestAnimationFrame(tick);
    const safety = setTimeout(finish, 3500);
    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      setHide(true);
      setTimeout(onDone, 700);
    }
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--bg)',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        padding: '6vw',
        transform: hide ? 'translateY(-100%)' : 'translateY(0)',
        transition: 'transform 0.8s cubic-bezier(.65,0,.35,1)',
      }}
    >
      <div className="serif" style={{ fontSize: 'clamp(28px,5vw,56px)', color: 'var(--bone)', marginBottom: 22 }}>
        Christian Kyle Ramirez
      </div>
      <div className="mono" style={{ color: 'var(--sage)', marginBottom: 18 }}>
        loading portfolio — baguio city, ph
      </div>
      <div style={{ width: 'min(360px,60vw)', height: 2, background: 'var(--line)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${pct}%`, background: 'var(--gold)', transition: 'width .1s linear' }} />
      </div>
      <div className="mono" style={{ color: 'var(--muted-2)', marginTop: 12 }}>{pct}%</div>
    </div>
  );
}
