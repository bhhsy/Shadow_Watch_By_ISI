import { useCallback, useEffect, useMemo, useState } from 'react';
import { filterVulnerabilities, formatDate, summarizeCatalog } from './lib.js';

const FEED_URL = 'https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json';
const PAGE_SIZE = 30;
const REFRESH_MS = 30 * 60 * 1000;

function ExternalLink({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

export default function App() {
  const [catalog, setCatalog] = useState(null);
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [vendor, setVendor] = useState('all');
  const [page, setPage] = useState(1);
  const [lastChecked, setLastChecked] = useState(null);

  const loadFeed = useCallback(async ({ quiet = false } = {}) => {
    if (!quiet) setStatus('loading');
    setError('');
    const controller = new AbortController();
    try {
      const response = await fetch(FEED_URL, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        cache: 'no-cache'
      });
      if (!response.ok) throw new Error(`CISA returned HTTP ${response.status}. Please retry shortly.`);
      const data = await response.json();
      if (!Array.isArray(data.vulnerabilities)) throw new Error('The CISA response format was not recognized.');
      setItems(data.vulnerabilities);
      setCatalog({ title: data.title, catalogVersion: data.catalogVersion, dateReleased: data.dateReleased });
      setLastChecked(new Date());
      setStatus('ready');
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'The public feed could not be loaded.');
      setStatus(current => current === 'ready' ? 'ready' : 'error');
    }
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    async function initialLoad() {
      try {
        const response = await fetch(FEED_URL, { headers: { Accept: 'application/json' }, signal: controller.signal, cache: 'no-cache' });
        if (!response.ok) throw new Error(`CISA returned HTTP ${response.status}. Please retry shortly.`);
        const data = await response.json();
        if (!Array.isArray(data.vulnerabilities)) throw new Error('The CISA response format was not recognized.');
        if (!active) return;
        setItems(data.vulnerabilities);
        setCatalog({ title: data.title, catalogVersion: data.catalogVersion, dateReleased: data.dateReleased });
        setLastChecked(new Date());
        setStatus('ready');
      } catch (err) {
        if (!active || err.name === 'AbortError') return;
        setError(err.message || 'The public feed could not be loaded.');
        setStatus('error');
      }
    }
    initialLoad();
    const interval = window.setInterval(() => { if (active) loadFeed({ quiet: true }); }, REFRESH_MS);
    return () => { active = false; controller.abort(); window.clearInterval(interval); };
  }, [loadFeed]);

  const vendors = useMemo(() => [...new Set(items.map(item => item.vendorProject).filter(Boolean))].sort((a,b) => a.localeCompare(b)), [items]);
  const filtered = useMemo(() => filterVulnerabilities(items, query, vendor), [items, query, vendor]);
  const stats = useMemo(() => summarizeCatalog(items), [items]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visibleItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => { setPage(1); }, [query, vendor]);
  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);

  async function copyCve(id) {
    try { await navigator.clipboard.writeText(id); }
    catch { window.prompt('Copy this CVE identifier:', id); }
  }

  return <main className="shell">
    <header className="topbar">
      <a className="brand" href="#top" aria-label="Shadow Watch home"><span className="brand-mark">S</span><span>SHADOW<span className="accent"> WATCH</span></span></a>
      <div className="top-meta"><i className="live-dot" /> PUBLIC THREAT MONITOR</div>
      <ExternalLink href="https://github.com/bhhsy/Shadow_Watch_By_ISI">GitHub ↗</ExternalLink>
    </header>

    <section className="hero" id="top">
      <div className="eyebrow">PAKISTAN & GLOBAL CYBER AWARENESS <span>·</span> OPEN & FREE</div>
      <h1>See the threats.<br /><span>Understand the risk.</span></h1>
      <p className="hero-copy">An independent public-interest project that makes trusted cybersecurity information easier to find, search, and understand. Follow original sources, check affected products, and take informed defensive action.</p>
      <div className="hero-stats" aria-live="polite">
        <div><strong>{status === 'ready' ? stats.total.toLocaleString() : '—'}</strong><span>CATALOG ENTRIES</span></div>
        <div><strong>{status === 'ready' ? stats.vendors.toLocaleString() : '—'}</strong><span>VENDORS / PROJECTS</span></div>
        <div><strong>{status === 'ready' ? formatDate(catalog?.dateReleased) : '—'}</strong><span>SOURCE RELEASE DATE</span></div>
      </div>
    </section>

    <section className="feed-section" aria-labelledby="feed-title" aria-busy={status === 'loading'}>
      <div className="section-heading">
        <div><div className="eyebrow">LIVE PUBLIC SOURCE · CISA KEV</div><h2 id="feed-title">Known exploited vulnerabilities</h2></div>
        <button className="refresh" onClick={() => loadFeed()} disabled={status === 'loading'}>{status === 'loading' ? 'Loading…' : '↻ Refresh catalog'}</button>
      </div>
      <p className="section-copy">CISA’s Known Exploited Vulnerabilities (KEV) catalog identifies vulnerabilities with evidence of exploitation in the wild. It is a global public dataset—not a Pakistan-specific incident feed. A listing alone does not prove that a particular device or organization is affected.</p>
      <div className="source-meta"><span>Catalog version: {catalog?.catalogVersion || '—'}</span><span>Last checked: {lastChecked ? lastChecked.toLocaleString() : 'Waiting for source…'}</span><span>Auto-refreshes every 30 minutes</span></div>

      <div className="filters">
        <label className="search"><span aria-hidden="true">⌕</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search CVE, vendor, product, description…" aria-label="Search vulnerabilities" /></label>
        <label className="vendor-filter"><span className="sr-only">Filter by vendor</span><select value={vendor} onChange={event => setVendor(event.target.value)}><option value="all">All vendors</option>{vendors.map(name => <option key={name} value={name}>{name}</option>)}</select></label>
      </div>

      {status === 'loading' && <div className="notice" role="status">Connecting to the official public CISA feed…</div>}
      {status === 'error' && <div className="notice error" role="alert"><strong>Catalog unavailable.</strong> {error}<button onClick={() => loadFeed()}>Try again</button><p>You can still visit the original source directly: <ExternalLink href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog">CISA KEV catalog ↗</ExternalLink>.</p></div>}
      {error && status === 'ready' && <div className="notice error" role="status">Refresh failed: {error}. The last successfully loaded catalog remains visible.</div>}

      {status === 'ready' && <>
        <div className="results-line"><span>{filtered.length.toLocaleString()} matching records</span><span>Sorted by date added · newest first</span></div>
        <div className="cards">
          {visibleItems.map(item => <article className="threat-card" key={item.cveID}>
            <div className="card-top"><button className="cve copy-button" onClick={() => copyCve(item.cveID)} title="Copy CVE identifier">{item.cveID} <span aria-hidden="true">⧉</span></button><span className="status-tag">KNOWN EXPLOITED</span></div>
            <h3>{item.shortDescription || 'No description supplied by source'}</h3>
            <div className="vendor-line">{item.vendorProject || 'Unknown vendor'} <span>/</span> {item.product || 'Product unspecified'}</div>
            <div className="card-bottom"><span>Added {formatDate(item.dateAdded)}</span><span>CISA due {formatDate(item.dueDate)}</span><ExternalLink href={`https://nvd.nist.gov/vuln/detail/${encodeURIComponent(item.cveID)}`}>NVD details ↗</ExternalLink></div>
            {item.knownRansomwareCampaignUse === 'Known' && <div className="ransomware-note">CISA source flags known ransomware campaign use</div>}
          </article>)}
        </div>
        {filtered.length === 0 && <div className="notice">No matching vulnerabilities. Try a different keyword or vendor.</div>}
        {filtered.length > 0 && <nav className="pagination" aria-label="Catalog pages"><button disabled={page === 1} onClick={() => setPage(value => value - 1)}>← Previous</button><span>Page {page} of {pageCount}</span><button disabled={page === pageCount} onClick={() => setPage(value => value + 1)}>Next →</button></nav>}
      </>}
    </section>

    <section className="learn-section" aria-labelledby="learn-title">
      <div className="eyebrow">HOW TO USE THIS INFORMATION</div><h2 id="learn-title">Awareness is the first defensive step.</h2>
      <div className="learn-grid"><article><span>01</span><h3>Search your products</h3><p>Look for vendor names, product names, and CVE identifiers relevant to the technology you use.</p></article><article><span>02</span><h3>Verify the source</h3><p>Open the linked NIST record and vendor advisory. Check affected versions and official remediation guidance.</p></article><article><span>03</span><h3>Prioritize safely</h3><p>Ask your IT administrator or security team to assess exposure, apply trusted updates, and follow your organization’s change process.</p></article></div>
    </section>

    <footer>
      <div className="footer-brand">SHADOW<span className="accent"> WATCH</span></div>
      <p>Independent, open-source public-interest cybersecurity awareness.</p>
      <p className="disclaimer">This is an independent community project. It is not an official ISI, Government of Pakistan, or other government/intelligence-agency system and is not affiliated with or endorsed by any such agency. Data is retrieved from public sources and remains attributed to its publisher. This dashboard does not scan networks, identify victims, collect private information, or provide incident-response services. Information is educational and is not a substitute for vendor advisories or professional security advice.</p>
      <div className="footer-links"><ExternalLink href="https://www.cisa.gov/known-exploited-vulnerabilities-catalog">CISA KEV source ↗</ExternalLink><ExternalLink href="https://nvd.nist.gov/">NIST NVD ↗</ExternalLink><ExternalLink href="https://github.com/bhhsy/Shadow_Watch_By_ISI/blob/main/LICENSE">MIT license ↗</ExternalLink></div>
      <div className="copyright">Built for public awareness · Open source · Pakistan</div>
    </footer>
  </main>;
}
