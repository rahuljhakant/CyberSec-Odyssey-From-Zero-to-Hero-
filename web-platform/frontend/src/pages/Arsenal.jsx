import React, { useState, useMemo } from 'react';
import { ARSENAL, TIERS, PHASES } from '../data/arsenal';

const TIER_META = {
  low:   { label: 'Low',   color: '#22c55e', desc: 'Foundational · easy · safe to learn on' },
  med:   { label: 'Med',   color: '#3b82f6', desc: 'Daily-driver professional tools' },
  high:  { label: 'High',  color: '#f59e0b', desc: 'Advanced · requires real skill' },
  ultra: { label: 'Ultra', color: '#ef4444', desc: 'Elite / red-team · heavy authorization' },
};

function buildCmd(tpl, target) {
  if (!tpl) return '';
  const t = (target && target.trim()) ? target.trim() : '<target>';
  return tpl.split('{target}').join(t);
}

function CommandBuilder({ tool, onClose }) {
  const [target, setTarget] = useState('');
  const [copied, setCopied] = useState(false);
  const cmd = buildCmd(tool.cmd, target);
  const needsTarget = (tool.cmd || '').includes('{target}');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) { setCopied(false); }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="row" style={{ gap: 10, marginBottom: 4 }}>
          <span className="badge" style={{ background: TIER_META[tool.tier].color }}>{TIER_META[tool.tier].label}</span>
          <h2 style={{ margin: 0, fontSize: 20 }}>{tool.name}</h2>
          <span onClick={onClose} style={{ marginLeft: 'auto', cursor: 'pointer', color: 'var(--muted)', fontSize: 24, lineHeight: 1 }}>×</span>
        </div>
        <div style={{ color: 'var(--accent-2)', fontSize: 12, marginBottom: 10 }}>{tool.phase}</div>
        <div style={{ color: 'var(--ink-dim)', fontSize: 14, marginBottom: 4 }}>{tool.what}</div>
        <div className="muted" style={{ fontSize: 13, marginBottom: 16 }}><b style={{ color: '#aeb9d8' }}>When:</b> {tool.when}</div>

        {needsTarget && (
          <>
            <label className="label">Target (IP / domain / URL / hash file):</label>
            <input autoFocus className="input" value={target} onChange={e => setTarget(e.target.value)}
              placeholder="e.g., 10.0.0.5 · example.com · https://app.example.com"
              style={{ marginBottom: 16 }} />
          </>
        )}

        <label className="label">Copy-ready command:</label>
        <div style={{ position: 'relative', margin: '6px 0 14px' }}>
          <pre className="terminal" style={{ margin: 0, paddingRight: 92, maxHeight: 180 }}>{cmd || '—'}</pre>
          <button onClick={copy} className={copied ? 'btn btn-green' : 'btn'}
            style={{ position: 'absolute', top: 9, right: 9, padding: '7px 12px', fontSize: 12.5 }}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>

        <div className="banner banner-warn">
          ⚠️ Run this in <b>your own authorized environment</b>, against a target in your <b>signed scope</b> only.
          This app does not execute it for you.
          {tool.runnable && <> It's also a safe lab tool you can run from the <a href="/tools" style={{ color: 'var(--accent-ink)' }}>Tools</a> tab.</>}
        </div>

        {tool.link && tool.link !== '#' && (
          <a href={tool.link} target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginTop: 12, fontSize: 13 }}>
            Official docs / source →
          </a>
        )}
      </div>
    </div>
  );
}

