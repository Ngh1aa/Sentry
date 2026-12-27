// SENTRY // Payment & Wallet Risk Operations Dataset
// Realistic daily workflows for digital wallets, payment gateways, and fintech ops teams

const SENTRY_DATA = {
  systemMetrics: {
    shift: "Payments Risk Desk",
    analyst: "Hannah Cole",
    analystRole: "Payment Risk Lead",
    openAlertsCount: 3,
    criticalQueueCount: 1,
    mttdSeconds: 42,
    mttrMinutes: 3.4,
    falsePositiveRate: "2.1%",
    totalExaminedToday: 142,
    autoBlockedToday: 1840,
    riskAppetiteThreshold: 75
  },

  alerts: [
    {
      id: "ALT-8921",
      caseId: "CASE-4401",
      customer: {
        id: "CUST-90412",
        name: "Rachel Kim",
        email: "rachel.kim@studio-k.co",
        phone: "+1 (206) 555-0194",
        accountAge: "3y 4m",
        kycLevel: "Verified Business",
        trustTier: "Verified Pro (At Risk)",
        lifetimeVolume: "$148,200",
        priorDisputes: 0,
        activeCards: 2,
        avgMonthlySpend: "$3,600",
        homeLocation: "Seattle, US"
      },
      cardVisual: {
        type: "Business Wallet Visa",
        panMasked: "•••• 8912",
        cardholder: "RACHEL KIM",
        expiry: "08/29",
        gradient: "linear-gradient(135deg, #67080f 0%, #3a1115 100%)",
        brand: "VISA",
        chipColor: "#e9bf8c",
        status: "FLAGGED_FOR_FREEZE"
      },
      transaction: {
        id: "TX-9904218",
        amount: 4850.00,
        currency: "USD",
        amountFormatted: "$4,850.00",
        type: "Instant Bank Payout",
        merchant: "FastPay External Payout ••7741",
        mcc: "4829 — Instant Wallet Payout",
        paymentMethod: "Wallet Balance (•••• 8912)",
        timestamp: "Today 01:14 UTC (6m ago)",
        velocity10m: "$4,850.00",
        velocity24h: "$5,190.00",
        baselineNormal: "$280.00"
      },
      velocityCurve: {
        labels: ["00:15", "00:30", "00:45", "00:55", "01:02", "01:10", "01:14"],
        baselineValues: [180, 240, 210, 260, 290, 250, 280],
        actualValues:   [180, 240, 210, 260, 620, 1450, 4850],
        spikeValue: "$4,850",
        spikeLabel: "INSTANT CASH-OUT SPIKE"
      },
      geoHop: {
        origin: { name: "Seattle (Home)", lat: 47.61, lon: -122.33, ip: "73.118.42.19", country: "US" },
        destination: { name: "Frankfurt (VPN)", lat: 50.11, lon: 8.68, ip: "185.199.104.22", country: "DE" },
        distanceKm: "8,210 km",
        timeDeltaMin: "38 min",
        speedKmh: "12,960 km/h",
        isImpossible: true,
        verdict: "IMPOSSIBLE TRAVEL: Login from Frankfurt 38m after Seattle session"
      },
      beneficiary: {
        name: "External Checking •••• 7741",
        bank: "GreenDot / FastPay Clearing",
        accountNumber: "US-ACH-0210-7741",
        addedAgo: "14m before payout",
        isNew: true,
        riskRating: "UNVERIFIED_NEW_PAYOUT",
        fatfJurisdiction: "Unverified External Bank"
      },
      device: {
        fingerprint: "dev_8c41a9_f02e",
        osReported: "macOS 14.5 (Chrome)",
        actualHardware: "Headless Chrome (Cloud VM)",
        formFactor: "Desktop browser",
        isMismatch: true,
        isTor: false,
        isVpn: true,
        proxyLabel: "Datacenter VPN / Proxy",
        screenRes: "1920x1080 (Remote VM)",
        deviceHistory: "First seen 38 min ago"
      },
      riskSpectrum: {
        totalScore: 91,
        grade: "HIGH_RISK",
        recommendation: "BLOCK & FREEZE ACCOUNT",
        breakdown: [
          { category: "Unrecognized Cloud Device", score: 30, max: 35, color: "#c33737", icon: "laptop" },
          { category: "Impossible Login Distance", score: 26, max: 30, color: "#c33737", icon: "plane" },
          { category: "Instant Cash-Out Spike", score: 20, max: 20, color: "#9a6406", icon: "trendingUp" },
          { category: "Newly Linked Payout Bank", score: 15, max: 15, color: "#038471", icon: "bank" }
        ]
      },
      entityGraph: [
        { from: "Rachel Kim (Wallet)", to: "Balance ••••8912", status: "clean", label: "Owner (3y 4m)" },
        { from: "Balance ••••8912", to: "Frankfurt Cloud VPN", status: "danger", label: "OTP Reset Session" },
        { from: "Frankfurt Cloud VPN", to: "New Bank ••••7741", status: "danger", label: "Instant Payout $4,850" }
      ],
      timeline: [
        { time: "3 mo avg", title: "Normal Account Baseline", desc: "Routine software & supplier payments ($120–$450) from Seattle MacBook", type: "clean" },
        { time: "Today 00:36", title: "SMS Password Reset", desc: "Recovery code triggered after suspicious login attempt", type: "warning" },
        { time: "Today 00:42", title: "New Remote Browser Login", desc: "Frankfurt datacenter IP 185.199.x, headless browser mismatch", type: "critical" },
        { time: "Today 01:00", title: "New Payout Bank Linked", desc: "External checking ••••7741 added immediately after login", type: "critical" },
        { time: "Today 01:14 (NOW)", title: "Instant Payout ($4,850)", desc: "Held in review queue by RULE-402 & RULE-109", type: "current" }
      ],
      triggeredRules: [
        { id: "RULE-402", name: "NEW_PAYOUT_ACCOUNT_GT_3K", severity: "CRITICAL", condition: "PayoutAccountAge < 2h AND TransferAmount > $3,000", action: "Hold payout for analyst review" },
        { id: "RULE-109", name: "IMPOSSIBLE_LOGIN_DISTANCE", severity: "CRITICAL", condition: "LoginDistanceKm / TimeDeltaHours > 900", action: "Require step-up or hold outbound transfer" },
        { id: "RULE-214", name: "DATACENTER_VPN_PAYOUT", severity: "HIGH", condition: "IPType == 'Datacenter/VPN' AND Event == 'InstantPayout'", action: "Flag high risk & route to queue" }
      ],
      status: "HIGH_RISK",
      ruleConflict: false,
      analystDecision: null
    },

    {
      id: "ALT-8920",
      caseId: "CASE-4402",
      customer: {
        id: "CUST-38109",
        name: "David Nguyen",
        email: "david@northstar-design.com",
        phone: "+1 (415) 555-0842",
        accountAge: "4y 6m",
        kycLevel: "Verified Business",
        trustTier: "Trusted Pro",
        lifetimeVolume: "$312,400",
        priorDisputes: 0,
        activeCards: 3,
        avgMonthlySpend: "$6,800",
        homeLocation: "San Francisco, US"
      },
      cardVisual: {
        type: "Multi-Currency Travel Card",
        panMasked: "•••• 4091",
        cardholder: "DAVID NGUYEN",
        expiry: "11/28",
        gradient: "linear-gradient(135deg, #023f35 0%, #015649 100%)",
        brand: "MASTERCARD",
        chipColor: "#dfdcd7",
        status: "RULE_CONFLICT_HOLD"
      },
      transaction: {
        id: "TX-9904215",
        amount: 1640.00,
        currency: "USD",
        amountFormatted: "$1,640.00",
        type: "Card Present / Apple Pay POS",
        merchant: "Shibuya Excel Hotel Tokyo",
        mcc: "7011 — Hotels & Lodging",
        paymentMethod: "Multi-Currency Card (•••• 4091)",
        timestamp: "Today 01:08 UTC (12m ago)",
        velocity10m: "$1,640.00",
        velocity24h: "$1,724.00",
        baselineNormal: "$480.00"
      },
      velocityCurve: {
        labels: ["00:10", "00:25", "00:40", "00:50", "00:58", "01:04", "01:08"],
        baselineValues: [140, 210, 180, 290, 320, 280, 310],
        actualValues:   [140, 210, 180, 290, 320, 364, 1640],
        spikeValue: "$1,640",
        spikeLabel: "HOTEL CHECK-IN AUTH"
      },
      geoHop: {
        origin: { name: "San Francisco (Home)", lat: 37.77, lon: -122.42, ip: "76.102.19.84", country: "US" },
        destination: { name: "Tokyo (Hotel POS)", lat: 35.66, lon: 139.70, ip: "210.148.92.14", country: "JP" },
        distanceKm: "8,280 km",
        timeDeltaMin: "14h 30m",
        speedKmh: "571 km/h",
        isImpossible: false,
        verdict: "PLAUSIBLE TRAVEL: Matches ANA flight ticket bought 2 days ago"
      },
      beneficiary: {
        name: "Shibuya Excel Hotel Tokyo",
        bank: "Sumitomo Mitsui Card Co.",
        accountNumber: "JP-POS-7011-8841",
        addedAgo: "In-person card tap",
        isNew: false,
        riskRating: "VERIFIED_MERCHANT",
        fatfJurisdiction: "Standard Japan"
      },
      device: {
        fingerprint: "dev_applepay_iphone15_4091",
        osReported: "Apple Pay (iPhone 15 Pro)",
        actualHardware: "Biometric Tokenized NFC Tap",
        formFactor: "In-person contactless",
        isMismatch: false,
        isTor: false,
        isVpn: false,
        proxyLabel: "Verified POS Terminal",
        screenRes: "Face ID Verified",
        deviceHistory: "Customer primary phone (14 mo)"
      },
      riskSpectrum: {
        totalScore: 58,
        grade: "RULE_CONFLICT",
        recommendation: "OVERRIDE & ALLOW (VERIFIED TRAVEL)",
        breakdown: [
          { category: "Cross-Border Rule 301", score: 38, max: 40, color: "#9a6406", icon: "alertTriangle" },
          { category: "Trusted Traveler Rule 012", score: -20, max: 20, color: "#038471", icon: "shieldCheck" },
          { category: "Face ID + Known Merchant", score: 4, max: 20, color: "#038471", icon: "bank" },
          { category: "Matches Recent Flight Spend", score: 0, max: 20, color: "#038471", icon: "checkCircle" }
        ]
      },
      entityGraph: [
        { from: "David Nguyen (Pro)", to: "Card ••••4091", status: "clean", label: "Trusted 4y 6m" },
        { from: "Card ••••4091", to: "Apple Pay NFC (Face ID)", status: "clean", label: "Biometric Verified" },
        { from: "Apple Pay NFC (Face ID)", to: "Shibuya Excel Hotel", status: "warning", label: "Rule Conflict Hold" }
      ],
      timeline: [
        { time: "2 days ago", title: "Flight Ticket Purchased", desc: "Booked SFO → HND round-trip on ANA ($1,380) with same card", type: "clean" },
        { time: "14h 30m ago", title: "SFO Airport Coffee", desc: "Verified Apple Pay tap at San Francisco Terminal ($12.40)", type: "clean" },
        { time: "Today 01:08 (NOW)", title: "Hotel Check-In ($1,640)", desc: "RULE-301 cross-border hold collided with RULE-012 traveler exemption", type: "warning" }
      ],
      triggeredRules: [
        { id: "RULE-301", name: "CROSS_BORDER_HIGH_TICKET_HOLD", severity: "HIGH", condition: "Country != HomeCountry AND MCC in [7011, 5732, 5944] AND Amount > $1,000", action: "Hold & route for conflict review" },
        { id: "RULE-012", name: "TRUSTED_TRAVELER_EXEMPTION", severity: "LOW", condition: "TrustTier == 'Trusted Pro' AND AccountAge > 2y AND PriorDisputes == 0", action: "Allow with silent push receipt" }
      ],
      status: "RULE_CONFLICT",
      ruleConflict: true,
      analystDecision: null
    },

    {
      id: "ALT-8919",
      caseId: "CASE-4403",
      customer: {
        id: "CUST-10492",
        name: "Kevin Tran",
        email: "ktran.shop88@tempmail.plus",
        phone: "+1 (512) 555-0812",
        accountAge: "4 days",
        kycLevel: "Basic Email Only",
        trustTier: "New Account",
        lifetimeVolume: "$42.00",
        priorDisputes: 1,
        activeCards: 1,
        avgMonthlySpend: "$0.00",
        homeLocation: "Austin, US"
      },
      cardVisual: {
        type: "Virtual Prepaid Card",
        panMasked: "•••• 1084",
        cardholder: "KEVIN TRAN",
        expiry: "03/27",
        gradient: "linear-gradient(135deg, #211f1c 0%, #383531 100%)",
        brand: "VISA",
        chipColor: "#93908c",
        status: "FROZEN_CARDING"
      },
      transaction: {
        id: "TX-9904209",
        amount: 9.99,
        currency: "USD",
        amountFormatted: "$9.99",
        type: "Online Checkout / Card Probe",
        merchant: "Razer Gold Digital Gift Cards",
        mcc: "5816 — Digital Goods & Gift Cards",
        paymentMethod: "Virtual Card (•••• 1084)",
        timestamp: "Today 01:02 UTC (18m ago)",
        velocity10m: "34 attempts / 90s",
        velocity24h: "86 attempts",
        baselineNormal: "1 tx / week"
      },
      velocityCurve: {
        labels: ["00:55", "00:58", "01:00", "01:01", "01:02", "01:02:30", "01:02:45"],
        baselineValues: [0, 0, 0, 1, 1, 1, 1],
        actualValues:   [0, 2, 6, 14, 24, 30, 34],
        spikeValue: "34 req/90s",
        spikeLabel: "CARD TESTING BURST"
      },
      geoHop: {
        origin: { name: "Austin (Signup)", lat: 30.27, lon: -97.74, ip: "24.155.82.11", country: "US" },
        destination: { name: "Singapore (Proxy)", lat: 1.35, lon: 103.82, ip: "103.214.68.90", country: "SG" },
        distanceKm: "15,820 km",
        timeDeltaMin: "Instant",
        speedKmh: "Automated",
        isImpossible: true,
        verdict: "AUTOMATED SCRIPT: 34 rapid card probes from rotating proxy"
      },
      beneficiary: {
        name: "Razer Gold Digital Store",
        bank: "Stripe Merchant Settlement",
        accountNumber: "MERCH-5816-RAZER",
        addedAgo: "Online checkout",
        isNew: false,
        riskRating: "HIGH_FRAUD_TARGET_MCC",
        fatfJurisdiction: "Digital Gift Cards"
      },
      device: {
        fingerprint: "dev_auto_script_91a",
        osReported: "Windows 11 (Chrome)",
        actualHardware: "Automated Browser Script (Playwright)",
        formFactor: "Automated container",
        isMismatch: true,
        isTor: false,
        isVpn: true,
        proxyLabel: "Rotating Residential Proxy",
        screenRes: "800x600 (Headless)",
        deviceHistory: "Shared across 14 failed cards"
      },
      riskSpectrum: {
        totalScore: 96,
        grade: "HIGH_RISK",
        recommendation: "PERMANENT CARD & ACCOUNT LOCK",
        breakdown: [
          { category: "Rapid Card Testing Burst", score: 38, max: 40, color: "#c33737", icon: "zap" },
          { category: "Automated Script Detected", score: 32, max: 35, color: "#c33737", icon: "laptop" },
          { category: "Disposable Email Signup", score: 16, max: 15, color: "#9a6406", icon: "alertTriangle" },
          { category: "Rotating Proxy IP", score: 10, max: 10, color: "#9a6406", icon: "shield" }
        ]
      },
      entityGraph: [
        { from: "Automated Proxy (SG)", to: "Virtual Card ••••1084", status: "danger", label: "34 CVV / Auth Probes" },
        { from: "Virtual Card ••••1084", to: "Razer Gold Gift Cards", status: "danger", label: "Auto-Blocked by Rule 001" }
      ],
      timeline: [
        { time: "4 days ago", title: "Account Created", desc: "Signed up using disposable email domain @tempmail.plus", type: "warning" },
        { time: "Today 01:00", title: "Small-Amount Card Testing", desc: "34 rapid charges ($1.99–$9.99) attempting digital gift-card top-ups", type: "critical" },
        { time: "Today 01:02 (NOW)", title: "Velocity Limit Tripped", desc: "RULE-001 triggered. Card automatically locked by Sentry Autopilot", type: "critical" }
      ],
      triggeredRules: [
        { id: "RULE-001", name: "RAPID_CARD_TESTING_VELOCITY", severity: "CRITICAL", condition: "AuthAttempts60s > 10 AND AvgAmount < $15", action: "Lock virtual card & block IP" },
        { id: "RULE-509", name: "MULTI_CARD_DEVICE_CLUSTER", severity: "CRITICAL", condition: "DistinctCards24h > 5 ON SameDeviceID", action: "Freeze account & flag cluster" }
      ],
      status: "FROZEN",
      ruleConflict: false,
      analystDecision: "AUTOMATED_FROZEN"
    },

    {
      id: "ALT-8918",
      caseId: "CASE-4404",
      customer: {
        id: "CUST-55201",
        name: "Priya Sharma",
        email: "priya.sharma@brightmail.com",
        phone: "+1 (416) 555-0148",
        accountAge: "2y 1m",
        kycLevel: "Verified Personal",
        trustTier: "Standard Verified",
        lifetimeVolume: "$28,450",
        priorDisputes: 0,
        activeCards: 2,
        avgMonthlySpend: "$1,150",
        homeLocation: "Toronto, CA"
      },
      cardVisual: {
        type: "Personal Wallet Debit",
        panMasked: "•••• 6215",
        cardholder: "PRIYA SHARMA",
        expiry: "05/28",
        gradient: "linear-gradient(135deg, #06488c 0%, #145dac 100%)",
        brand: "VISA",
        chipColor: "#e9bf8c",
        status: "VERIFY_PENDING"
      },
      transaction: {
        id: "TX-9904204",
        amount: 1250.00,
        currency: "CAD",
        amountFormatted: "$1,250.00",
        type: "Instant P2P Wallet Transfer",
        merchant: "Apex Residential Rentals",
        mcc: "6513 — Rent & Property Management",
        paymentMethod: "Wallet Balance (•••• 6215)",
        timestamp: "Today 00:54 UTC (26m ago)",
        velocity10m: "$1,250.00",
        velocity24h: "$1,310.00",
        baselineNormal: "$220.00"
      },
      velocityCurve: {
        labels: ["00:00", "00:10", "00:20", "00:30", "00:40", "00:48", "00:54"],
        baselineValues: [90, 140, 120, 180, 210, 190, 220],
        actualValues:   [90, 140, 120, 180, 210, 250, 1250],
        spikeValue: "$1,250",
        spikeLabel: "NEW DEVICE TRANSFER"
      },
      geoHop: {
        origin: { name: "Toronto (Home)", lat: 43.65, lon: -79.38, ip: "99.241.18.104", country: "CA" },
        destination: { name: "Toronto (Mobile)", lat: 43.66, lon: -79.39, ip: "99.241.18.104", country: "CA" },
        distanceKm: "1.4 km",
        timeDeltaMin: "2h 15m",
        speedKmh: "Local",
        isImpossible: false,
        verdict: "SAME HOME CITY & ISP: Likely phone upgrade, needs 2FA check"
      },
      beneficiary: {
        name: "Apex Residential Rentals Ltd.",
        bank: "RBC Royal Bank",
        accountNumber: "CA-EFT-003-88210",
        addedAgo: "First-time transfer",
        isNew: true,
        riskRating: "STANDARD_BUSINESS",
        fatfJurisdiction: "Verified Canadian Business"
      },
      device: {
        fingerprint: "dev_ios18_new_772b",
        osReported: "iOS 18.2 (Wallet App)",
        actualHardware: "iPhone 16 Pro (Genuine App Attest)",
        formFactor: "Mobile app",
        isMismatch: false,
        isTor: false,
        isVpn: false,
        proxyLabel: "Home ISP (Rogers Canada)",
        screenRes: "Genuine iOS Device",
        deviceHistory: "New device enrolled 22m ago"
      },
      riskSpectrum: {
        totalScore: 66,
        grade: "NEEDS_VERIFICATION",
        recommendation: "REQUEST STEP-UP 2FA",
        breakdown: [
          { category: "Newly Enrolled Phone", score: 28, max: 35, color: "#9a6406", icon: "laptop" },
          { category: "First Transfer to Recipient", score: 22, max: 25, color: "#2170cb", icon: "bank" },
          { category: "Above Typical Transfer Size", score: 16, max: 25, color: "#2170cb", icon: "trendingUp" },
          { category: "Matched Home IP & Genuine App", score: 0, max: 15, color: "#038471", icon: "shieldCheck" }
        ]
      },
      entityGraph: [
        { from: "Priya Sharma (2y 1m)", to: "New iPhone 16 Pro", status: "warning", label: "Enrolled 22m ago" },
        { from: "New iPhone 16 Pro", to: "Home Wi-Fi (Toronto)", status: "clean", label: "Known ISP Match" },
        { from: "Home Wi-Fi (Toronto)", to: "Apex Rentals ($1,250)", status: "warning", label: "Step-Up 2FA Hold" }
      ],
      timeline: [
        { time: "2h 15m ago", title: "Routine Grocery Payment", desc: "Verified tap at Loblaws Toronto ($60.00) on previous iPhone", type: "clean" },
        { time: "Today 00:32", title: "New Phone Sign-In", desc: "Signed into wallet app on iPhone 16 Pro from usual home Wi-Fi", type: "warning" },
        { time: "Today 00:54 (NOW)", title: "Rent Transfer ($1,250)", desc: "Held for biometric or SMS OTP confirmation before releasing funds", type: "current" }
      ],
      triggeredRules: [
        { id: "RULE-208", name: "NEW_DEVICE_FIRST_TRANSFER_GT_1K", severity: "MEDIUM", condition: "DeviceAge < 24h AND TransferAmount > $1,000", action: "Trigger in-app biometric or SMS step-up" }
      ],
      status: "NEEDS_VERIFICATION",
      ruleConflict: false,
      analystDecision: null
    }
  ],

  rulesInventory: [
    {
      id: "RULE-402",
      name: "NEW_PAYOUT_ACCOUNT_GT_3K",
      category: "Account Takeover & Payouts",
      status: "ACTIVE",
      logic: "PayoutAccountAge < 2h AND TransferAmount > $3,000 USD",
      action: "HOLD_TRANSACTION_FOR_ANALYST_QUEUE",
      triggered24h: 38,
      falsePositiveRate: "1.8%",
      author: "Payments Risk Team"
    },
    {
      id: "RULE-109",
      name: "IMPOSSIBLE_LOGIN_DISTANCE",
      category: "Location & Session",
      status: "ACTIVE",
      logic: "LoginDistanceKm(Session_N, Session_N-1) / DeltaHours > 900",
      action: "SUSPEND_SESSION_AND_REQUIRE_STEP_UP",
      triggered24h: 84,
      falsePositiveRate: "3.2%",
      author: "Fraud Engineering"
    },
    {
      id: "RULE-001",
      name: "RAPID_CARD_TESTING_VELOCITY",
      category: "Card Testing & Bots",
      status: "ACTIVE",
      logic: "AuthAttempts60s > 10 AND AvgAmount < $15 FROM SameDeviceOrIP",
      action: "IMMEDIATE_CARD_LOCK_AND_IP_DROP",
      triggered24h: 312,
      falsePositiveRate: "0.1%",
      author: "Automated Edge Controls"
    },
    {
      id: "RULE-301",
      name: "CROSS_BORDER_HIGH_TICKET_HOLD",
      category: "Cross-Border Cards",
      status: "ACTIVE",
      logic: "Country(Tx) != HomeCountry AND MCC in [7011, 5732, 5944] AND Amount > $1,000",
      action: "INTERACTIVE_HOLD",
      triggered24h: 64,
      falsePositiveRate: "12.4%",
      author: "Card Risk Policy",
      hasConflictNotice: "Conflicts with RULE-012 on Trusted Pro accounts"
    },
    {
      id: "RULE-012",
      name: "TRUSTED_TRAVELER_EXEMPTION",
      category: "Customer Experience",
      status: "ACTIVE",
      logic: "TrustTier == 'Trusted Pro' AND AccountAge > 2y AND PriorDisputes == 0",
      action: "BYPASS_FRICTION_SEND_SILENT_SMS",
      triggered24h: 19,
      falsePositiveRate: "0.0%",
      author: "Payments Growth & Risk"
    }
  ],

  auditLog: [
    {
      id: "AUD-99120",
      timestamp: "2026-09-16 01:22:14 UTC",
      actor: "Hannah Cole (Payment Risk Lead)",
      entity: "ALT-8919 / CUST-10492",
      action: "PERMANENT_FREEZE_ACCOUNT",
      rationale: "Confirmed card testing script. 34 rapid gift-card attempts with disposable email and rotating proxy.",
      verdict: "CONFIRMED_FRAUD",
      riskScoreAfter: 96
    },
    {
      id: "AUD-99119",
      timestamp: "2026-09-16 01:04:38 UTC",
      actor: "SENTRY Autopilot Engine",
      entity: "TX-9904209",
      action: "VELOCITY_AUTO_RATE_LIMIT",
      rationale: "Velocity threshold exceeded: 34 card probes in 90 seconds. RULE-001 locked virtual card.",
      verdict: "SYSTEM_CONTAINMENT",
      riskScoreAfter: 96
    },
    {
      id: "AUD-99118",
      timestamp: "2026-09-16 00:32:10 UTC",
      actor: "Sarah Jenkins (Risk Manager)",
      entity: "ALT-8894 / CUST-77219",
      action: "APPROVE_AND_UNFREEZE",
      rationale: "Customer verified purchase via in-app callback. Legitimate laptop order for design agency.",
      verdict: "FALSE_POSITIVE_RESOLVED",
      riskScoreAfter: 12
    }
  ]
};

