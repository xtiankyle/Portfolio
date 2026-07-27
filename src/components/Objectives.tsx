export default function Objectives() {
  return (
    <section id="objectives">
      <div className="sec-head">
        <span className="sec-num">// 04 — Current Objectives</span>
        <h2 className="sec-title reveal">Two Paths.<br /><em>One Decision.</em></h2>
        <p className="sec-sub reveal">Actively weighing where to specialize next — tracking progress on both fronts while AI ties them together.</p>
      </div>

      <div className="timeline reveal">
        <div className="timeline-item">
          <div className="timeline-node" style={{ ['--node-color' as string]: 'var(--sage)' }}></div>
          <div className="timeline-card">
            <div className="timeline-phase mono">PHASE_01 // NOW</div>
            <h4>Web Development</h4>
            <p>Where I already ship — full-stack builds, clean UI, real deployments like E-Abono. The known path, and the one I'm sharpest in.</p>
            <div className="timeline-status mono"><span className="dot" style={{ background: 'var(--sage)' }}></span>Active</div>
            <div className="timeline-bar"><i style={{ width: '78%', background: 'var(--sage)' }} /></div>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-node" style={{ ['--node-color' as string]: 'var(--gold)' }}></div>
          <div className="timeline-card">
            <div className="timeline-phase mono">PHASE_02 // NEXT</div>
            <h4>Cybersecurity</h4>
            <p>The frontier I'm pulled toward — understanding systems well enough to know exactly where they break, and how to lock them down.</p>
            <div className="timeline-status mono"><span className="dot" style={{ background: 'var(--gold)' }}></span>In Progress</div>
            <div className="timeline-bar"><i style={{ width: '38%', background: 'var(--gold)' }} /></div>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-node" style={{ ['--node-color' as string]: 'var(--amber)' }}></div>
          <div className="timeline-card">
            <div className="timeline-phase mono">PHASE_00 // UNDERLYING</div>
            <h4>AI, Underneath It All</h4>
            <p>Not a third option — the layer running under both. Learning how AI systems work is shaping how I build and how I'll eventually secure.</p>
            <div className="timeline-status mono"><span className="dot" style={{ background: 'var(--amber)' }}></span>Learning</div>
            <div className="timeline-bar"><i style={{ width: '55%', background: 'var(--amber)' }} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
