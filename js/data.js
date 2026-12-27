// SENTRY // Smart Delivery Ops Dataset
// Visual-first dispatch queue: delayed orders, reroutes, fleet couriers, and SLA rules

const SENTRY_DATA = {
  systemMetrics: {
    shift: "City Dispatch",
    analyst: "Hannah Cole",
    analystRole: "Dispatch Lead",
    openAlertsCount: 3,
    criticalQueueCount: 1,
    mttdSeconds: 28,
    mttrMinutes: 1.8,
    falsePositiveRate: "1.4%",
    totalExaminedToday: 164,
    autoBlockedToday: 42,
    riskAppetiteThreshold: 75
  },

  alerts: [
    {
      id: "ORD-8921",
      legacyId: "ALT-8921",
      caseId: "INC-4401",
      customer: {
        id: "COU-9041",
        name: "Rachel Kim",
        email: "rachel.kim@freshbox.co",
        phone: "+1 (415) 555-0194",
        accountAge: "4.9★ VIP",
        kycLevel: "Express Cold Chain",
        trustTier: "VIP Member",
        lifetimeVolume: "142 orders",
        priorDisputes: 0,
        activeCards: 3,
        avgMonthlySpend: "14 / mo",
        homeLocation: "420 Pine St · Downtown"
      },
      cardVisual: {
        type: "E-Bike #14 · Cold Bag",
        panMasked: "ALEX MENDEZ",
        cardholder: "SF-8912 · 4°C",
        expiry: "4.9★",
        gradient: "linear-gradient(135deg, #322761 0%, #b8254d 100%)",
        brand: "LIVE",
        chipColor: "#fde68a",
        status: "STALLED"
      },
      transaction: {
        id: "DLV-99042",
        amount: 24,
        currency: "MIN",
        amountFormatted: "+24m late",
        type: "Express · Cold Chain",
        merchant: "FreshBox Market",
        mcc: "3 items · Perishable",
        paymentMethod: "E-Bike #14",
        timestamp: "01:14 (6m ago)",
        velocity10m: "+24m",
        velocity24h: "2.8 km",
        baselineNormal: "18m ETA"
      },
      velocityCurve: {
        labels: ["00:50", "00:55", "01:00", "01:04", "01:08", "01:11", "01:14"],
        baselineValues: [10, 12, 14, 15, 16, 17, 18],
        actualValues:   [10, 12, 15, 22, 29, 36, 42],
        spikeValue: "+24 min",
        spikeLabel: "ETA DRIFT"
      },
      geoHop: {
        origin: { name: "Pier 14 Hub", lat: 37.79, lon: -122.39, ip: "ZONE-NE", country: "SF" },
        destination: { name: "Downtown", lat: 37.79, lon: -122.40, ip: "ZONE-DT", country: "SF" },
        distanceKm: "2.8 km",
        timeDeltaMin: "18m left",
        speedKmh: "Stalled",
        isImpossible: true,
        verdict: "Heavy rain jam near Embarcadero"
      },
      device: {
        fingerprint: "3 items · Cold",
        osReported: "Alex M. · E-Bike",
        actualHardware: "Stalled 11m · Pier 14",
        formFactor: "Battery 68%",
        isMismatch: true,
        isTor: false,
        isVpn: true,
        proxyLabel: "Heavy Rain",
        screenRes: "4°C Insulated",
        deviceHistory: "Cold bag · 18m left"
      },
      riskSpectrum: {
        totalScore: 91,
        grade: "HIGH_RISK",
        recommendation: "REASSIGN COURIER",
        breakdown: [
          { category: "Traffic stall", score: 38, max: 40, color: "#fe678a" },
          { category: "Cold chain SLA", score: 32, max: 35, color: "#5c49a8" },
          { category: "VIP priority", score: 21, max: 25, color: "#4496c8" }
        ]
      },
      entityGraph: [
        { from: "FreshBox Hub", to: "Picked up", status: "clean", label: "00:52" },
        { from: "Pier 14", to: "Stalled 11m", status: "danger", label: "Now" },
        { from: "420 Pine St", to: "ETA +24m", status: "warning", label: "Target" }
      ],
      timeline: [
        { time: "00:52", title: "Picked up", desc: "3 cold-chain items scanned", type: "clean" },
        { time: "01:03", title: "Route stalled", desc: "No GPS movement for 11 min", type: "critical" },
        { time: "01:14", title: "SLA alert", desc: "Nearby courier #22 is 400m away", type: "current" }
      ],
      triggeredRules: [
        { id: "RULE-402", name: "COLD_CHAIN_STALL_GT_10M", label: "Cold bag stalled > 10m", severity: "CRITICAL", condition: "11m no movement · 4°C bag" },
        { id: "RULE-109", name: "VIP_SLA_BREACH_RISK", label: "VIP ETA drift > 15m", severity: "HIGH", condition: "+24m over promised window" }
      ],
      status: "HIGH_RISK",
      ruleConflict: false,
      analystDecision: null
    },

    {
      id: "ORD-8920",
      legacyId: "ALT-8920",
      caseId: "INC-4402",
      customer: {
        id: "COU-3810",
        name: "David Nguyen",
        email: "david@northstar.co",
        phone: "+1 (415) 555-0842",
        accountAge: "4.8★ Pro",
        kycLevel: "Scheduled Drop",
        trustTier: "Pro Account",
        lifetimeVolume: "86 orders",
        priorDisputes: 0,
        activeCards: 2,
        avgMonthlySpend: "9 / mo",
        homeLocation: "88 Howard St · SoMa"
      },
      cardVisual: {
        type: "Scooter #09 · Express",
        panMasked: "MAYA CHEN",
        cardholder: "SF-4091 · 24 km/h",
        expiry: "5.0★",
        gradient: "linear-gradient(135deg, #322761 0%, #5c49a8 100%)",
        brand: "LIVE",
        chipColor: "#e2e8f0",
        status: "REROUTE"
      },
      transaction: {
        id: "DLV-99041",
        amount: 6,
        currency: "MIN",
        amountFormatted: "Pin check",
        type: "Priority · Office Drop",
        merchant: "Blue Bottle Roastery",
        mcc: "2 boxes · Fragile",
        paymentMethod: "Scooter #09",
        timestamp: "01:08 (12m ago)",
        velocity10m: "On time",
        velocity24h: "1.9 km",
        baselineNormal: "14m ETA"
      },
      velocityCurve: {
        labels: ["00:54", "00:57", "01:00", "01:02", "01:04", "01:06", "01:08"],
        baselineValues: [8, 10, 11, 12, 13, 14, 14],
        actualValues:   [8, 10, 11, 12, 13, 16, 20],
        spikeValue: "+6 min",
        spikeLabel: "GATE HOLD"
      },
      geoHop: {
        origin: { name: "Ferry Plaza", lat: 37.79, lon: -122.39, ip: "ZONE-FP", country: "SF" },
        destination: { name: "SoMa Loft", lat: 37.78, lon: -122.40, ip: "ZONE-SM", country: "SF" },
        distanceKm: "1.9 km",
        timeDeltaMin: "4m left",
        speedKmh: "24 km/h",
        isImpossible: false,
        verdict: "Arrived · Lobby drop-off approved by recipient"
      },
      device: {
        fingerprint: "2 boxes · Coffee",
        osReported: "Maya C. · Scooter",
        actualHardware: "GPS Verified · At Gate",
        formFactor: "Battery 84%",
        isMismatch: false,
        isTor: false,
        isVpn: false,
        proxyLabel: "Clear Sky",
        screenRes: "Photo Ready",
        deviceHistory: "Lobby pin confirmed"
      },
      riskSpectrum: {
        totalScore: 58,
        grade: "RULE_CONFLICT",
        recommendation: "APPROVE DROP-OFF",
        breakdown: [
          { category: "Pin moved 120m", score: 34, max: 40, color: "#b4690e" },
          { category: "Trusted customer", score: -18, max: 20, color: "#12805c" },
          { category: "Photo proof ready", score: 6, max: 20, color: "#4496c8" }
        ]
      },
      entityGraph: [
        { from: "Blue Bottle", to: "Picked up", status: "clean", label: "00:55" },
        { from: "SoMa Gate", to: "Pin shifted", status: "warning", label: "120m" },
        { from: "Lobby Desk", to: "Ready to drop", status: "clean", label: "Photo" }
      ],
      timeline: [
        { time: "00:55", title: "Picked up", desc: "2 coffee catering boxes", type: "clean" },
        { time: "01:05", title: "Drop pin updated", desc: "Moved 120m to South Lobby", type: "warning" },
        { time: "01:08", title: "Awaiting release", desc: "Courier ready with lobby photo", type: "warning" }
      ],
      triggeredRules: [
        { id: "RULE-301", name: "PIN_SHIFT_GT_100M", label: "Drop pin shifted > 100m", severity: "HIGH", condition: "120m shift to South Lobby" },
        { id: "RULE-012", name: "TRUSTED_LOBBY_DROP", label: "Verified office lobby", severity: "LOW", condition: "0 missing claims · 86 orders" }
      ],
      status: "RULE_CONFLICT",
      ruleConflict: true,
      analystDecision: null
    },

    {
      id: "ORD-8919",
      legacyId: "ALT-8919",
      caseId: "INC-4403",
      customer: {
        id: "COU-1049",
        name: "Kevin Tran",
        email: "ktran@eastside.io",
        phone: "+1 (415) 555-0812",
        accountAge: "New",
        kycLevel: "Standard Parcel",
        trustTier: "Standard",
        lifetimeVolume: "2 orders",
        priorDisputes: 1,
        activeCards: 1,
        avgMonthlySpend: "1 / mo",
        homeLocation: "910 Oak Ave · Eastside"
      },
      cardVisual: {
        type: "Van #03 · Heavy",
        panMasked: "OMAR FARUK",
        cardholder: "SF-1084 · RETURN",
        expiry: "4.7★",
        gradient: "linear-gradient(135deg, #1b1438 0%, #322761 100%)",
        brand: "HOLD",
        chipColor: "#4496c8",
        status: "FROZEN"
      },
      transaction: {
        id: "DLV-99039",
        amount: 3,
        currency: "TRY",
        amountFormatted: "3× failed",
        type: "Signature Required",
        merchant: "TechZone Hub",
        mcc: "1 box · Electronics",
        paymentMethod: "Van #03",
        timestamp: "01:02 (18m ago)",
        velocity10m: "3 attempts",
        velocity24h: "5.4 km",
        baselineNormal: "1 attempt"
      },
      velocityCurve: {
        labels: ["00:35", "00:40", "00:45", "00:50", "00:54", "00:58", "01:02"],
        baselineValues: [10, 12, 14, 15, 16, 17, 18],
        actualValues:   [10, 14, 20, 26, 32, 38, 46],
        spikeValue: "3 fails",
        spikeLabel: "NO ANSWER"
      },
      geoHop: {
        origin: { name: "TechZone Hub", lat: 37.76, lon: -122.41, ip: "ZONE-TZ", country: "SF" },
        destination: { name: "Eastside", lat: 37.77, lon: -122.44, ip: "ZONE-ES", country: "SF" },
        distanceKm: "5.4 km",
        timeDeltaMin: "Return",
        speedKmh: "Paused",
        isImpossible: true,
        verdict: "3 failed doorbells · Auto-return to hub"
      },
      device: {
        fingerprint: "1 box · Laptop",
        osReported: "Omar F. · Van #03",
        actualHardware: "3× Unreachable Door",
        formFactor: "Signature lock",
        isMismatch: true,
        isTor: false,
        isVpn: true,
        proxyLabel: "No Answer",
        screenRes: "Locked Vault",
        deviceHistory: "Returning to TechZone"
      },
      riskSpectrum: {
        totalScore: 96,
        grade: "HIGH_RISK",
        recommendation: "RETURN TO HUB",
        breakdown: [
          { category: "3 failed handoffs", score: 40, max: 40, color: "#fe678a" },
          { category: "High-value parcel", score: 34, max: 35, color: "#5c49a8" },
          { category: "No phone reply", score: 22, max: 25, color: "#4496c8" }
        ]
      },
      entityGraph: [
        { from: "TechZone Hub", to: "Van #03", status: "clean", label: "00:34" },
        { from: "910 Oak Ave", to: "3× No Answer", status: "danger", label: "Blocked" },
        { from: "Return Route", to: "Hub Locker", status: "danger", label: "Auto-Hold" }
      ],
      timeline: [
        { time: "00:34", title: "Dispatched", desc: "High-value electronics parcel", type: "clean" },
        { time: "00:54", title: "3rd failed knock", desc: "Phone unreachable, gate locked", type: "critical" },
        { time: "01:02", title: "Return triggered", desc: "Auto-routed back to TechZone Hub", type: "critical" }
      ],
      triggeredRules: [
        { id: "RULE-001", name: "MAX_ATTEMPTS_RETURN", label: "3 failed attempts → Return", severity: "CRITICAL", condition: "Signature parcel unreachable" }
      ],
      status: "FROZEN",
      ruleConflict: false,
      analystDecision: "Auto-returned to hub after 3 failed attempts"
    },

    {
      id: "ORD-8918",
      legacyId: "ALT-8918",
      caseId: "INC-4404",
      customer: {
        id: "COU-5520",
        name: "Priya Sharma",
        email: "priya@brightmail.com",
        phone: "+1 (415) 555-0148",
        accountAge: "4.9★",
        kycLevel: "Rx Verified",
        trustTier: "Verified",
        lifetimeVolume: "34 orders",
        priorDisputes: 0,
        activeCards: 1,
        avgMonthlySpend: "4 / mo",
        homeLocation: "1450 Market · Midtown"
      },
      cardVisual: {
        type: "E-Bike #22 · MedPack",
        panMasked: "LIAM PATEL",
        cardholder: "SF-6215 · 2m AWAY",
        expiry: "4.9★",
        gradient: "linear-gradient(135deg, #4496c8 0%, #322761 100%)",
        brand: "OTP",
        chipColor: "#fde68a",
        status: "VERIFY"
      },
      transaction: {
        id: "DLV-99038",
        amount: 2,
        currency: "MIN",
        amountFormatted: "2m away",
        type: "Pharmacy · OTP Required",
        merchant: "MedCare Pharmacy",
        mcc: "1 sealed pack · Rx",
        paymentMethod: "E-Bike #22",
        timestamp: "00:54 (26m ago)",
        velocity10m: "2m ETA",
        velocity24h: "1.4 km",
        baselineNormal: "15m ETA"
      },
      velocityCurve: {
        labels: ["00:40", "00:43", "00:46", "00:48", "00:50", "00:52", "00:54"],
        baselineValues: [6, 8, 9, 11, 12, 13, 14],
        actualValues:   [6, 8, 9, 11, 12, 14, 15],
        spikeValue: "2m ETA",
        spikeLabel: "OTP READY"
      },
      geoHop: {
        origin: { name: "MedCare Hub", lat: 37.78, lon: -122.42, ip: "ZONE-MC", country: "SF" },
        destination: { name: "Midtown", lat: 37.77, lon: -122.41, ip: "ZONE-MT", country: "SF" },
        distanceKm: "1.4 km",
        timeDeltaMin: "2m left",
        speedKmh: "On Time",
        isImpossible: false,
        verdict: "Arriving in 2 min · Send handoff OTP"
      },
      device: {
        fingerprint: "1 sealed Rx pack",
        osReported: "Liam P. · E-Bike",
        actualHardware: "GPS Live · 200m Away",
        formFactor: "Battery 91%",
        isMismatch: false,
        isTor: false,
        isVpn: false,
        proxyLabel: "Clear Route",
        screenRes: "Tamper Seal OK",
        deviceHistory: "Awaiting customer OTP"
      },
      riskSpectrum: {
        totalScore: 54,
        grade: "NEEDS_VERIFICATION",
        recommendation: "PING CUSTOMER (OTP)",
        breakdown: [
          { category: "Rx OTP required", score: 32, max: 40, color: "#5c49a8" },
          { category: "2 min to arrival", score: 22, max: 30, color: "#4496c8" }
        ]
      },
      entityGraph: [
        { from: "MedCare", to: "Sealed Pack", status: "clean", label: "00:41" },
        { from: "E-Bike #22", to: "200m away", status: "clean", label: "On time" },
        { from: "Midtown", to: "OTP Handoff", status: "warning", label: "Ping" }
      ],
      timeline: [
        { time: "00:41", title: "Pharmacy pickup", desc: "Tamper-sealed Rx bag scanned", type: "clean" },
        { time: "00:54", title: "Arriving soon", desc: "200m from drop-off · OTP pending", type: "current" }
      ],
      triggeredRules: [
        { id: "RULE-208", name: "RX_HANDOFF_OTP", label: "Pharmacy OTP handoff", severity: "MEDIUM", condition: "Send 4-digit code before drop" }
      ],
      status: "NEEDS_VERIFICATION",
      ruleConflict: false,
      analystDecision: null
    }
  ],

  rulesInventory: [
    {
      id: "RULE-402",
      name: "COLD_CHAIN_STALL_GT_10M",
      category: "Cold Chain & SLA",
      status: "ACTIVE",
      logic: "BagType == 'Cold' AND StationaryMinutes > 10",
      action: "HOLD_TRANSACTION_FOR_ANALYST_QUEUE",
      triggered24h: 18,
      falsePositiveRate: "1.2%",
      author: "Dispatch Ops"
    },
    {
      id: "RULE-109",
      name: "VIP_SLA_BREACH_RISK",
      category: "ETA & Routing",
      status: "ACTIVE",
      logic: "CustomerTier == 'VIP' AND EtaDriftMin > 15",
      action: "SUSPEND_SESSION_AND_REQUIRE_STEP_UP",
      triggered24h: 34,
      falsePositiveRate: "2.4%",
      author: "Routing Engine"
    },
    {
      id: "RULE-001",
      name: "MAX_ATTEMPTS_RETURN",
      category: "Handoff & Returns",
      status: "ACTIVE",
      logic: "FailedAttempts >= 3 AND SignatureRequired == true",
      action: "IMMEDIATE_CARD_LOCK_AND_IP_DROP",
      triggered24h: 12,
      falsePositiveRate: "0.0%",
      author: "Hub Automation"
    },
    {
      id: "RULE-301",
      name: "PIN_SHIFT_GT_100M",
      category: "Drop-Off Safety",
      status: "ACTIVE",
      logic: "PinMoveDistanceMeters > 100 AND OrderValue > $40",
      action: "INTERACTIVE_HOLD",
      triggered24h: 27,
      falsePositiveRate: "9.8%",
      author: "Delivery Quality",
      hasConflictNotice: "Conflicts with RULE-012 on verified office lobbies"
    },
    {
      id: "RULE-012",
      name: "TRUSTED_LOBBY_DROP",
      category: "VIP Experience",
      status: "ACTIVE",
      logic: "CompletedOrders > 25 AND MissingClaims == 0",
      action: "BYPASS_FRICTION_SEND_SILENT_SMS",
      triggered24h: 41,
      falsePositiveRate: "0.0%",
      author: "Customer Ops"
    }
  ],

  auditLog: [
    {
      id: "AUD-99120",
      timestamp: "2026-09-16 01:22:14 UTC",
      actor: "Hannah Cole (Dispatch Lead)",
      entity: "ORD-8919 / COU-1049",
      action: "RETURN_TO_HUB",
      rationale: "3 failed delivery attempts. Parcel routed back to TechZone Hub locker.",
      verdict: "RETURNED",
      riskScoreAfter: 96
    },
    {
      id: "AUD-99119",
      timestamp: "2026-09-16 01:04:38 UTC",
      actor: "SENTRY Auto-Dispatch",
      entity: "ORD-8919",
      action: "AUTO_RETURN_TRIGGERED",
      rationale: "3rd failed doorbell logged by Van #03.",
      verdict: "CONTAINED",
      riskScoreAfter: 96
    },
    {
      id: "AUD-99118",
      timestamp: "2026-09-16 00:32:10 UTC",
      actor: "Sarah Jenkins (Zone Lead)",
      entity: "ORD-8894 / COU-7721",
      action: "REASSIGN_COURIER",
      rationale: "Swapped to E-Bike #19 (300m away). Delivered 4m early.",
      verdict: "ON_TIME",
      riskScoreAfter: 12
    }
  ]
};

