/* ==========================================================================
   SENTRY — Shipment Management Dataset (100% Original, Real Lat/Lng Coords)
   ========================================================================== */

window.SENTRY_HUBS = {
  'Los Angeles, US':    { city: 'Los Angeles, US',    addr: 'Pier 400 Freight Gate, CA 90731',      coords: [33.749, -118.270] },
  'San Jose, US':       { city: 'San Jose, US',       addr: '840 Montague Cold Hub, CA 95131',      coords: [37.394, -121.908] },
  'Rotterdam, NL':      { city: 'Rotterdam, NL',      addr: 'Maasvlakte Plaza 14, 3199 DB',         coords: [51.955, 4.025] },
  'Munich, DE':         { city: 'Munich, DE',         addr: 'Gutenbergstr. 22, 85748 Garching',     coords: [48.250, 11.651] },
  'Tokyo, JP':          { city: 'Tokyo, JP',          addr: 'Narita Cargo Term. 4, Chiba 282-0004', coords: [35.772, 140.392] },
  'Singapore, SG':      { city: 'Singapore, SG',      addr: 'Changi Airfreight Ctr, 819462',        coords: [1.364, 103.991] },
  'Chicago, US':        { city: 'Chicago, US',        addr: 'O\'Hare Cargo Bldg 518, IL 60666',     coords: [41.974, -87.907] },
  'Detroit, US':        { city: 'Detroit, US',        addr: '4120 Fort St Logistics, MI 48209',     coords: [42.311, -83.095] },
  'Seattle, US':        { city: 'Seattle, US',        addr: 'Terminal 18 Harbor Island, WA 98134',  coords: [47.579, -122.353] },
  'Vancouver, CA':      { city: 'Vancouver, CA',      addr: '2099 Roberts Bank Way, BC V4M 4G5',    coords: [49.019, -123.162] },
  'Ho Chi Minh, VN':    { city: 'Ho Chi Minh, VN',    addr: 'Cat Lai Port Gate B, Thu Duc City',    coords: [10.761, 106.790] },
  'Da Nang, VN':        { city: 'Da Nang, VN',        addr: 'Tien Sa Logistics Park, Son Tra',      coords: [16.122, 108.221] },
  'Hamburg, DE':        { city: 'Hamburg, DE',        addr: 'Waltershofer Damm 18, 21129 Hamburg',  coords: [53.524, 9.918] },
  'Frankfurt, DE':      { city: 'Frankfurt, DE',      addr: 'CargoCity South Bldg 537, 60549',      coords: [50.037, 8.562] }
};

