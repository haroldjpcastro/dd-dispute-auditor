# D&D Free-Time Clock & 46 CFR Part 541 / UIIA Dispute Builder

Zero-login, 100% browser-local ocean container Demurrage & Detention (D&D) invoice auditor. Audit every invoice against federal law (**46 CFR Part 541**, §541.5–§541.8) or **UIIA Section E.6** contractual rules before you pay.

## Live Links

- **Live App (GitHub Pages):** https://haroldjpcastro.github.io/dd-dispute-auditor/
- **Live App (Google Apps Script Web App):** https://script.google.com/macros/s/AKfycbxmKh27Fag4JhL6wXkbcZcOzVUaogp2jB3_DnNV5AvOJXnVi0EYp8LLGJdQuT6VZHPxCQ/exec
- **Canonical Implementation Guide:** https://haroldjpcastro.github.io/tools/dd-dispute-auditor/
- **Portfolio Hub:** https://haroldjpcastro.github.io/

## What It Does

1. **Legal Regime Branching (Step 1):** Separates **FMC 46 CFR Part 541** (`BCO / Consignee` §541.7(a) and `NVOCC Pass-Through` §541.7(b) anchored to the underlying carrier/MTO invoice issue date) from **UIIA Section E.6** (contractual equipment-provider billing of motor carriers; IANA standard 60-day billing window unless shortened by verified addendum).
2. **Deterministic Free-Time & Tiered Accrual Clock (Step 2):** Pure UTC date math supporting Working Days (excluding weekends and editable US port holidays) vs. Calendar Days during free time, straight calendar days during accrual, tiered daily rate schedules, open/pre-accrual clock guards, and a live "Ticking Clock" burn guard for open/unreturned containers.
3. **20-Point (20-Clause) 46 CFR §541.6 Statutory Defect Auditor (Step 3):** Starts at `Not Reviewed (N/R)` (never certifies incomplete cases as compliant) across all 5 statutory groups (19 active for imports, 18 active for exports), plus **46 CFR §545.5** operational defense triggers (appointment unavailability, dual-transaction lockouts, chassis shortage, terminal closures, rolled vessel, customs hold mismatch).
4. **Optional Batch Container CSV Importer (Step 4):** Local `PapaParse` upload with flexible column mapping (incl. NVOCC underlying invoice issue date anchor), safe DOM rendering (`textContent`), formula-safe CSV exports, and per-container late-issuance & variance triage.
5. **Formal Dispute Notice & PDF Export Engine (Step 5):** Drafts a citation-backed notice flagging potential dispute grounds, dual-leverage rate variance, evidence checklist, `SAMPLE — NOT FOR SUBMISSION` watermarking on demo exports, and `§541.8(b)` 30-day resolution clock from receipt. Exports via Copy Email, Print-to-PDF (`@media print`), JSON Backup/Restore, formula-safe Summary CSV, and local `localStorage` Case Log.

## Storage & Privacy Boundaries

- **Zero-Upload Guarantee:** No invoice data, container numbers, rates, or CSV files are ever transmitted to any server.
- Optional Case Log is stored strictly in your browser's `localStorage` (`dd_audit_cases_v1`).

## Honest Limitations & Regulatory Notes

- **Not Legal Advice:** This is an educational and operational audit utility, not legal counsel, and does not guarantee invoice dismissal or waiver.
- **46 CFR §541.4 Removal:** On September 23, 2025, the D.C. Circuit vacated 46 CFR §541.4 (formally removed effective December 29, 2025). This app does **not** cite §541.4 as an active bar to billing motor carriers. All other Part 541 requirements (§541.5–§541.8, including §541.6(a)(4)) remain enforced.
- **No Scanned PDF OCR:** Inputs are structured fields or optional CSV exports to avoid flaky browser regex parsing errors.
