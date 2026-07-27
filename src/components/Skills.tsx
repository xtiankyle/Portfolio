const Level = ({ n }: { n: number }) => (
  <div className="lvl">
    {Array.from({ length: 5 }).map((_, i) => (
      <i key={i} className={i < n ? 'on' : ''} />
    ))}
  </div>
);

export default function Skills() {
  return (
    <section id="skills">
      <div className="sec-head">
        <span className="sec-num">// 02 — Stack</span>
        <h2 className="sec-title reveal">Tools I Reach<br /><em>For First.</em></h2>
        <p className="sec-sub reveal">Grouped by what they're actually for, not a logo wall. These are the languages and tools behind everything I ship.</p>
      </div>
      <div className="skill-groups reveal">
        <div className="skill-col">
          <h4>Languages</h4>
          <div className="desc">Core syntax I think in</div>
          <div className="skill-item"><div className="name">Java</div><Level n={4} /></div>
          <div className="skill-item"><div className="name">TypeScript</div><Level n={4} /></div>
          <div className="skill-item"><div className="name">PHP</div><Level n={3} /></div>
          <div className="skill-item"><div className="name">Go</div><Level n={2} /></div>
        </div>
        <div className="skill-col">
          <h4>Runtime & Style</h4>
          <div className="desc">What powers the build</div>
          <div className="skill-item"><div className="name">Node.js</div><Level n={4} /></div>
          <div className="skill-item"><div className="name">Tailwind CSS</div><Level n={4} /></div>
          <div className="skill-item"><div className="name">React</div><Level n={3} /></div>
          <div className="skill-item"><div className="name">Vite</div><Level n={3} /></div>
        </div>
        <div className="skill-col">
          <h4>Tooling & Ops</h4>
          <div className="desc">Shipping and version control</div>
          <div className="skill-item"><div className="name">Git / GitHub</div><Level n={4} /></div>
          <div className="skill-item"><div className="name">Vercel</div><Level n={3} /></div>
          <div className="skill-item"><div className="name">REST APIs</div><Level n={4} /></div>
          <div className="skill-item"><div className="name">Linux / VPS</div><Level n={2} /></div>
        </div>
      </div>
    </section>
  );
}
