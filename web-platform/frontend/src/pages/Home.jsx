import React from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
  { icon: '📚', title: 'Complete Curriculum', body: '12 deep-dive chapters mapping the entire security field, with labs and a self-scoring trainer.', accent: 'var(--accent)' },
  { icon: '🧰', title: "The Consultant's Arsenal", body: '73 pro tools, tiered Low → Ultra across 12 phases, each with a copy-ready command builder.', accent: 'var(--accent-2)' },
  { icon: '🌐', title: 'Lab Tools', body: 'Port scanners, packet capture, recon and web-vuln demos — runnable against your own lab.', accent: '#f59e0b' },
  { icon: '💼', title: 'Consulting Kit', body: 'Scope, rules-of-engagement and report templates that turn skills into billable work.', accent: '#a78bfa' },
];

const STATS = [
  { n: '12', l: 'Chapters' },
  { n: '73', l: 'Arsenal tools' },
  { n: '4', l: 'Skill tiers' },
  { n: '12', l: 'Engagement phases' },
];

function Home() {
  return (
    <div className="container">
      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '64px 0 36px' }}>
        <div className="eyebrow">Zero → Professional</div>
        <h1 style={{ fontSize: 46, margin: '12px 0 10px', letterSpacing: 0.2 }}>
          🛡️ CyberSec Odyssey
        </h1>
        <p className="muted" style={{ fontSize: 18, maxWidth: 640, margin: '0 auto 26px' }}>
          Your complete, hands-on path through modern cybersecurity — learn the whole field,
          build a professional toolkit, and run real consulting engagements.
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Link to="/arsenal" className="btn">🧰 Open the Arsenal</Link>
          <Link to="/tools" className="btn btn-green">🌐 Launch Lab Tools</Link>
          <Link to="/dashboard" className="btn btn-ghost">View Dashboard</Link>
        </div>

        {/* Stats */}
        <div className="grid grid-fit" style={{ maxWidth: 680, margin: '40px auto 0' }}>
          {STATS.map(s => (
            <div key={s.l} className="card-2" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 30, fontWeight: 800, background: 'linear-gradient(90deg,var(--accent),var(--accent-2))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{s.n}</div>
              <div className="muted" style={{ fontSize: 13 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature cards */}
      <section className="grid grid-auto" style={{ marginTop: 10 }}>
        {FEATURES.map(f => (
          <div key={f.title} className="card card-hover">
            <div style={{ fontSize: 26 }}>{f.icon}</div>
            <h3 style={{ margin: '10px 0 6px', color: f.accent }}>{f.title}</h3>
            <p className="muted" style={{ margin: 0, fontSize: 14 }}>{f.body}</p>
          </div>
        ))}
      </section>

      {/* Authorization note */}
      <div className="banner banner-warn" style={{ marginTop: 26 }}>
        ⚠️ <b>Ethics first.</b> Everything here is for learning and for <b>authorized</b> testing only —
        systems you own or have explicit written permission to assess. Unauthorized use is illegal regardless of intent.
      </div>
    </div>
  );
}

export default Home;