SENTRY_DATA.cases = [
  { id: "INC-4401", alertIds: ["ORD-8921"], priority: "P0 CRITICAL", status: "UNDER_REVIEW", owner: "Hannah Cole", queue: "Cold Chain", sla: "08m 14s", opened: "6m ago", customerId: "COU-9041", customer: "Rachel Kim", amount: "+24m late", risk: 91, title: "COLD CHAIN STALL · PIER 14", summary: "FreshBox cold bag stalled 11m in heavy rain", notes: [], evidence: [], resolution: null },
  { id: "INC-4402", alertIds: ["ORD-8920"], priority: "P1 CONFLICT", status: "CONFLICT_TRIAGE", owner: "Hannah Cole", queue: "Office Drop", sla: "12m 00s", opened: "12m ago", customerId: "COU-3810", customer: "David Nguyen", amount: "Pin check", risk: 58, title: "PIN SHIFT · SOMA LOFT", summary: "Lobby drop-off moved 120m; photo ready", notes: [], evidence: [], resolution: null },
  { id: "INC-4403", alertIds: ["ORD-8919"], priority: "P0 AUTO", status: "CONTAINED", owner: "SENTRY Auto-Dispatch", queue: "Returns", sla: "COMPLETED", opened: "18m ago", customerId: "COU-1049", customer: "Kevin Tran", amount: "3× failed", risk: 96, title: "3 FAILED ATTEMPTS · RETURN", summary: "TechZone parcel returning to hub locker", notes: [], evidence: [], resolution: null },
  { id: "INC-4404", alertIds: ["ORD-8918"], priority: "P1 VERIFY", status: "AWAITING_CUSTOMER", owner: "Hannah Cole", queue: "Pharmacy", sla: "02m 10s", opened: "26m ago", customerId: "COU-5520", customer: "Priya Sharma", amount: "2m away", risk: 54, title: "RX OTP HANDOFF · MIDTOWN", summary: "Courier 200m away; waiting on 4-digit OTP", notes: [], evidence: [], resolution: null }
];

