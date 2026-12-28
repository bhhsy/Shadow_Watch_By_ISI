<!-- Shadow Watch README | Green terminal theme -->
<div align="center">

<pre>
███████╗██╗  ██╗ █████╗ ██████╗  ██████╗ ██╗    ██╗
██╔════╝██║  ██║██╔══██╗██╔══██╗██╔═══██╗██║    ██║
███████╗███████║███████║██║  ██║██║   ██║██║ █╗ ██║
╚════██║██╔══██║██╔══██║██║  ██║██║   ██║██║███╗██║
███████║██║  ██║██║  ██║██████╔╝╚██████╔╝╚███╔███╔╝
╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝  ╚═════╝  ╚══╝╚══╝
                 S H A D O W   W A T C H
</pre>

# SHADOW WATCH
### PUBLIC CYBERSECURITY AWARENESS DASHBOARD
**See the threats. Understand the risk.**

[![Build and deploy](https://github.com/bhhsy/Shadow_Watch_By_ISI/actions/workflows/deploy.yml/badge.svg)](https://github.com/bhhsy/Shadow_Watch_By_ISI/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-00cc55.svg)](LICENSE)
[![Open Source](https://img.shields.io/badge/Open%20Source-Yes-00cc55.svg)](https://github.com/bhhsy/Shadow_Watch_By_ISI)

[**Open live dashboard**](https://bhhsy.github.io/Shadow_Watch_By_ISI/) · [Repository](https://github.com/bhhsy/Shadow_Watch_By_ISI) · [Report a bug](https://github.com/bhhsy/Shadow_Watch_By_ISI/issues)

</div>

---

> `[ MODE: PUBLIC CYBERSECURITY AWARENESS ]`  
> `[ ACCESS: OPEN ]`  
> `[ DATA POLICY: PUBLIC SOURCES ONLY ]`

## Mission

Shadow Watch is an independent, free, open-source public-interest project. It helps people in Pakistan and around the world find, search, and understand publicly disclosed cybersecurity risks. It is designed to connect users to original sources and encourage safe defensive action.

## What the dashboard does

- Loads the public **CISA Known Exploited Vulnerabilities (KEV)** catalog.
- Searches CVE identifiers, vendors, products, and descriptions.
- Filters records by vendor and sorts newest additions first.
- Shows catalog release/version details and the last successful refresh.
- Refreshes the source automatically every 30 minutes.
- Provides copyable CVE identifiers and direct NIST NVD references.
- Includes pagination, mobile-friendly layout, keyboard focus styles, and accessible status messages.
- Includes plain-language guidance for verifying advisories and prioritizing remediation.
- Runs automated tests and builds/deploys through GitHub Actions.

**Important:** CISA KEV is a global catalog, not a Pakistan-specific incident feed. A listing does not prove a particular device or organization is affected. Confirm affected versions with the vendor's advisory and your own IT/security team.

## Live deployment

The project is configured for GitHub Pages at:

**https://bhhsy.github.io/Shadow_Watch_By_ISI/**

The first automated deployment is being built by GitHub Actions. The URL becomes publicly available after that deployment succeeds and Pages is enabled for the repository. Every push to `main` runs tests and a production build, then deploys the site to GitHub Pages. Pull requests run tests and a build but do not publish the production site. The first deployment may require GitHub Pages to be enabled with **Settings → Pages → Build and deployment → GitHub Actions** if the workflow cannot enable it automatically.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/bhhsy/Shadow_Watch_By_ISI.git
cd Shadow_Watch_By_ISI
npm install
npm run dev
```

Run checks and create a production build:

```bash
npm test
npm run build
npm run preview
```

## Public data sources

| Source | Purpose |
|---|---|
| [CISA KEV Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | Vulnerabilities known to have been exploited |
| [CISA JSON feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) | Machine-readable catalog data |
| [NIST NVD](https://nvd.nist.gov/) | Public CVE detail records |

The feed is retrieved directly by the user's browser. Availability depends on the source service and its cross-origin access policy. If the feed is unavailable, the dashboard displays an error and provides the official catalog link; it does not fabricate or substitute alert data.

## How people can use it

1. Search for the products and vendors they rely on.
2. Open the NIST record and vendor advisory for an identified CVE.
3. Confirm whether their installed product/version is affected.
4. Ask an authorized administrator or security professional to assess exposure and apply vendor-approved updates.
5. Learn about the importance of timely patching and trusted information sources.

## Safety and privacy

- Uses public, lawfully accessible advisory information.
- Does not scan networks, probe devices, or test vulnerabilities.
- Does not collect credentials, private personal data, or victim information.
- Does not provide exploit instructions or unauthorized access functionality.
- Does not claim that every listed vulnerability affects every user.
- Links to original publishers and distinguishes source facts from user interpretation.

## Roadmap

- [x] React + Vite dashboard
- [x] CISA KEV live data integration
- [x] Search, vendor filtering, and newest-first sorting
- [x] Pagination, refresh status, and source references
- [x] Responsive green terminal UI and accessibility basics
- [x] Automated utility tests and GitHub Actions build/deploy workflow
- [ ] Add additional official vendor and national CERT advisories
- [ ] Add source verification and confidence labels
- [ ] Add plain-language vulnerability explainers
- [ ] Add optional, privacy-respecting alert subscriptions

## Contributing

Open an issue for bugs or feature proposals. Contributions should cite trustworthy public sources, avoid exposing secrets or personal data, and remain focused on defensive education. Never submit credentials, private logs, or information obtained without authorization.

## Disclaimer

**Shadow Watch is an independent community project.** The repository name is a project identifier only. This project is **not an official system of Pakistan's Inter-Services Intelligence (ISI), the Government of Pakistan, or any other government or intelligence agency**, and it is not affiliated with or endorsed by them.

The dashboard is for public awareness and defensive education. It does not provide classified information, conduct intelligence operations, or access private systems.

## License

Released under the [MIT License](LICENSE).

<div align="center">

**SHADOW WATCH · OPEN SOURCE · PUBLIC AWARENESS**

<sub>Built for a safer, more informed digital world. 🇵🇰</sub>

</div>
