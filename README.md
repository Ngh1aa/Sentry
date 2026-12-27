# SENTRY — Payment & Wallet Risk Operations Console

> **Practical Fintech UI/UX Product**: A real-time fraud review and risk operations console built for digital wallets, payment gateways, and modern fintech ops teams—unifying alert triage, transaction signals, rule conflicts, and auditable decisions in one workspace.

![Sentry Split Investigation Workspace](assets/preview.png)

---

## 01. The Problem & Product Core

Payment and wallet risk teams review high-stakes events every day: **instant payout account takeovers, cross-border card false positives, automated gift-card testing, and new-device wallet transfers**.

Most growing fintech teams juggle 4–5 disconnected dashboards—their payment gateway, device/IP telemetry, customer KYC profile, rules config, and dispute ledger. Context-switching slows down review times, blocks legitimate travelers, and lets real account takeovers drain balances.

**SENTRY** brings the entire decision loop into one **Split Review Workspace**:
```
[ Review Queue (Left) | Transaction Evidence Workspace (Center) | Review Decision Dock (Right) ]
```
Analysts see risk drivers, spend velocity, card/wallet details, login distance, device checks, recent activity, and triggered rules side by side—then commit an audited action in seconds.

---

## 02. Real-World Scenarios Included

1. **`ALT-8921` — Account Takeover Instant Payout (`HIGH_RISK`)**: SMS password reset followed by a cloud-VPN login from Frankfurt and a $4,850 instant cash-out to a newly linked external bank account.
2. **`ALT-8920` — Verified Traveler False Positive (`RULE_CONFLICT`)**: Trusted Pro cardholder tapping Apple Pay at a Tokyo hotel after booking a flight 2 days earlier—resolving a collision between `RULE-301` (Cross-Border Hold) and `RULE-012` (Trusted Traveler Exemption).
3. **`ALT-8919` — Automated Card Testing (`FROZEN`)**: 34 rapid sub-$10 gift-card checkout probes in 90 seconds from a rotating proxy, auto-contained by velocity controls.
4. **`ALT-8918` — New-Device Rent Transfer (`NEEDS_VERIFICATION`)**: Legitimate-looking $1,250 P2P transfer from a newly upgraded iPhone on the customer's home Wi-Fi, routed for biometric / SMS step-up verification instead of a harsh account freeze.

---

## 03. Information Architecture (IA)

```
SENTRY Console
├── Alert Queue (Hero Split Workspace)
│   └── Alert Detail
│       ├── Risk Score Breakdown (Donut Gauge & Factor Weights)
│       ├── Spend Velocity vs. Normal Curve
│       ├── Card & Wallet Instrument Widget
│       ├── Location & Login Distance Arc
│       ├── Device & Network Check
│       ├── Payment & Session Flow
│       ├── Recent Account Activity Timeline
│       ├── Triggered Rules & Conflict Banner
│       └── Review Decision Dock (Mandatory Rationale + 2-Step Confirm)
├── Cases (SLA Tracking, Notes, Evidence Files, Close/Reopen)
├── Rules Engine (Create/Edit/Clone/Delete, 30-Day Backtest, Conflict Monitor)
├── Customers (Risk Directory, Freeze/Unfreeze, EDD, Watchlist, CSV Export)
├── Analytics (Date Ranges, Typology/Channel Filters, Shift Brief, CSV Export)
└── Audit Log (Append-Only Decision Ledger, Entity Links, Chain Verification)
```

---

## 04. Decision Safety Flow

1. **Triage**: Select an alert from the prioritized queue (supports search, status filters, bulk actions, and keyboard navigation).
2. **Inspect**: Correlate risk breakdown, velocity spike, login distance, device attestation, and triggered rules on one screen.
3. **Justify**: Enter a mandatory written reason (minimum 20 characters; quick tags classify but do not bypass written rationale).
4. **Confirm**: Acknowledge the evidence review in the second-step confirmation panel (visibly flags any override of the suggested action).
5. **Audit & Advance**: Action is written to the audit ledger, queue counters update, and focus moves to the next pending alert.

---

## 05. Tech Stack & Local Setup

Built with zero-framework web standards:
- **Semantic HTML5 & Accessible ARIA Patterns**
- **Custom CSS3 Design Tokens** (Clinical Light Theme: `#F4F6FA` canvas, `#FFFFFF` surfaces, `#322761` primary ink, `#4496C8` & `#FE678A` semantic accents)
- **Vanilla ES6+ JavaScript** (`js/data.js`, `js/store.js`, `js/visuals.js`, `js/app.js`, `js/secondary.js`, `js/accessibility.js`)

```bash
# Clone the repository
git clone https://github.com/Ngh1aa/Sentry.git
cd Sentry

# Serve locally
python -m http.server 4199
```

Open `http://localhost:4199` in your browser.

---

## 06. Product Behaviour (Client-Side Store)

- **Live URL**: https://sentry-xi-lime.vercel.app/ opens signed in as **Hannah Cole** (`hannah.cole@sentryrisk.app` / `Sentry-2026`).
- **Session Persistence**: `js/data.js` seeds `sessionStorage` via `js/store.js`, so decisions, cases, rules, customer actions, and audit entries persist across navigation and reload within the tab.
- **Demo Tools**: Hidden by default; append `?demo=1` to any URL to enable reset and simulated 503 failure testing (`?demo=0` hides it again).
- **QA Suite**:
  ```bash
  py -3 -m http.server 8922 --bind 127.0.0.1
  SENTRY_BASE_URL=http://127.0.0.1:8922 npx playwright test qa/full-prototype.spec.mjs qa/evidence-lens.spec.mjs --workers=1
  BASE_URL=http://127.0.0.1:8922 node qa/control-inventory.mjs
  ```

---

## 07. Author

Designed & engineered by **Đỗ Anh Nghĩa**.
All rights reserved © 2026.
