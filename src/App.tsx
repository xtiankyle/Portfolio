import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';
import Loader from './components/Loader';
import CyberCursor from './components/CyberCursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Work from './components/Work';
import Objectives from './components/Objectives';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      // punchier reveal: rises, un-skews and un-scales into place instead of a flat fade
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 56, scale: 0.96, skewY: 2 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            skewY: 0,
            duration: 0.9,
            delay: (i % 3) * 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%' },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.timeline-bar i').forEach((bar) => {
        const w = bar.style.width;
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: w,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: bar, start: 'top 90%' },
          }
        );
      });

      // stagger + tilt the card grids in as they enter, instead of revealing as one flat block
      [['.timeline', '.timeline-item'], ['.skill-groups', '.skill-col'], ['.contact-info-list', '.cinfo']].forEach(
        ([wrap, item]) => {
          gsap.utils.toArray<HTMLElement>(wrap).forEach((container) => {
            gsap.fromTo(
              container.querySelectorAll<HTMLElement>(item),
              { opacity: 0, y: 44, rotateZ: -2 },
              {
                opacity: 1,
                y: 0,
                rotateZ: 0,
                duration: 0.7,
                stagger: 0.12,
                ease: 'power3.out',
                scrollTrigger: { trigger: container, start: 'top 85%' },
              }
            );
          });
        }
      );

      // parallax on section headers for the "everything is moving" feel
      gsap.utils.toArray<HTMLElement>('.sec-head').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60 },
          {
            y: -40,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          }
        );
      });

      // hero pulls back and fades as you leave it — the page feels like it's in motion from the first scroll
      gsap.to('.hero-inner', {
        y: 120,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      // marquee drifts slightly with scroll on top of its constant horizontal loop
      gsap.fromTo(
        '.marquee-wrap',
        { y: -14 },
        {
          y: 14,
          ease: 'none',
          scrollTrigger: { trigger: '.marquee-wrap', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        }
      );

      // project card leans in as it enters
      gsap.fromTo(
        '.project-card',
        { rotateZ: -1.5, y: 50 },
        {
          rotateZ: 0,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.project-card', start: 'top 85%' },
        }
      );

      // scroll progress rail
      if (railRef.current) {
        gsap.to(railRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: () => document.documentElement.scrollHeight - window.innerHeight, scrub: true },
        });
      }
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [loading]);

  return (
    <>
      <CyberCursor />
      {loading && <Loader onDone={() => setLoading(false)} />}
      <div id="scroll-rail"><i ref={railRef} style={{ transform: 'scaleX(0)' }} /></div>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Work />
      <Objectives />
      <Contact />
      <Footer />
    </>
  );
}
