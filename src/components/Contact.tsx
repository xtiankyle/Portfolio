import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
    setTimeout(() => setSent(false), 2600);
  }

  return (
    <section id="contact">
      <div className="sec-head">
        <span className="sec-num">// 05 — Contact</span>
        <h2 className="sec-title reveal">Let's Build<br /><em>Something Real.</em></h2>
      </div>
      <div className="contact-grid">
        <div className="reveal">
          <p className="sec-sub" style={{ marginTop: 0 }}>
            Open to internships, freelance work, or just talking shop about AI and security. Reach out — I read everything myself.
          </p>
          <div className="contact-info-list">
            <div className="cinfo">
              <div className="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 5h18v14H3V5zm0 0l9 7 9-7"/></svg></div>
              <div><div className="k">Email</div><div className="v"><a href="mailto:christiankylemoldez@gmail.com">christiankylemoldez@gmail.com</a></div></div>
            </div>
            <div className="cinfo">
              <div className="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.7 5.6.7 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6A10.9 10.9 0 0 0 23.3 12C23.3 5.6 18.3.5 12 .5z"/></svg></div>
              <div><div className="k">GitHub</div><div className="v"><a href="https://github.com/xtiankyle" target="_blank" rel="noopener">github.com/xtiankyle</a></div></div>
            </div>
            <div className="cinfo">
              <div className="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.5-2.1 3v5.6H9.4V9h3.4v1.6c.5-.8 1.6-1.7 3.3-1.7 3.5 0 4.3 2.3 4.3 5.3v6.2zM5.3 7.4a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM7 20.4H3.6V9H7v11.4z"/></svg></div>
              <div><div className="k">LinkedIn</div><div className="v"><a href="https://www.linkedin.com/in/christian-ramirez-73114a306/" target="_blank" rel="noopener">Christian Ramirez</a></div></div>
            </div>
            <div className="cinfo">
              <div className="ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.4h2.5l.4-2.9h-2.9v-1.9c0-.8.2-1.4 1.5-1.4h1.5V4.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2h-2.5v2.9H10V21h3.5z"/></svg></div>
              <div><div className="k">Facebook</div><div className="v"><a href="https://www.facebook.com/christian.kyle.292478/" target="_blank" rel="noopener">Christian Kyle</a></div></div>
            </div>
          </div>
        </div>
        <div className="reveal">
          <form onSubmit={handleSubmit}>
            <div className="row2">
              <div className="field"><label>Name</label><input type="text" placeholder="Your name" required /></div>
              <div className="field"><label>Email</label><input type="email" placeholder="you@email.com" required /></div>
            </div>
            <div className="field"><label>Subject</label><input type="text" placeholder="What's this about?" /></div>
            <div className="field"><label>Message</label><textarea rows={5} placeholder="Tell me what you need..." required /></div>
            <button type="submit" className="submit-btn" style={sent ? { background: 'var(--sage)' } : undefined}>
              {sent ? 'Message Sent ✓' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
