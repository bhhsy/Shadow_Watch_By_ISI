# Shadow Watch — Shadow_Watch_By_ISI

**Independent, free, open-source public-interest cybersecurity monitoring.**

Shadow Watch is a community project intended to help people in Pakistan and worldwide understand publicly disclosed cyber risks. It is not an official government or intelligence-agency system and is not affiliated with or endorsed by Pakistan's Inter-Services Intelligence (ISI) or any other public body.

## MVP v0.1

The first release reads the [CISA Known Exploited Vulnerabilities (KEV) catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), a public global catalog of vulnerabilities known to have been exploited.

- Live retrieval of the public CISA KEV JSON feed
- Search by CVE, vendor, product, or description
- Filter by vendor/project
- Newest-first sorting and NIST NVD detail links
- Responsive dark interface and source attribution

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Data and limitations

- Primary feed: [CISA KEV JSON](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)
- Detail links: [NIST National Vulnerability Database](https://nvd.nist.gov/)
- This is a global source, not a Pakistan-specific incident feed.
- The catalog is not a complete list of all cyber threats and does not prove a particular system is affected.
- Browser requests may be blocked by source availability or cross-origin policy; a small server-side proxy may be needed.

## Safety and editorial principles

- Use public, lawfully accessible sources only.
- Never scan, exploit, access, or interfere with third-party systems.
- Do not collect or republish stolen credentials, private communications, or personal data.
- Link to original evidence and label uncertainty.
- Separate confirmed facts from analysis.
- Keep the service free and open source.

## Roadmap

1. Add official vendor advisories and national CERT public feeds.
2. Add source timestamps, deduplication, and normalized severity metadata.
3. Add verified public scam and phishing advisories with clear confidence labels.
4. Add plain-language explainers and optional privacy-respecting alerts.
5. Add tests, accessibility checks, and deployment documentation.

## License

MIT — see `LICENSE`.
