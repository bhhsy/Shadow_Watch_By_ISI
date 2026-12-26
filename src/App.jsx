import { useEffect, useMemo, useState } from 'react';

const FEED = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json';

function date(value) {
  if (!value) return 'Date unavailable';
  const d = new Date(value + 'T00:00:00');
  return Number.isNaN(d.getTime()) ? value : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(d);
}

export default function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [vendor, setVendor] = useState('all');

  async function loadFeed() {
    setStatus('loading'); setError('');
    try {
      const response = await fetch(FEED, { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('The public feed returned HTTP ' + response.status);
      const data = await response.json();
      if (!Array.isArray(data.vulnerabilities)) throw new Error('Unexpected feed format.');
      setItems(data.vulnerabilities); setStatus('ready');
    } catch (e) { setError(e.message || 'Unable to load the feed.'); setStatus('error'); }
  }

  useEffect(() => { loadFeed(); }, []);
  const vendors = useMemo(() => [...new Set(items.map(x => x.vendorProject).filter(Boolean))].sort(), [items]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(x => (vendor === 'all' || x.vendorProject === vendor) &&
      (!q || [x.cveID, x.vendorProject, x.product, x.shortDescription].join(' ').toLowerCase().includes(q))
    ).sort((a, b) => (b.dateAdded || '').localeCompare(a.dateAdded || ''));
  }, [items, query, vendor]);

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">S</span><span>SHADOW<span className="accent"> WATCH</span></span></a>
      <div className="top-meta"><i className="live-dot" /> PUBLIC THREAT MONITOR</div>
      <a className="github-link" href="https://github.com/bhhsy/Shadow_Watch_By_ISI" target="_blank" rel="noreferrer">GitHub ↗</a>
    </header>
    <section className="hero">
      <div className="eyebrow">PAKISTAN & GLOBAL CYBER AWARENESS <span>·</span> OPEN & FREE</div>
      <h1>See the threats.<br/><span>Understand the risk.</span></h1>
      <p className="hero-copy">An independent public-interest project tracking publicly disclosed cybersecurity risks. We connect people to original sources and explain threats in plain language.</p>
      <div className="hero-stats">
        <div><strong>{status === 'ready' ? items.length.toLocaleString() : '—'}</strong><span>CATALOG ENTRIES</span></div>
        <div><strong>{status === 'ready' ? vendors.length.toLocaleString() : '—'}</strong><span>VENDORS / PROJECTS</span></div>
        <div><strong>PUBLIC</strong><span>DATA SOURCES</span></div>
      </div>
    </section>
    <section className="feed-section">
      <div className="section-heading">
        <div><div className="eyebrow">LIVE SOURCE · CISA KEV</div><h2>Known exploited vulnerabilities</h2></div>
        <button className="refresh" onClick={loadFeed} disabled={status === 'loading'}>{status === 'loading' ? 'Refreshing…' : '↻ Refresh feed'}</button>
      </div>
      <p className="section-copy">The CISA Known Exploited Vulnerabilities catalog lists vulnerabilities known to have been exploited in the wild. It is a global public source, not a Pakistan-specific incident feed. Inclusion does not mean your device or organization is affected.</p>
      <div className="filters">
        <label className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search CVE, vendor, product…"/></label>
        <select value={vendor} onChange={e => setVendor(e.target.value)} aria-label="Filter by vendor"><option value="all">All vendors</option>{vendors.map(v => <option key={v}>{v}</option>)}</select>
      </div>
      {status === 'loading' && <div className="notice">Connecting to the public CISA feed…</div>}
      {status === 'error' && <div className="notice error"><strong>Feed unavailable.</strong> {error}<button onClick={loadFeed}>Try again</button></div>}
      {status === 'ready' && <>
        <div className="results-line"><span>{filtered.length.toLocaleString()} results</span><span>Newest additions first</span></div>
        <div className="cards">{filtered.slice(0, 60).map(item => <article className="threat-card" key={item.cveID}>
          <div className="card-top"><span className="cve">{item.cveID}</span><span className="status-tag">KNOWN EXPLOITED</span></div>
          <h3>{item.shortDescription || 'No description supplied'}</h3>
          <div className="vendor-line">{item.vendorProject || 'Unknown vendor'} <span>/</span> {item.product || 'Product unspecified'}</div>
          <div className="card-bottom"><span>Added {date(item.dateAdded)}</span><span>Due {date(item.dueDate)}</span><a href={'https://nvd.nist.gov/vuln/detail/' + encodeURIComponent(item.cveID)} target="_blank" rel="noreferrer">NVD details ↗</a></div>
        </article>)}</div>
        {filtered.length === 0 && <div className="notice">No matching vulnerabilities. Try another search.</div>}
        {filtered.length > 60 && <p className="limit-note">Showing 60 matches. Search or filter to narrow the catalog.</p>}
      </>}
    </section>
    <footer>
      <div className="footer-brand">SHADOW<span className="accent"> WATCH</span></div>
      <p>Independent, open-source public-interest cybersecurity monitoring.</p>
      <p className="disclaimer">This project is not an official government or intelligence-agency service and is not affiliated with or endorsed by ISI or any other agency. Information is for awareness and education. It is attributed to its original publisher; no private, stolen, or unauthorized data is collected or republished.</p>
      <div className="footer-links"><a href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog" target="_blank" rel="noreferrer">CISA KEV source ↗</a><a href="https://nvd.nist.gov/" target="_blank" rel="noreferrer">NIST NVD ↗</a></div>
    </footer>
  </main>;
}
