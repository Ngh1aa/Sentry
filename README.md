# SENTRY — Smart Delivery Ops

> **Visual-First Dispatch & Fleet Console**: Built with SENTRY's signature Deep Violet palette (`#322761`, `#FE678A`, `#4496C8`) and the UX craft principles from `Ngh1aa/uiux-ai-workspace`—minimal copy, instant visual triage, and 1–2 tap dispatch actions.

## Key Screens & Flows

1. **Live Queue (`#queue/ORD-8921`)**:
   - **Left Rail:** Compact 2-line order cards (`Delayed`, `Reroute`, `OTP`, `Hold`, `Done`) with search and bulk actions.
   - **Center Visual Sheet:** Urgency ring + factor bars, ETA Drift spline curve, Courier Dispatch Card, Live Route Arc, 4-tile GPS/Weather status, and horizontal 3-step delivery progress.
   - **Right Quick Actions:** 1–2 tap instant dispatch (`Reassign Courier`, `Approve & Clear`, `Ping Customer OTP`, `Escalate`, `Mark On Time`) with keyboard shortcuts (`R`, `A`, `V`) and optional quick tags.
2. **Incidents (`#cases`)**: Open SLA recovery incidents, notes, attachments, close/reopen.
3. **Auto-Rules (`#rules`)**: Automated dispatch triggers, conflict detection, and 30-day backtest.
4. **Couriers (`#customers`)**: Fleet & recipient directory with pause/resume and CSV export.
5. **Analytics (`#analytics`)**: Delay volume, reroute rates, weekday heatmap, and CSV export.
6. **Activity (`#audit`)**: Searchable real-time dispatch log with CSV export.

## Local Setup

```bash
python -m http.server 4199
```

Open `http://localhost:4199`. Live demo: https://sentry-xi-lime.vercel.app/

## Author

Designed & engineered by **Đỗ Anh Nghĩa**. All rights reserved © 2026.