function Arsenal() {
  const [tier, setTier] = useState('all');
  const [phase, setPhase] = useState('all');
  const [q, setQ] = useState('');
  const [active, setActive] = useState(null);

  const filtered = useMemo(() => ARSENAL.filter(t =>
    (tier === 'all' || t.tier === tier) &&
    (phase === 'all' || t.phase === phase) &&
    (q === '' || (t.name + t.what + t.when).toLowerCase().includes(q.toLowerCase()))
  ), [tier, phase, q]);

  const counts = useMemo(() => {
    const c = {};
    TIERS.forEach(t => c[t] = ARSENAL.filter(x => x.tier === t).length);
    return c;
  }, []);

  return (
    <div className="container-wide">
      <div className="page-head">
        <div className="eyebrow">Freelance Toolkit</div>
        <h1 className="page-title">🧰 The Consultant's Arsenal</h1>
        <p className="page-sub">
          {ARSENAL.length} tools across {PHASES.length} engagement phases, tiered Low → Med → High → Ultra.
          Click any tool to build a copy-ready command.
        </p>
      </div>

      <div className="banner banner-warn" style={{ margin: '14px 0 20px' }}>
        ⚠️ <b>Authorization first — always.</b> Every command here is run by <b>you</b>, in your own environment,
        against systems you own or have <b>explicit written permission</b> (signed scope / rules of engagement) to test.
        This app builds commands; it does not fire them. See the <code>consulting/</code> folder for templates.
      </div>

      {/* Tier summary */}
      <div className="grid grid-fit" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', marginBottom: 18 }}>
        {TIERS.map(t => (
          <div key={t} className="card-2 card-hover" onClick={() => setTier(tier === t ? 'all' : t)}
            style={{ border: `1px solid ${tier === t ? TIER_META[t].color : 'var(--line)'}` }}>
            <div className="row" style={{ gap: 8 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: TIER_META[t].color }} />
              <b style={{ fontSize: 15 }}>{TIER_META[t].label}</b>
              <span style={{ marginLeft: 'auto', color: TIER_META[t].color, fontWeight: 700 }}>{counts[t]}</span>
            </div>
            <div className="muted" style={{ fontSize: 12, marginTop: 6 }}>{TIER_META[t].desc}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="row" style={{ marginBottom: 8 }}>
        <div className={'chip' + (tier === 'all' ? ' on' : '')} onClick={() => setTier('all')}>All tiers</div>
        {TIERS.map(t => (
          <div key={t} className={'chip' + (tier === t ? ' on' : '')} onClick={() => setTier(t)}
            style={tier === t ? { background: TIER_META[t].color, borderColor: TIER_META[t].color } : {}}>
            {TIER_META[t].label}
          </div>
        ))}
        <input className="input spacer" value={q} onChange={e => setQ(e.target.value)} placeholder="🔎 search tools…"
          style={{ maxWidth: 220 }} />
      </div>
      <div className="row" style={{ marginBottom: 20 }}>
        <div className={'chip' + (phase === 'all' ? ' on' : '')} onClick={() => setPhase('all')}
          style={phase === 'all' ? { background: 'var(--accent-2)', borderColor: 'var(--accent-2)' } : {}}>All phases</div>
        {PHASES.map(p => (
          <div key={p} className={'chip' + (phase === p ? ' on' : '')} onClick={() => setPhase(phase === p ? 'all' : p)}
            style={phase === p ? { background: 'var(--accent-2)', borderColor: 'var(--accent-2)' } : {}}>{p}</div>
        ))}
      </div>

      <div className="muted" style={{ fontSize: 13, marginBottom: 10 }}>
        Showing <b style={{ color: 'var(--ink)' }}>{filtered.length}</b> tool{filtered.length !== 1 ? 's' : ''}
        <span style={{ marginLeft: 8, color: 'var(--muted-2)' }}>· click a card to build its command</span>
      </div>

      <div className="grid grid-auto">
        {filtered.map((t, i) => (
          <div key={i} className="card card-hover" onClick={() => setActive(t)}
            style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="row" style={{ gap: 8 }}>
              <span className="badge" style={{ background: TIER_META[t.tier].color }}>{TIER_META[t.tier].label}</span>
              <b style={{ fontSize: 15 }}>{t.name}</b>
              {t.runnable && <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--good)', border: '1px solid var(--good)', borderRadius: 6, padding: '1px 6px' }}>LAB-RUNNABLE</span>}
            </div>
            <span style={{ fontSize: 11, color: 'var(--accent-2)' }}>{t.phase}</span>
            <div style={{ fontSize: 13.5, color: 'var(--ink-dim)' }}>{t.what}</div>
            <div className="muted" style={{ fontSize: 12.5 }}><b style={{ color: '#aeb9d8' }}>When:</b> {t.when}</div>
            <div style={{ marginTop: 4, fontSize: 12.5, color: 'var(--accent)', fontWeight: 600 }}>⚡ Build command →</div>
          </div>
        ))}
      </div>

      {active && <CommandBuilder tool={active} onClose={() => setActive(null)} />}
    </div>
  );
}

export default Arsenal;
