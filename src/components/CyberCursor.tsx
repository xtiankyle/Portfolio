import { useEffect, useRef } from 'react';

export default function CyberCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // leave native cursor/touch behavior alone on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let hovering = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%,-50%)`;
      }
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      hovering = !!target.closest('a, button, input, textarea, .btn, [role="button"]');
    };
    const onDown = () => ringRef.current?.classList.add('is-down');
    const onUp = () => ringRef.current?.classList.remove('is-down');

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.body.classList.add('cyber-cursor-active');

    function animate() {
      raf = requestAnimationFrame(animate);
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (ringRef.current) {
        const scale = hovering ? 1.45 : 1;
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%,-50%) scale(${scale})`;
        ringRef.current.classList.toggle('is-hover', hovering);
      }
    }
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.body.classList.remove('cyber-cursor-active');
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cyber-cursor-ring">
        <span className="cc-arc"></span>
        <span className="cc-bracket tl"></span>
        <span className="cc-bracket tr"></span>
        <span className="cc-bracket bl"></span>
        <span className="cc-bracket br"></span>
        <span className="cc-tick top"></span>
        <span className="cc-tick right"></span>
        <span className="cc-tick bottom"></span>
        <span className="cc-tick left"></span>
      </div>
      <div ref={dotRef} className="cyber-cursor-dot"></div>
    </>
  );
}