// ---------------------------------------------------------------------------
// Workflow seed (cases, customers, extra ledger rows, analytics series).
// This file is the single seed for the local data store (js/store.js). User changes
// are written to sessionStorage and never back into this file.
// ---------------------------------------------------------------------------
SENTRY_DATA.cases = [
  { id: "CASE-4401", alertIds: ["ALT-8921"], priority: "P0 CRITICAL", status: "UNDER_REVIEW", owner: "Hannah Cole", queue: "ATO / Payouts", sla: "08m 14s", opened: "18m ago", customerId: "CUST-90412", customer: "Rachel Kim", amount: "$4,850.00", risk: 91, title: "NEW PAYOUT ACCOUNT GT 3K", summary: "Instant bank payout after SMS password reset from remote VPN", notes: [], evidence: [], resolution: null },
  { id: "CASE-4402", alertIds: ["ALT-8920"], priority: "P1 CONFLICT", status: "CONFLICT_TRIAGE", owner: "Hannah Cole", queue: "Travel Exceptions", sla: "32m 00s", opened: "24m ago", customerId: "CUST-38109", customer: "David Nguyen", amount: "$1,640.00", risk: 58, title: "CROSS BORDER HIGH TICKET HOLD", summary: "Apple Pay hotel check-in at Shibuya Excel Hotel Tokyo", notes: [], evidence: [], resolution: null },
  { id: "CASE-4403", alertIds: ["ALT-8919"], priority: "P0 AUTO", status: "CONTAINED", owner: "SENTRY Autopilot", queue: "Card Testing", sla: "COMPLETED", opened: "41m ago", customerId: "CUST-10492", customer: "Kevin Tran", amount: "$9.99", risk: 96, title: "RAPID CARD TESTING VELOCITY", summary: "34 rapid gift-card probes at Razer Gold Digital Store", notes: [], evidence: [], resolution: null },
  { id: "CASE-4404", alertIds: ["ALT-8918"], priority: "P1 VERIFY", status: "AWAITING_CUSTOMER", owner: "Hannah Cole", queue: "Wallet Transfers", sla: "44m 10s", opened: "26m ago", customerId: "CUST-55201", customer: "Priya Sharma", amount: "$1,250.00", risk: 66, title: "NEW DEVICE FIRST TRANSFER GT 1K", summary: "First rent transfer from newly upgraded iPhone on home Wi-Fi", notes: [], evidence: [], resolution: null },
  { id: "CASE-4398", alertIds: [], priority: "P1 HIGH", status: "PENDING_EVIDENCE", owner: "Mina Patel", queue: "Account Takeover", sla: "51m 20s", opened: "11m ago", customerId: "CUST-77219", customer: "Sarah Keene", amount: "$2,890.00", risk: 81, title: "PASSWORD RESET & ELECTRONICS CHECKOUT", summary: "Password reset followed by high-value electronics order",
    drivers: [{ category: "Device reset", score: 29 }, { category: "Credential change", score: 25 }, { category: "Spend anomaly", score: 27 }],
    timeline: [{ time: "00:44", title: "Password reset", desc: "Recovery completed from an unrecognized Android browser." }, { time: "00:52", title: "New device signed in", desc: "Session started without prior wallet cookie history." }, { time: "01:06", title: "Checkout held", desc: "$2,890 electronics checkout routed for manual check." }],
    notes: [{ id: "N-1", author: "Mina Patel", at: "2026-09-16 00:58 UTC", text: "Requested device login history and sent in-app verification prompt." }], evidence: [{ id: "E-1", name: "device-session-log.pdf", addedBy: "Mina Patel", at: "2026-09-16 01:02 UTC" }], resolution: null },
  { id: "CASE-4396", alertIds: [], priority: "P2 MEDIUM", status: "AWAITING_CUSTOMER", owner: "Leo Martins", queue: "Chargebacks", sla: "2h 18m", opened: "36m ago", customerId: "CUST-22018", customer: "Nora Jensen", amount: "$428.50", risk: 58, title: "REPEAT DISPUTE CLUSTER", summary: "Three chargeback disputes filed on digital delivery orders in 14 days",
    drivers: [{ category: "Dispute frequency", score: 22 }, { category: "Same device delivery", score: 18 }, { category: "Account history", score: 18 }],
    timeline: [{ time: "Yesterday", title: "Third dispute filed", desc: "Cardholder disputed a food & subscription order marked delivered." }, { time: "Today 00:18", title: "Pattern flagged", desc: "All three disputed orders came from the same home Wi-Fi and phone." }],
    notes: [], evidence: [], resolution: null },
  { id: "CASE-4391", alertIds: [], priority: "P2 REVIEW", status: "SUPERVISOR_REVIEW", owner: "Sarah Jenkins", queue: "Merchant Risk", sla: "3h 42m", opened: "1h ago", customerId: "MERCH-1182", customer: "GreenWave Ticketing", amount: "$34,600.00", risk: 73, title: "MERCHANT REFUND SPIKE", summary: "Merchant refund ratio jumped 4.2× above 30-day average after event cancellation",
    drivers: [{ category: "Refund surge", score: 31 }, { category: "Payout exposure", score: 24 }, { category: "Rolling reserve check", score: 18 }],
    timeline: [{ time: "23:10", title: "Refund spike begins", desc: "86 ticket refunds triggered within 22 minutes." }, { time: "00:03", title: "Reserve review opened", desc: "Payout reserve threshold crossed; routed to risk manager." }],
    notes: [], evidence: [], resolution: null }
];

