export default function About() {
  return (
    <section id="about">
      <div className="sec-head">
        <span className="sec-num">// 01 — About</span>
        <h2 className="sec-title reveal">Who's Behind<br /><em>The Keyboard.</em></h2>
      </div>
      <div className="about-grid">
        <div className="about-copy reveal">
          <p>
            I'm <strong>Christian Kyle Ramirez</strong>, a Computer Science student at{' '}
            <strong>Saint Louis University</strong>, Baguio City. I like building things people actually
            use — not throwaway demos — and I care about the small details most people scroll past: load
            times, clean states, and interfaces that don't fight the user.
          </p>
          <p>
            Right now I'm going deeper into <strong>AI</strong> while I map out my next move between two
            tracks that both excite me: <strong>cybersecurity</strong> and <strong>web development</strong>.
            Either way, the constant is the same — understand the system, then make it faster, safer, or
            easier to use.
          </p>
          <p>
            My most recent build, <strong>E-Abono</strong>, is a precision-agriculture web app made for
            real farmers in Benguet — proof that I'd rather ship something useful than something flashy
            with no purpose.
          </p>
          <div className="stat-list">
            <div className="stat"><div className="k">Location</div><div className="v">Baguio City, <em>PH</em></div></div>
            <div className="stat"><div className="k">Focus</div><div className="v">Web <em>/</em> AI</div></div>
            <div className="stat"><div className="k">Status</div><div className="v"><em>Open</em> to Work</div></div>
            <div className="stat"><div className="k">Next</div><div className="v">Cyber<em>sec</em></div></div>
          </div>
        </div>
        <div className="reveal">
          <div className="id-panel">
            <div className="id-panel-head">
              <span className="id-tag mono">SYS // IDENTITY.SCAN</span>
              <span className="id-status mono"><i className="pulse-dot"></i>ONLINE</span>
            </div>

            <div className="id-photo-frame">
              <img src="/portrait.jpg" alt="Christian Kyle Ramirez" />
              <div className="id-scan"></div>
              <div className="id-grid-overlay"></div>
              <span className="id-corner tl"></span>
              <span className="id-corner tr"></span>
              <span className="id-corner bl"></span>
              <span className="id-corner br"></span>
            </div>

            <div className="id-meta">
              <h3 className="serif">Christian Kyle Ramirez</h3>
              <span className="id-role mono">Web Developer // CS Student</span>
            </div>

            <div className="id-readouts">
              <div className="readout">
                <div className="readout-label mono"><span>Web Dev</span><span>92%</span></div>
                <div className="readout-bar"><i style={{ width: '92%', background: 'var(--gold)', boxShadow: '0 0 8px var(--gold)' }} /></div>
              </div>
              <div className="readout">
                <div className="readout-label mono"><span>AI / ML</span><span>64%</span></div>
                <div className="readout-bar"><i style={{ width: '64%', background: 'var(--sage)', boxShadow: '0 0 8px var(--sage)' }} /></div>
              </div>
              <div className="readout">
                <div className="readout-label mono"><span>Cybersecurity</span><span>41%</span></div>
                <div className="readout-bar"><i style={{ width: '41%', background: 'var(--amber)', boxShadow: '0 0 8px var(--amber)' }} /></div>
              </div>
            </div>

            <div className="id-foot mono">
              <span>ID // CKR—2026</span>
              <span>CLR // PUBLIC</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