SENTRY_DATA.extraCustomers = [
  { id: "COU-7721", name: "Alex Mendez", email: "ebike-14@sentryfleet.app", trustTier: "4.9★ E-Bike", accountAge: "2y 4m", lifetimeVolume: "3,420 drops", disputes: 0, risk: 82, segment: "Downtown Zone", status: "STALLED", devices: 1, home: "Pier 14 · SF" },
  { id: "COU-2201", name: "Maya Chen", email: "scooter-09@sentryfleet.app", trustTier: "5.0★ Scooter", accountAge: "1y 8m", lifetimeVolume: "2,180 drops", disputes: 0, risk: 24, segment: "SoMa Zone", status: "ACTIVE", devices: 1, home: "SoMa · SF" },
  { id: "COU-6610", name: "Liam Patel", email: "ebike-22@sentryfleet.app", trustTier: "4.9★ MedPack", accountAge: "3y 1m", lifetimeVolume: "4,890 drops", disputes: 0, risk: 18, segment: "Midtown Zone", status: "ACTIVE", devices: 1, home: "Midtown · SF" },
  { id: "COU-5102", name: "Omar Faruk", email: "van-03@sentryfleet.app", trustTier: "4.7★ Van", accountAge: "1y 2m", lifetimeVolume: "1,140 drops", disputes: 1, risk: 64, segment: "Eastside Zone", status: "RETURNING", devices: 1, home: "Eastside · SF" }
];