SENTRY_DATA.extraCustomers = [
  { id: "CUST-77219", name: "Sarah Keene", email: "s.keene@northline.co", trustTier: "Verified Standard", accountAge: "2y 9m", lifetimeVolume: "$64,240", disputes: 1, risk: 81, segment: "Business Wallet", status: "REVIEW", devices: 4, home: "Chicago, US" },
  { id: "CUST-22018", name: "Nora Jensen", email: "nora.jensen@mailbox.dk", trustTier: "Standard", accountAge: "1y 4m", lifetimeVolume: "$11,980", disputes: 3, risk: 58, segment: "Personal Wallet", status: "MONITOR", devices: 2, home: "Copenhagen, DK" },
  { id: "CUST-66104", name: "Amir Haddad", email: "amir@starlane.ae", trustTier: "Trusted Pro", accountAge: "5y 1m", lifetimeVolume: "$214,320", disputes: 0, risk: 22, segment: "Business Wallet", status: "CLEAR", devices: 3, home: "Dubai, AE" },
  { id: "CUST-51029", name: "Maya Ito", email: "maya@shiro-studio.jp", trustTier: "Verified Standard", accountAge: "3y 7m", lifetimeVolume: "$52,430", disputes: 0, risk: 34, segment: "Business Wallet", status: "CLEAR", devices: 2, home: "Tokyo, JP" }
];