window.SENTRY_SEED = {
  shipments: [
    {
      id: 'SHP-9042',
      poRefs: 'PO-4418 · PO-4421',
      mode: 'truck',
      modeLabel: 'Road Freight',
      status: 'delayed',
      statusLabel: 'Delayed +42m',
      etaShort: '+42m late',
      etaFull: '28 Dec, 18:10 PST',
      departureTime: '28 Dec, 08:30 PST',
      totalDuration: '9h 40m',
      distanceKm: 562,
      remainingKm: 184,
      nextWaypoint: 'I-5 North · Exit 309',
      nextWaypointDist: '18 km',
      speedKmh: 46,
      delayReason: 'Heavy fog slowdown near Kettleman City corridor',
      origin: { city: 'Los Angeles, US', addr: 'Pier 400 Freight Gate, CA 90731', coords: [33.749, -118.270] },
      destination: { city: 'San Jose, US', addr: '840 Montague Cold Hub, CA 95131', coords: [37.394, -121.908] },
      routeCoords: [
        [33.749, -118.270],
        [34.420, -118.597],
        [35.373, -119.018],
        [36.008, -119.961],
        [36.968, -121.028],
        [37.394, -121.908]
      ],
      progressIdx: 3,
      carrier: 'Pacific Cold Freight',
      manager: { name: 'Marcus Vance', initials: 'MV', role: 'Route Manager', phone: '+1 (310) 555-0148', email: 'm.vance@pacificcold.example' },
      swapOption: { carrier: 'Sierra Express #19', manager: 'Elena Rostova', etaGain: 'Saves 35 min', coords: [36.12, -120.11] },
      vehicle: {
        type: 'truck',
        code: 'E-420',
        name: 'Nordic E-Hauler 420',
        plate: 'CA-8492-FR',
        spacePct: 82,
        weightKg: '6,840 kg',
        temp: '2.4 °C · Cold'
      },
      stops: [
        { name: 'Pier 400 Freight Gate, Los Angeles', time: '28 Dec, 08:30', state: 'done' },
        { name: 'Tejon Pass Weigh Station', time: '28 Dec, 10:45', state: 'done' },
        { name: 'Kettleman City Relay (Fog Advisory)', time: '28 Dec, 14:15', state: 'current' },
        { name: 'San Jose Cold Hub — Dock 4', time: 'Est. 28 Dec, 18:10', state: 'upcoming' }
      ],
      cargoItems: [
        { sku: 'BIO-8812', name: 'Biologic Cold-Pack Vials', qty: '140 crates', weight: '3,200 kg', handling: '2–4 °C' },
        { sku: 'ORG-3104', name: 'Organic Fresh Produce Pallets', qty: '18 pallets', weight: '3,640 kg', handling: '4 °C' }
      ],
      documents: [
        { id: 'BOL-9042', title: 'Bill of Lading #9042', type: 'PDF · 420 KB', updated: '28 Dec, 08:25', status: 'Signed' },
        { id: 'TMP-9042', title: 'Cold-Chain Telemetry Log', type: 'CSV · 118 KB', updated: '28 Dec, 14:10', status: 'Live' },
        { id: 'INV-9042', title: 'Freight Invoice #FT-9042', type: 'PDF · 215 KB', updated: '28 Dec, 09:00', status: 'Approved' }
      ],
      activity: [
        { author: 'Marcus Vance', initials: 'MV', role: 'Carrier', time: '28 Dec, 14:12', text: 'Reduced speed to 46 km/h due to Tule fog on I-5 north of Lost Hills. Cold-chain unit holding steady at 2.4 °C.' },
        { author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, 11:04', text: 'Confirmed Dock 4 priority unloading window with San Jose Cold Hub.' },
        { author: 'SENTRY Auto-Sync', initials: 'SY', role: 'System', time: '28 Dec, 08:30', text: 'Departed Pier 400 Freight Gate with sealed manifest BOL-9042.' }
      ]
    },
    {
      id: 'SHP-9038',
      poRefs: 'PO-4390 · PO-4394',
      mode: 'truck',
      modeLabel: 'Road Freight',
      status: 'transit',
      statusLabel: 'In transit',
      etaShort: '4h 15m',
      etaFull: '29 Dec, 07:45 CET',
      departureTime: '28 Dec, 09:00 CET',
      totalDuration: '22h 45m',
      distanceKm: 836,
      remainingKm: 312,
      nextWaypoint: 'A3 · Würzburg East',
      nextWaypointDist: '24 km',
      speedKmh: 82,
      delayReason: '',
      origin: { city: 'Rotterdam, NL', addr: 'Maasvlakte Plaza 14, 3199 DB', coords: [51.955, 4.025] },
      destination: { city: 'Munich, DE', addr: 'Gutenbergstr. 22, 85748 Garching', coords: [48.250, 11.651] },
      routeCoords: [
        [51.955, 4.025],
        [51.441, 6.762],
        [50.110, 8.682],
        [49.791, 9.953],
        [49.013, 10.950],
        [48.250, 11.651]
      ],
      progressIdx: 3,
      carrier: 'RhineLine Transport',
      manager: { name: 'Clara Lindqvist', initials: 'CL', role: 'EU Dispatch Lead', phone: '+31 10 555 0192', email: 'c.lindqvist@rhineline.example' },
      swapOption: null,
      vehicle: {
        type: 'truck',
        code: 'EU-380',
        name: 'EuroCargo Twin-Axle 380',
        plate: 'NL-409-TR',
        spacePct: 74,
        weightKg: '9,120 kg',
        temp: '18.0 °C · Dry'
      },
      stops: [
        { name: 'Rotterdam Maasvlakte Terminal', time: '28 Dec, 09:00', state: 'done' },
        { name: 'Duisburg Border Check', time: '28 Dec, 12:20', state: 'done' },
        { name: 'Frankfurt A3 Relay', time: '28 Dec, 15:40', state: 'done' },
        { name: 'Würzburg East Corridor', time: '28 Dec, 17:15', state: 'current' },
        { name: 'Munich Logistics Park', time: 'Est. 29 Dec, 07:45', state: 'upcoming' }
      ],
      cargoItems: [
        { sku: 'SOL-5020', name: 'Solar Inverter Modules Gen-4', qty: '48 units', weight: '5,760 kg', handling: 'Shock-sensor' },
        { sku: 'CNC-1940', name: 'Precision Servo Actuators', qty: '24 crates', weight: '3,360 kg', handling: 'Dry secure' }
      ],
      documents: [
        { id: 'CMR-9038', title: 'EU CMR Consignment Note', type: 'PDF · 380 KB', updated: '28 Dec, 08:50', status: 'Verified' },
        { id: 'INV-9038', title: 'Freight Invoice #EU-9038', type: 'PDF · 195 KB', updated: '28 Dec, 09:15', status: 'Paid' }
      ],
      activity: [
        { author: 'Clara Lindqvist', initials: 'CL', role: 'Carrier', time: '28 Dec, 15:52', text: 'Cleared Frankfurt relay right on schedule. Driver taking mandatory 45m rest stop near Würzburg.' },
        { author: 'SENTRY Auto-Sync', initials: 'SY', role: 'System', time: '28 Dec, 09:00', text: 'Departed Rotterdam Europoort Bay 14.' }
      ]
    },
    {
      id: 'SHP-9035',
      poRefs: 'PO-4361 · MED-09',
      mode: 'plane',
      modeLabel: 'Air Freight',
      status: 'customs',
      statusLabel: 'Customs check',
      etaShort: 'Approval req.',
      etaFull: '29 Dec, 02:15 SGT',
      departureTime: '28 Dec, 13:20 JST',
      totalDuration: '13h 55m',
      distanceKm: 5348,
      remainingKm: 1920,
      nextWaypoint: 'Changi Customs Bay 2',
      nextWaypointDist: 'Airway M750',
      speedKmh: 840,
      delayReason: 'HS-Code dual-use certificate pending Ops Lead sign-off',
      origin: { city: 'Tokyo, JP', addr: 'Narita Cargo Term. 4, Chiba 282-0004', coords: [35.772, 140.392] },
      destination: { city: 'Singapore, SG', addr: 'Changi Airfreight Ctr, 819462', coords: [1.364, 103.991] },
      routeCoords: [
        [35.772, 140.392],
        [29.100, 131.800],
        [21.400, 121.200],
        [12.800, 113.500],
        [1.364, 103.991]
      ],
      progressIdx: 3,
      carrier: 'SkyBridge Cargo',
      manager: { name: 'Kenji Takahashi', initials: 'KT', role: 'Air Freight Ops', phone: '+81 3 5550 1824', email: 'k.takahashi@skybridge.example' },
      swapOption: null,
      vehicle: {
        type: 'plane',
        code: 'SB-740',
        name: 'AERO-740F Widebody',
        plate: 'JA-740F',
        spacePct: 91,
        weightKg: '14,200 kg',
        temp: '15.0 °C · Pressurized'
      },
      stops: [
        { name: 'Narita Air Cargo Terminal 4', time: '28 Dec, 13:20', state: 'done' },
        { name: 'Taipei FIR Checkpoint', time: '28 Dec, 16:40', state: 'done' },
        { name: 'South China Sea Corridor', time: '28 Dec, 19:05', state: 'current' },
        { name: 'Changi Airfreight Center (Pre-clearance)', time: 'Est. 29 Dec, 02:15', state: 'upcoming' }
      ],
      cargoItems: [
        { sku: 'MED-4088', name: 'Diagnostic Optical Scanners', qty: '16 cases', weight: '4,800 kg', handling: 'Fragile Air' },
        { sku: 'CHP-7721', name: 'Wafer Fab Sensor Kits', qty: '60 boxes', weight: '9,400 kg', handling: 'ESD Safe' }
      ],
      documents: [
        { id: 'AWB-9035', title: 'Air Waybill #740-9035', type: 'PDF · 510 KB', updated: '28 Dec, 13:05', status: 'Signed' },
        { id: 'CUS-9035', title: 'SG Customs HS-9027 Form', type: 'PDF · 290 KB', updated: '28 Dec, 17:30', status: 'Needs Approval' }
      ],
      activity: [
        { author: 'Kenji Takahashi', initials: 'KT', role: 'Carrier', time: '28 Dec, 17:32', text: 'Singapore Customs requested Ops Lead pre-clearance sign-off on HS-9027 diagnostic scanners to avoid apron hold.' },
        { author: 'SENTRY Auto-Sync', initials: 'SY', role: 'System', time: '28 Dec, 13:20', text: 'Flight SB-740 airborne from Tokyo Narita.' }
      ]
    },
    {
      id: 'SHP-9029',
      poRefs: 'PO-4312',
      mode: 'van',
      modeLabel: 'Express Van',
      status: 'transit',
      statusLabel: 'In transit',
      etaShort: '2h 05m',
      etaFull: '28 Dec, 19:30 EST',
      departureTime: '28 Dec, 13:45 CST',
      totalDuration: '4h 45m',
      distanceKm: 454,
      remainingKm: 162,
      nextWaypoint: 'I-94 East · Kalamazoo',
      nextWaypointDist: '12 km',
      speedKmh: 96,
      delayReason: '',
      origin: { city: 'Chicago, US', addr: 'O\'Hare Cargo Bldg 518, IL 60666', coords: [41.974, -87.907] },
      destination: { city: 'Detroit, US', addr: '4120 Fort St Logistics, MI 48209', coords: [42.311, -83.095] },
      routeCoords: [
        [41.974, -87.907],
        [41.653, -86.905],
        [42.291, -85.587],
        [42.280, -83.743],
        [42.311, -83.095]
      ],
      progressIdx: 2,
      carrier: 'GreatLakes Dispatch',
      manager: { name: 'Nadia Okafor', initials: 'NO', role: 'Fleet Supervisor', phone: '+1 (312) 555-0174', email: 'n.okafor@greatlakes.example' },
      swapOption: null,
      vehicle: {
        type: 'van',
        code: 'EV-L3',
        name: 'VoltVan Sprinter L3',
        plate: 'IL-209-EV',
        spacePct: 64,
        weightKg: '1,420 kg',
        temp: '5.0 °C · Chilled'
      },
      stops: [
        { name: 'Chicago O\'Hare Cargo Bldg 518', time: '28 Dec, 13:45', state: 'done' },
        { name: 'Michigan City Fast Charge', time: '28 Dec, 15:10', state: 'done' },
        { name: 'Kalamazoo I-94 Corridor', time: '28 Dec, 17:15', state: 'current' },
        { name: 'Detroit Metro Depot', time: 'Est. 28 Dec, 19:30', state: 'upcoming' }
      ],
      cargoItems: [
        { sku: 'LAB-1180', name: 'Clinical Reagent Cartridges', qty: '92 cases', weight: '1,420 kg', handling: '2–8 °C' }
      ],
      documents: [
        { id: 'MAN-9029', title: 'Express Manifest #9029', type: 'PDF · 180 KB', updated: '28 Dec, 13:40', status: 'Signed' }
      ],
      activity: [
        { author: 'Nadia Okafor', initials: 'NO', role: 'Carrier', time: '28 Dec, 15:25', text: 'Battery at 88% after 15-min top-up in Michigan City. Clear road conditions ahead.' }
      ]
    },
    {
      id: 'SHP-9019',
      poRefs: 'PO-4288 · VN-04',
      mode: 'truck',
      modeLabel: 'Road Freight',
      status: 'transit',
      statusLabel: 'In transit',
      etaShort: '6h 40m',
      etaFull: '29 Dec, 08:00 ICT',
      departureTime: '28 Dec, 06:15 ICT',
      totalDuration: '25h 45m',
      distanceKm: 928,
      remainingKm: 340,
      nextWaypoint: 'QL1A · Quy Nhon Hub',
      nextWaypointDist: '29 km',
      speedKmh: 68,
      delayReason: '',
      origin: { city: 'Ho Chi Minh, VN', addr: 'Cat Lai Port Gate B, Thu Duc City', coords: [10.761, 106.790] },
      destination: { city: 'Da Nang, VN', addr: 'Tien Sa Logistics Park, Son Tra', coords: [16.122, 108.221] },
      routeCoords: [
        [10.761, 106.790],
        [10.980, 108.100],
        [12.238, 109.196],
        [13.782, 109.219],
        [15.120, 108.800],
        [16.122, 108.221]
      ],
      progressIdx: 3,
      carrier: 'VietRoute Logistics',
      manager: { name: 'Minh Hoang', initials: 'MH', role: 'Regional Lead', phone: '+84 28 5550 9120', email: 'm.hoang@vietroute.example' },
      swapOption: null,
      vehicle: {
        type: 'truck',
        code: 'VR-340',
        name: 'V-Freight Heavy 340',
        plate: '51C-892.41',
        spacePct: 79,
        weightKg: '8,450 kg',
        temp: '21.0 °C · Dry'
      },
      stops: [
        { name: 'Cat Lai Port Gate B, Ho Chi Minh', time: '28 Dec, 06:15', state: 'done' },
        { name: 'Nha Trang Highway Rest Hub', time: '28 Dec, 13:50', state: 'done' },
        { name: 'Quy Nhon Transfer Checkpoint', time: '28 Dec, 18:20', state: 'current' },
        { name: 'Tien Sa Logistics Park, Da Nang', time: 'Est. 29 Dec, 08:00', state: 'upcoming' }
      ],
      cargoItems: [
        { sku: 'AUD-6401', name: 'Studio Monitor Acoustic Panels', qty: '120 cartons', weight: '4,200 kg', handling: 'Dry upright' },
        { sku: 'PWR-2290', name: 'Smart Grid Battery Enclosures', qty: '34 pallets', weight: '4,250 kg', handling: 'Hazmat Class 9' }
      ],
      documents: [
        { id: 'VN-9019', title: 'Domestic Waybill #VN-9019', type: 'PDF · 310 KB', updated: '28 Dec, 06:00', status: 'Signed' }
      ],
      activity: [
        { author: 'Minh Hoang', initials: 'MH', role: 'Carrier', time: '28 Dec, 18:10', text: 'Passed Nha Trang weighbridge with zero issues. Smooth highway flow toward Quy Nhon.' }
      ]
    },
    {
      id: 'SHP-9024',
      poRefs: 'PO-4250 · SEA-12',
      mode: 'ship',
      modeLabel: 'Ocean Feeder',
      status: 'delivered',
      statusLabel: 'Delivered',
      etaShort: 'Completed',
      etaFull: '28 Dec, 11:20 PST',
      departureTime: '27 Dec, 19:00 PST',
      totalDuration: '16h 20m',
      distanceKm: 238,
      remainingKm: 0,
      nextWaypoint: 'Deltaport Berth 3',
      nextWaypointDist: 'Docked',
      speedKmh: 0,
      delayReason: '',
      origin: { city: 'Seattle, US', addr: 'Terminal 18 Harbor Island, WA 98134', coords: [47.579, -122.353] },
      destination: { city: 'Vancouver, CA', addr: '2099 Roberts Bank Way, BC V4M 4G5', coords: [49.019, -123.162] },
      routeCoords: [
        [47.579, -122.353],
        [48.110, -122.760],
        [48.550, -123.090],
        [49.019, -123.162]
      ],
      progressIdx: 3,
      carrier: 'Cascadia Marine',
      manager: { name: 'David Reyes', initials: 'DR', role: 'Port Coordinator', phone: '+1 (206) 555-0136', email: 'd.reyes@cascadiamarine.example' },
      swapOption: null,
      vehicle: {
        type: 'ship',
        code: 'MV-02',
        name: 'MV Sound Feeder II',
        plate: 'IMO-984210',
        spacePct: 100,
        weightKg: '38,600 kg',
        temp: 'Ambient · Container'
      },
      stops: [
        { name: 'Seattle Terminal 18', time: '27 Dec, 19:00', state: 'done' },
        { name: 'Strait of Juan de Fuca', time: '28 Dec, 03:15', state: 'done' },
        { name: 'Vancouver Deltaport Berth 3', time: '28 Dec, 11:20', state: 'done' }
      ],
      cargoItems: [
        { sku: 'IND-7090', name: 'Modular Warehouse Racking Kits', qty: '4 TEU', weight: '38,600 kg', handling: 'Containerized' }
      ],
      documents: [
        { id: 'POD-9024', title: 'Signed Proof of Delivery', type: 'PDF · 490 KB', updated: '28 Dec, 11:24', status: 'Signed' }
      ],
      activity: [
        { author: 'David Reyes', initials: 'DR', role: 'Port Ops', time: '28 Dec, 11:24', text: 'All 4 containers unloaded and cleared at Berth 3. Proof of delivery signed.' }
      ]
    }
  ],

  inventory: [
    {
      sku: 'BIO-8812',
      name: 'Biologic Cold-Pack Vials',
      subtitle: '2–4 °C insulated medical batch',
      category: 'Cold chain',
      warehouse: 'San Jose Cold Hub',
      shipper: 'NorthStar BioLabs',
      stock: 420,
      price: '$285',
      updated: '28 Dec, 2026',
      weight: '22.8 kg / crate',
      dimensions: '60 × 40 × 35 cm',
      tempRange: '2 °C – 4 °C',
      linkedShipment: 'SHP-9042'
    },
    {
      sku: 'SOL-5020',
      name: 'Solar Inverter Modules Gen-4',
      subtitle: '12kW hybrid commercial grade',
      category: 'Industrial',
      warehouse: 'Rotterdam Hub B',
      shipper: 'Helios Grid GmbH',
      stock: 118,
      price: '$1,140',
      updated: '28 Dec, 2026',
      weight: '120 kg / unit',
      dimensions: '88 × 54 × 28 cm',
      tempRange: 'Ambient dry',
      linkedShipment: 'SHP-9038'
    },
    {
      sku: 'MED-4088',
      name: 'Diagnostic Optical Scanners',
      subtitle: 'High-precision clinical imaging',
      category: 'Medical',
      warehouse: 'Narita Air Vault',
      shipper: 'Koto MedTech Co.',
      stock: 34,
      price: '$4,620',
      updated: '27 Dec, 2026',
      weight: '300 kg / case',
      dimensions: '110 × 80 × 95 cm',
      tempRange: '15 °C – 22 °C',
      linkedShipment: 'SHP-9035'
    },
    {
      sku: 'CHP-7721',
      name: 'Wafer Fab Sensor Kits',
      subtitle: 'ESD-shielded cleanroom packs',
      category: 'Electronics',
      warehouse: 'Changi Freezone',
      shipper: 'Aether Silicon SG',
      stock: 265,
      price: '$890',
      updated: '27 Dec, 2026',
      weight: '156 kg / box',
      dimensions: '75 × 55 × 45 cm',
      tempRange: '18 °C · Low humidity',
      linkedShipment: 'SHP-9035'
    },
    {
      sku: 'LAB-1180',
      name: 'Clinical Reagent Cartridges',
      subtitle: 'Express chilled diagnostic packs',
      category: 'Cold chain',
      warehouse: 'Chicago O\'Hare Hub',
      shipper: 'Midwest Diagnostics',
      stock: 512,
      price: '$145',
      updated: '26 Dec, 2026',
      weight: '15.4 kg / case',
      dimensions: '48 × 32 × 28 cm',
      tempRange: '2 °C – 8 °C',
      linkedShipment: 'SHP-9029'
    },
    {
      sku: 'PWR-2290',
      name: 'Smart Grid Battery Enclosures',
      subtitle: 'IP66 modular energy packs',
      category: 'Industrial',
      warehouse: 'Cat Lai Depot VN',
      shipper: 'Mekong Power Systems',
      stock: 86,
      price: '$1,580',
      updated: '26 Dec, 2026',
      weight: '125 kg / pallet',
      dimensions: '120 × 80 × 70 cm',
      tempRange: 'Ambient · Class 9',
      linkedShipment: 'SHP-9019'
    },
    {
      sku: 'IND-7090',
      name: 'Modular Warehouse Racking Kits',
      subtitle: 'Heavy-duty galvanized steel',
      category: 'Industrial',
      warehouse: 'Vancouver Deltaport',
      shipper: 'Cascadia Steelworks',
      stock: 64,
      price: '$2,340',
      updated: '25 Dec, 2026',
      weight: '9,650 kg / TEU',
      dimensions: '605 × 244 × 259 cm',
      tempRange: 'Ambient',
      linkedShipment: 'SHP-9024'
    }
  ],

  analytics: {
    '30d': {
      label: 'Last 30 days',
      totalShipments: '184',
      totalTrend: '+12.4% vs prior 30d',
      avgTransit: '14.2h',
      transitTrend: '-8.6% faster',
      onTimeRate: '96.4%',
      onTimeSub: 'SLA target 95.0%',
      deltaBanner: '+4.8%',
      deltaSub: 'on-time volume gain',
      months: [
        { m: 'W1', road: 24, air: 10, ocean: 8 },
        { m: 'W2', road: 28, air: 12, ocean: 9 },
        { m: 'W3', road: 31, air: 11, ocean: 7 },
        { m: 'W4', road: 26, air: 14, ocean: 4 }
      ]
    },
    '6m': {
      label: 'Last 6 months',
      totalShipments: '1,126',
      totalTrend: '+18.1% vs H1',
      avgTransit: '15.8h',
      transitTrend: '-11.2% faster',
      onTimeRate: '95.8%',
      onTimeSub: 'SLA target 95.0%',
      deltaBanner: '+6.2%',
      deltaSub: 'to 6-month average',
      months: [
        { m: 'Jul', road: 94, air: 42, ocean: 34 },
        { m: 'Aug', road: 108, air: 46, ocean: 38 },
        { m: 'Sep', road: 102, air: 50, ocean: 31 },
        { m: 'Oct', road: 121, air: 54, ocean: 40 },
        { m: 'Nov', road: 132, air: 58, ocean: 44 },
        { m: 'Dec', road: 118, air: 62, ocean: 38 }
      ]
    },
    'ytd': {
      label: 'YTD 2026',
      totalShipments: '2,248',
      totalTrend: '+22.5% YoY',
      avgTransit: '16.1h',
      transitTrend: '-13.0% faster',
      onTimeRate: '96.1%',
      onTimeSub: 'SLA target 95.0%',
      deltaBanner: '+9.4%',
      deltaSub: 'annual efficiency lift',
      months: [
        { m: 'Jan', road: 84, air: 32, ocean: 26 },
        { m: 'Feb', road: 78, air: 30, ocean: 24 },
        { m: 'Mar', road: 96, air: 38, ocean: 32 },
        { m: 'Apr', road: 104, air: 44, ocean: 30 },
        { m: 'May', road: 112, air: 48, ocean: 36 },
        { m: 'Jun', road: 108, air: 45, ocean: 35 },
        { m: 'Jul', road: 94, air: 42, ocean: 34 },
        { m: 'Aug', road: 108, air: 46, ocean: 38 },
        { m: 'Sep', road: 102, air: 50, ocean: 31 },
        { m: 'Oct', road: 121, air: 54, ocean: 40 },
        { m: 'Nov', road: 132, air: 58, ocean: 44 },
        { m: 'Dec', road: 118, air: 62, ocean: 38 }
      ]
    }
  },

  dashboardRates: [
    { m: 'May', pct: 86 },
    { m: 'Jun', pct: 91 },
    { m: 'Jul', pct: 94 },
    { m: 'Aug', pct: 89 },
    { m: 'Sep', pct: 93 },
    { m: 'Oct', pct: 97 },
    { m: 'Nov', pct: 95 },
    { m: 'Dec', pct: 96 }
  ]
};
