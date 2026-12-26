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

# <span style="color:#00ff66">SHADOW WATCH</span>

### <span style="color:#00cc55">PUBLIC CYBER THREAT MONITOR</span>

**See the threats. Understand the risk.**

[![Status](https://img.shields.io/badge/STATUS-MVP-00cc55?style=for-the-badge&labelColor=07140b)](https://github.com/bhhsy/Shadow_Watch_By_ISI)
[![License](https://img.shields.io/badge/LICENSE-MIT-00cc55?style=for-the-badge&labelColor=07140b)](LICENSE)
[![Open Source](https://img.shields.io/badge/OPEN-SOURCE-00cc55?style=for-the-badge&labelColor=07140b)](https://github.com/bhhsy/Shadow_Watch_By_ISI)

[**Launch repository**](https://github.com/bhhsy/Shadow_Watch_By_ISI) · [**Report a bug**](https://github.com/bhhsy/Shadow_Watch_By_ISI/issues)

</div>

---

> `[ SYSTEM ONLINE ]`  
> `[ MODE: PUBLIC CYBERSECURITY AWARENESS ]`  
> `[ ACCESS: OPEN ]`  
> `[ DATA POLICY: PUBLIC SOURCES ONLY ]`

## ▌01 — MISSION

Shadow Watch is an **independent, free, open-source public-interest project**. It helps people in Pakistan and around the world understand publicly disclosed cybersecurity risks through source-linked information and plain-language explanations.

Our goal is simple: make useful cyber-threat information easier to find, verify, and understand.

## ▌02 — LIVE DASHBOARD

The current MVP connects to the **CISA Known Exploited Vulnerabilities (KEV)** public catalog.

| Capability | Current status |
|:--|:--:|
| Public CISA KEV feed | 🟢 Implemented |
| Search by CVE, vendor, product, description | 🟢 Implemented |
| Vendor filtering | 🟢 Implemented |
| Newest-first sorting | 🟢 Implemented |
| NIST NVD detail links | 🟢 Implemented |
| Pakistan-focused public advisories | 🟡 Planned |
| Public scam and phishing alerts | 🟡 Planned |
| Confidence and source-verification labels | 🟡 Planned |

**Important:** CISA KEV is a global catalog, not a Pakistan-specific incident feed. A catalog entry does not by itself mean that a particular device or organization is affected.

## ▌03 — SCREEN / INTERFACE

The application uses a dark, responsive interface with green-accented status styling. The dashboard currently displays:

- Vulnerability identifiers (CVE)
- Public descriptions
- Vendor and affected product
- Catalog addition and remediation due dates
- Links to the NIST National Vulnerability Database

## ▌04 — QUICK START

### Requirements
- Node.js 18 or newer
- npm

### Install and run

```bash
# Clone the repository
git clone https://github.com/bhhsy/Shadow_Watch_By_ISI.git

# Enter the project folder
cd Shadow_Watch_By_ISI

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

## ▌05 — DATA SOURCES

We prioritize original, public sources. The first release uses:

| Source | Purpose |
|:--|:--|
| [CISA KEV Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | Known exploited vulnerability records |
| [CISA KEV JSON Feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) | Machine-readable catalog data |
| [NIST NVD](https://nvd.nist.gov/) | Public vulnerability detail pages |

The browser may be unable to retrieve the feed if the source is temporarily unavailable or blocks cross-origin requests. A server-side proxy may be added if needed.

## ▌06 — PRINCIPLES & SAFETY

```text
[ ALLOWED ]
+ Public, lawfully accessible security advisories
+ Responsible vulnerability awareness
+ Source-linked threat explanations
+ Defensive education and prevention

[ NOT ALLOWED ]
- Unauthorized access or scanning of third-party systems
- Exploitation, disruption, or credential attacks
- Stolen credentials or private personal information
- Publishing unverified accusations as facts
```

Every alert should link to its original source. Confirmed facts must be distinguished from analysis, and uncertainty should be visible.

## ▌07 — ROADMAP

- [x] Create the React + Vite MVP
- [x] Connect the public CISA KEV feed
- [x] Add search and vendor filtering
- [x] Add source links and responsive layout
- [ ] Add official vendor and national CERT advisories
- [ ] Add verified public scam and phishing notices
- [ ] Add severity, confidence, and source timestamps
- [ ] Add plain-language explainers
- [ ] Add privacy-respecting alert subscriptions
- [ ] Add automated tests and deployment guide

## ▌08 — CONTRIBUTING

Contributions are welcome. Please open an issue before proposing major changes. For security-related reports, include public source links and avoid sharing secrets, credentials, or personal data.

## ▌09 — DISCLAIMER

**Shadow Watch is an independent community project.** The repository name is a project identifier only. This project is **not an official system of Pakistan's Inter-Services Intelligence (ISI), the Government of Pakistan, or any other government or intelligence agency**, and it is not affiliated with or endorsed by them.

This platform is for public awareness and defensive education. It does not provide classified information, conduct intelligence operations, or access private systems.

## ▌10 — LICENSE

Released under the [MIT License](LICENSE).

---

<div align="center">

**<span style="color:#00ff66">SHADOW WATCH</span> · OPEN SOURCE · PUBLIC AWARENESS**

<sub>Built for a safer, more informed digital world. 🇵🇰</sub>

</div>