SENTRY_DATA.auditLog.push(
  { id: "AUD-99117", timestamp: "2026-09-15 23:51:12 UTC", actor: "SENTRY Rule Service", entity: "RULE-301", action: "POLICY_EVALUATED", rationale: "Cross-border hotel hold evaluated against Trusted Pro traveler exemption.", verdict: "CONFLICT_ROUTED", riskScoreAfter: 58 },
  { id: "AUD-99116", timestamp: "2026-09-15 23:42:09 UTC", actor: "Mina Patel (Fraud Analyst)", entity: "CASE-4398", action: "EVIDENCE_REQUESTED", rationale: "Requested device session history and sent customer verification prompt before final decision.", verdict: "PENDING_EVIDENCE", riskScoreAfter: 81 },
  { id: "AUD-99115", timestamp: "2026-09-15 23:18:44 UTC", actor: "SENTRY Auth Gateway", entity: "CUST-66104", action: "STEP_UP_PASSED", rationale: "Face ID check completed on the customer's registered phone.", verdict: "ALLOWED_CLEAN", riskScoreAfter: 18 }
);

// Daily operational series: 90 days ending on the scenario date.
// Deterministic (seeded PRNG) so every reset produces identical numbers.
SENTRY_DATA.analyticsDaily = (() => {
  let seed = 4401;
  const rand = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const typologies = ["Account takeover", "Carding / bots", "Friendly fraud", "Merchant abuse"];
  const channels = ["Wire", "Card", "ACH"];
  const end = Date.UTC(2026, 8, 16);
  const rows = [];
  for (let d = 89; d >= 0; d--) {
    const date = new Date(end - d * 86400000).toISOString().slice(0, 10);
    const weekday = new Date(end - d * 86400000).getUTCDay();
    typologies.forEach((typology, ti) => {
      channels.forEach((channel, ci) => {
        const base = [9, 14, 6, 4][ti] * [0.8, 1.4, 0.6][ci] * (weekday === 0 || weekday === 6 ? 0.7 : 1);
        const alerts = Math.max(0, Math.round(base * (0.6 + rand() * 0.9)));
        const blocked = Math.round(alerts * (0.18 + rand() * 0.14));
        const stepUp = Math.round(alerts * (0.05 + rand() * 0.06));
        const escalated = Math.round(alerts * (0.02 + rand() * 0.04));
        rows.push({ date, typology, channel, alerts, blocked, stepUp, escalated, approved: Math.max(0, alerts - blocked - stepUp - escalated) });
      });
    });
  }
  return rows;
})();
SENTRY_DATA.scenarioDate = "2026-09-16";