SENTRY_DATA.auditLog.push(
  { id: "AUD-99117", timestamp: "2026-09-15 23:51:12 UTC", actor: "SENTRY Auto-Dispatch", entity: "RULE-301", action: "PIN_CHECK_ROUTED", rationale: "120m lobby pin move matched verified office drop.", verdict: "REVIEW", riskScoreAfter: 58 },
  { id: "AUD-99115", timestamp: "2026-09-15 23:18:44 UTC", actor: "SENTRY OTP Service", entity: "COU-6610", action: "STEP_UP_PASSED", rationale: "Customer confirmed 4-digit pharmacy handoff code.", verdict: "DELIVERED", riskScoreAfter: 12 }
);

SENTRY_DATA.analyticsDaily = (() => {
  let seed = 4401;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const typologies = ["Traffic delay", "Pin mismatch", "Failed handoff", "Weather surge"];
  const channels = ["E-Bike", "Scooter", "Van"];
  const end = Date.UTC(2026, 8, 16);
  const rows = [];
  for (let d = 89; d >= 0; d--) {
    const date = new Date(end - d * 86400000).toISOString().slice(0, 10);
    const weekday = new Date(end - d * 86400000).getUTCDay();
    typologies.forEach((typology, ti) => {
      channels.forEach((channel, ci) => {
        const base = [12, 9, 5, 6][ti] * [1.3, 1.0, 0.7][ci] * (weekday === 0 || weekday === 6 ? 1.25 : 1);
        const alerts = Math.max(0, Math.round(base * (0.65 + rand() * 0.85)));
        const blocked = Math.round(alerts * (0.20 + rand() * 0.14));
        const stepUp = Math.round(alerts * (0.08 + rand() * 0.08));
        const escalated = Math.round(alerts * (0.02 + rand() * 0.04));
        rows.push({ date, typology, channel, alerts, blocked, stepUp, escalated, approved: Math.max(0, alerts - blocked - stepUp - escalated) });
      });
    });
  }
  return rows;
})();
SENTRY_DATA.scenarioDate = "2026-09-16";
