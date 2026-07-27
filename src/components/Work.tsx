export default function Work() {
  return (
    <section id="work">
      <div className="sec-head">
        <span className="sec-num">// 03 — Featured Work</span>
        <h2 className="sec-title reveal">Built. Shipped.<br /><em>In The Field.</em></h2>
        <p className="sec-sub reveal">One project, real users. Currently being moved to its own VPS for production hosting.</p>
      </div>
      <div className="project-card reveal">
        <div className="project-media">
          <div className="grid-bg"></div>
          <div className="status-chip">Deployment in Progress</div>
          <div className="mock-browser">
            <div className="bar"><span></span><span></span><span></span></div>
            <div className="mock-leaf">
              <div className="ic">🌱</div>
              <div className="t1">E-Abono</div>
              <div className="t2">Precision Agriculture // Benguet</div>
            </div>
          </div>
        </div>
        <div className="project-info">
          <div className="tag-row">
            <span className="ptag">React</span>
            <span className="ptag">TypeScript</span>
            <span className="ptag">Vite</span>
            <span className="ptag">Tailwind</span>
            <span className="ptag">Node.js</span>
          </div>
          <h3>E-Abono</h3>
          <p>A precision-agriculture web app built for real crop farmers across Benguet province. It turns research-backed planting data — fertilizer rates, yield targets, treatment tables — into tools farmers can actually use, including a nitrogen rate calculator and mobile-friendly crop resource pages designed with elderly users in mind.</p>
          <p>Built as part of my internship, working directly with a supervising professor's agronomic research and a small dev team.</p>
          <div className="project-meta">
            <div><div className="k">Role</div><div className="v">Full-Stack Dev</div></div>
            <div><div className="k">Status</div><div className="v">Migrating to VPS</div></div>
            <div><div className="k">Users</div><div className="v">Benguet Farmers</div></div>
          </div>
          <div className="project-links">
            <a href="https://github.com/xtiankyle" target="_blank" rel="noopener" className="btn btn-ghost">View Code →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
