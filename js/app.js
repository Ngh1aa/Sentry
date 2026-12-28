/* ==========================================================================
   SENTRY — Shipment Management Dashboard Application Controller
   5 Views: Dashboard · Active Shipments · Shipment Detail · Inventory · Analytics
   Unified Typography (JetBrains Mono) + Unified Icon System (SentryIcons)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'sentry.shipments.v1';

  const state = {
    view: 'dashboard',
    selectedId: 'SHP-9042',
    search: '',
    dashMapFilter: 'all',
    shipFilter: 'all',
    detailTab: 'activity',
    showDetailedRoute: false,
    invCategory: 'all',
    analyticsRange: '6m',
    selectedMonthIdx: 4,
    shipments: [],
    inventory: [],
    chat: [
      { role: 'user', text: 'Which shipments need immediate attention right now?' },
      { role: 'bot', text: 'Two priority items: SHP-9042 (Los Angeles → San Jose) is +42m late due to I-5 fog — standby carrier Sierra Express #19 can recover 35 min. Also, SHP-9035 (Tokyo → Singapore) needs HS-9027 pre-clearance approval before landing.' }
    ]
  };

  function ic(name, cls) {
    return window.SentryIcons ? window.SentryIcons.get(name, cls || 'ic-sm') : '';
  }

  function loadState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.shipments) && parsed.shipments.length) {
          state.shipments = parsed.shipments;
          state.inventory = Array.isArray(parsed.inventory) ? parsed.inventory : clone(window.SENTRY_SEED.inventory);
          return;
        }
      }
    } catch (_) {}
    state.shipments = clone(window.SENTRY_SEED.shipments);
    state.inventory = clone(window.SENTRY_SEED.inventory);
  }

  function saveState() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        shipments: state.shipments,
        inventory: state.inventory
      }));
    } catch (_) {}
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getSelectedShipment() {
    return state.shipments.find((s) => s.id === state.selectedId) || state.shipments[0];
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function modeIcon(mode) {
    const map = { plane: 'plane', ship: 'ship', van: 'van', truck: 'truck' };
    return ic(map[mode] || 'truck', 'ic-sm');
  }

  function statusClass(status) {
    if (status === 'delayed') return 'is-danger';
    if (status === 'delivered') return 'is-good';
    if (status === 'customs' || status === 'hold') return 'is-warn';
    return '';
  }

  function syncThemeButton() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    const iconSlot = document.getElementById('themeIconSlot');
    const labelSlot = document.getElementById('themeLabelSlot');
    if (iconSlot) iconSlot.innerHTML = ic(dark ? 'moon' : 'sun', '');
    if (labelSlot) labelSlot.textContent = dark ? 'Dark' : 'Light';
  }

  function updateChrome() {
    document.querySelectorAll('.rail-item[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });

    const s = getSelectedShipment();
    const crumb = document.getElementById('breadcrumb');
    const titleEl = document.getElementById('headerPageTitle');
    const labels = {
      dashboard: ['Overview', 'Dashboard'],
      shipments: ['Overview', 'Active Shipments'],
      detail: ['Overview', 'Shipments', s ? s.id : 'Track'],
      inventory: ['Overview', 'Cargo & Inventory'],
      analytics: ['Overview', 'Analytics & AI Ops']
    };
    const titles = {
      dashboard: 'Shipment Overview',
      shipments: 'Active Shipments',
      detail: `Shipment Tracking · ${s ? s.id : ''}`,
      inventory: 'Cargo & Inventory',
      analytics: 'Analytics & AI Ops'
    };
    if (titleEl) titleEl.textContent = titles[state.view] || 'Shipment Overview';

    const parts = labels[state.view] || ['Overview', 'Dashboard'];
    crumb.innerHTML = parts.map((p, idx) => {
      const isLast = idx === parts.length - 1;
      const sep = idx > 0 ? '<span class="crumb-dot">·</span>' : '';
      if (isLast) return `${sep}<strong class="crumb-active">${esc(p)}</strong>`;
      const target = idx === 0 ? 'dashboard' : 'shipments';
      return `${sep}<span class="crumb-muted" data-nav="${target}">${esc(p)}</span>`;
    }).join('');

    const urgentCount = state.shipments.filter((x) => x.status === 'delayed' || x.status === 'customs').length;
    const dot = document.getElementById('bellDot');
    if (dot) dot.style.display = urgentCount > 0 ? 'block' : 'none';
    syncThemeButton();
  }

  function setView(view, opts) {
    state.view = view;
    if (opts && opts.selectedId) state.selectedId = opts.selectedId;
    if (opts && opts.shipFilter) state.shipFilter = opts.shipFilter;
    window.SentryMaps.destroyAll();
    updateChrome();
    render();
  }

  /* ========================================================================
     VIEW 1: DASHBOARD (With Clear Page Header + Map Legend)
     ======================================================================== */
  function renderDashboard() {
    const activeShipments = state.shipments.filter((s) => s.status !== 'delivered');
    const activeCount = activeShipments.length;
    const roadActive = activeShipments.filter((s) => s.mode === 'truck' || s.mode === 'van').length;
    const airActive = activeShipments.filter((s) => s.mode === 'plane').length;
    const seaActive = activeShipments.filter((s) => s.mode === 'ship').length;
    const roadPct = activeCount ? Math.round((roadActive / activeCount) * 100) : 0;
    const airPct = activeCount ? Math.round((airActive / activeCount) * 100) : 0;
    const seaPct = Math.max(0, 100 - roadPct - airPct);

    const delayedCount = state.shipments.filter((s) => s.status === 'delayed').length;
    const customsCount = state.shipments.filter((s) => s.status === 'customs' || s.status === 'hold').length;
    const attentionList = state.shipments.filter((s) => s.status === 'delayed' || s.status === 'customs' || s.status === 'hold');
    const deliveredCount = state.shipments.filter((s) => s.status === 'delivered').length;
    const tasks = activeShipments;
    const rates = window.SENTRY_SEED.dashboardRates;

    return `
      <section aria-label="Shipment Overview Dashboard">
        <div class="dash-grid">
          <div class="dash-left">
            <div class="dash-kpis">
              <article class="bento-kpi is-dark" data-dash-jump="shipments:all" tabindex="0" role="button">
                <div class="kpi-head-row">
                  <div class="kpi-label-wrap">
                    <span class="kpi-ic-badge">${ic('truck', 'ic-sm')}</span>
                    <span class="kpi-title">Active shipments</span>
                  </div>
                  <span class="kpi-arrow-btn" aria-hidden="true">${ic('arrowUpRight', 'ic-xs')}</span>
                </div>
                <div class="kpi-metric-row">
                  <div class="kpi-big-num">${activeCount}</div>
                  <span class="kpi-delta-pill">+14.2% wk</span>
                </div>
                <div class="kpi-foot">
                  <div class="kpi-seg-bar" aria-hidden="true">
                    <span class="kpi-seg" style="width:${roadPct}%;background:#ded6ff;"></span>
                    <span class="kpi-seg" style="width:${airPct}%;background:#755ee0;"></span>
                    <span class="kpi-seg" style="width:${seaPct}%;background:#4496c8;"></span>
                  </div>
                  <div class="kpi-mini-meta">
                    <span>Road ${roadActive} · Air ${airActive}${seaActive ? ` · Sea ${seaActive}` : ''}</span>
                    <span>Live GPS</span>
                  </div>
                </div>
              </article>

              <article class="bento-kpi" data-dash-jump="shipments:delayed" tabindex="0" role="button">
                <div class="kpi-head-row">
                  <div class="kpi-label-wrap">
                    <span class="kpi-ic-badge">${ic('alert', 'ic-sm')}</span>
                    <span class="kpi-title">Needs attention</span>
                  </div>
                  <span class="kpi-arrow-btn" aria-hidden="true">${ic('arrowUpRight', 'ic-xs')}</span>
                </div>
                <div class="kpi-metric-row">
                  <div class="kpi-big-num">${attentionList.length}</div>
                  <span class="kpi-delta-pill ${attentionList.length ? 'is-alert' : ''}">${attentionList.length ? 'Action needed' : 'All clear'}</span>
                </div>
                <div class="kpi-foot">
                  <div class="kpi-chip-row">
                    <span class="kpi-mini-chip ${delayedCount ? 'is-coral' : ''}"><i class="dot-swatch" style="background:#fe678a;"></i>${delayedCount} Delayed</span>
                    <span class="kpi-mini-chip ${customsCount ? 'is-sky' : ''}"><i class="dot-swatch" style="background:#4496c8;"></i>${customsCount} Customs</span>
                  </div>
                </div>
              </article>

              <article class="bento-kpi is-accent" data-dash-jump="shipments:delivered" tabindex="0" role="button">
                <div class="kpi-head-row">
                  <div class="kpi-label-wrap">
                    <span class="kpi-ic-badge">${ic('check', 'ic-sm')}</span>
                    <span class="kpi-title">Fulfilled (7d)</span>
                  </div>
                  <span class="kpi-arrow-btn" aria-hidden="true">${ic('arrowUpRight', 'ic-xs')}</span>
                </div>
                <div class="kpi-metric-row">
                  <div class="kpi-big-num">${deliveredCount + 22}</div>
                  <span class="kpi-delta-pill is-dark-pill">96.4% SLA</span>
                </div>
                <div class="kpi-foot">
                  <div class="kpi-mini-meta">
                    <span>Avg 14.2h transit</span>
                    <div class="kpi-spark" aria-hidden="true">
                      <span style="height:45%;"></span>
                      <span style="height:68%;"></span>
                      <span style="height:54%;"></span>
                      <span style="height:82%;"></span>
                      <span style="height:72%;"></span>
                      <span style="height:90%;"></span>
                      <span style="height:100%;"></span>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div class="overview-map-card">
              <div class="map-filter-bar" style="flex-wrap:wrap;">
                <select class="map-select-pill" id="dashMapFilter" aria-label="Filter shipments on map">
                  <option value="all" ${state.dashMapFilter === 'all' ? 'selected' : ''}>All shipments (${state.shipments.length})</option>
                  <option value="attention" ${state.dashMapFilter === 'attention' ? 'selected' : ''}>Delayed &amp; Customs (${attentionList.length})</option>
                  <option value="transit" ${state.dashMapFilter === 'transit' ? 'selected' : ''}>In transit</option>
                  <option value="road" ${state.dashMapFilter === 'road' ? 'selected' : ''}>Road freight</option>
                  <option value="air_sea" ${state.dashMapFilter === 'air_sea' ? 'selected' : ''}>Air &amp; Ocean</option>
                </select>
                <div class="map-legend-pill" aria-label="Map marker legend">
                  <span class="map-legend-item"><i class="dot-swatch" style="background:#1e183a;"></i>In transit</span>
                  <span class="map-legend-item"><i class="dot-swatch" style="background:#fe678a;"></i>Delayed</span>
                  <span class="map-legend-item"><i class="dot-swatch" style="background:#4496c8;"></i>Customs</span>
                  <span class="map-legend-item"><i class="dot-swatch" style="background:#755ee0;"></i>Delivered</span>
                </div>
              </div>
              <div id="overviewMap" class="map-mount" aria-label="Global shipment map"></div>
              <div class="map-zoom-stack">
                <button type="button" class="map-zoom-btn" data-zoom="overviewMap:1" aria-label="Zoom in">${ic('plus', 'ic-sm')}</button>
                <button type="button" class="map-zoom-btn" data-zoom="overviewMap:-1" aria-label="Zoom out">${ic('minus', 'ic-sm')}</button>
              </div>
            </div>
          </div>

          <div class="dash-right">
            <div class="bento-card">
              <div class="bento-head">
                <h2 class="bento-title">Dispatch tasks</h2>
                <button type="button" class="link-muted" data-nav="shipments">See all</button>
              </div>
              <div class="task-list">
                ${tasks.map((t) => `
                  <div class="task-row" data-open-detail="${esc(t.id)}" tabindex="0" role="button">
                    <div class="task-icon-box">${modeIcon(t.mode)}</div>
                    <div class="task-main">
                      <div class="task-code">${esc(t.id)} · ${esc(t.origin.city.split(',')[0])} → ${esc(t.destination.city.split(',')[0])}</div>
                      <div class="task-sub">${esc(t.statusLabel)} · ${esc(t.carrier)}</div>
                    </div>
                    <div class="task-due">
                      ETA
                      <strong>${esc(t.etaFull.split(',')[0])}</strong>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="accent-chart-card" data-nav="analytics" role="button" tabindex="0" style="cursor:pointer;">
              <div style="font-size:12.5px;font-weight:600;opacity:0.84;">On-time delivery rate</div>
              <div class="accent-chart-val">96.4%<span>SLA</span></div>
              <div class="bar-strip" aria-label="Monthly on-time delivery chart">
                ${rates.map((r) => `
                  <div class="bar-col" title="${r.m}: ${r.pct}% on-time">
                    <div class="bar-fill" style="height:${r.pct}%;"></div>
                  </div>
                `).join('')}
              </div>
              <div style="font-size:11.5px;margin-top:10px;opacity:0.82;display:inline-flex;align-items:center;gap:6px;">
                <span>May – Dec 2026 · Open Analytics</span>
                ${ic('arrowRight', 'ic-xs')}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     VIEW 2: ACTIVE SHIPMENTS SPLIT (With Page Title + Clear Status Pills)
     ======================================================================== */
  function renderShipments() {
    const q = state.search.trim().toLowerCase();
    const list = state.shipments.filter((s) => {
      if (state.shipFilter === 'delayed' && s.status !== 'delayed' && s.status !== 'customs') return false;
      if (state.shipFilter === 'transit' && s.status !== 'transit') return false;
      if (state.shipFilter === 'delivered' && s.status !== 'delivered') return false;
      if (!q) return true;
      return `${s.id} ${s.poRefs} ${s.origin.city} ${s.destination.city} ${s.carrier} ${s.manager.name}`.toLowerCase().includes(q);
    });

    const active = list.find((s) => s.id === state.selectedId) || list[0] || getSelectedShipment();
    if (active && active.id !== state.selectedId) state.selectedId = active.id;
    const others = list.filter((s) => s.id !== active.id);

    const isDelayed = active.status === 'delayed';
    const isCustoms = active.status === 'customs';

    return `
      <section aria-label="Active Shipments Live View">
        <div class="view-toolbar">
          <div class="ship-filter-pills" role="tablist" aria-label="Shipment status filter">
            <button type="button" class="filter-chip ${state.shipFilter === 'all' ? 'active' : ''}" data-ship-filter="all">All (${state.shipments.length})</button>
            <button type="button" class="filter-chip ${state.shipFilter === 'delayed' ? 'active' : ''}" data-ship-filter="delayed">Attention</button>
            <button type="button" class="filter-chip ${state.shipFilter === 'transit' ? 'active' : ''}" data-ship-filter="transit">In transit</button>
            <button type="button" class="filter-chip ${state.shipFilter === 'delivered' ? 'active' : ''}" data-ship-filter="delivered">Delivered</button>
          </div>
          <span style="font-size:12px;color:var(--ink-secondary);">Click any card to inspect live corridor &amp; ETA</span>
        </div>

        <div class="shipments-split">
          <div class="ship-list-panel">
            ${list.length === 0 ? `
              <div class="empty-box">
                <strong>No matching shipments</strong>
                <span>Try clearing your search or status filter.</span>
                <button type="button" class="pill-cta-ghost" id="btnClearShipFilters">Clear filters</button>
              </div>
            ` : `
              <div class="ship-group-lbl">Selected shipment</div>
              ${renderShipmentCard(active, true)}

              ${others.length ? `<div class="ship-group-lbl" style="margin-top:4px;">Other corridors (${others.length})</div>` : ''}
              ${others.map((s) => renderShipmentCard(s, false)).join('')}
            `}
          </div>

          <div class="live-map-stage">
            <div class="map-filter-bar" style="flex-wrap:wrap;">
              <span class="map-select-pill" style="display:inline-flex;align-items:center;gap:8px;cursor:default;">
                <strong>${esc(active.id)}</strong>
                <span style="opacity:.6;">·</span>
                <span>${esc(active.origin.city.split(',')[0])} → ${esc(active.destination.city.split(',')[0])}</span>
                <span class="status-pill ${statusClass(active.status)}">${esc(active.statusLabel)}</span>
              </span>
              <span class="map-legend-pill">
                <span class="map-legend-item"><i class="dot-swatch" style="background:#1e183a;"></i>Completed leg</span>
                <span class="map-legend-item"><i class="dot-swatch" style="background:${isDelayed ? '#fe678a' : '#755ee0'};"></i>Remaining</span>
              </span>
            </div>

            <div id="activeRouteMap" class="map-mount" aria-label="Live shipment corridor map"></div>

            <div class="map-zoom-stack is-top-right">
              <button type="button" class="map-zoom-btn" data-zoom="activeRouteMap:1" aria-label="Zoom in">${ic('plus', 'ic-sm')}</button>
              <button type="button" class="map-zoom-btn" data-zoom="activeRouteMap:-1" aria-label="Zoom out">${ic('minus', 'ic-sm')}</button>
            </div>

            <div class="floating-telemetry">
              <div class="tel-card">
                <div class="task-icon-box" style="background:var(--bg-card);">${modeIcon(active.mode)}</div>
                <div style="min-width:0;">
                  <div class="tel-lbl">Next checkpoint · ${esc(active.nextWaypoint)}</div>
                  <div class="tel-val">${esc(active.nextWaypointDist)}</div>
                </div>
              </div>

              <div class="tel-card">
                <div>
                  <div class="tel-lbl">Remaining · ${esc(active.vehicle.temp)}</div>
                  <div class="tel-val">${active.remainingKm} km</div>
                </div>
              </div>

              <div class="tel-card ${isDelayed ? 'is-delayed' : 'is-accent'}">
                <div>
                  <div class="tel-lbl">${isDelayed ? 'SLA Alert' : isCustoms ? 'Customs Pre-clear' : 'Estimated arrival'}</div>
                  <div class="tel-val">${esc(active.etaShort)}</div>
                </div>
                ${isDelayed && active.swapOption
                  ? `<button type="button" class="tel-swap-btn" data-action-confirm="reassign:${esc(active.id)}">Reassign</button>`
                  : isCustoms
                    ? `<button type="button" class="tel-swap-btn" data-action-confirm="approve:${esc(active.id)}">Approve</button>`
                    : `<button type="button" class="tel-swap-btn" data-open-detail="${esc(active.id)}">Details</button>`
                }
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderShipmentCard(s, isActive) {
    return `
      <article class="ship-card ${isActive ? 'is-active' : ''}" data-select-ship="${esc(s.id)}">
        <div class="ship-card-top">
          <div class="ship-type-sq">${modeIcon(s.mode)}</div>
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
              <span class="ship-id">#${esc(s.id)}</span>
              <span class="status-pill ${statusClass(s.status)}" style="font-size:10.5px;padding:2px 8px;">${esc(s.statusLabel)}</span>
            </div>
            <div class="ship-sub">${esc(s.poRefs)} · ${esc(s.carrier)}</div>
          </div>
          <button type="button" class="ship-open-btn" data-open-detail="${esc(s.id)}" title="Open shipment details" aria-label="Open details for ${esc(s.id)}">${ic('arrowRight', 'ic-sm')}</button>
        </div>

        <div class="ship-mid-grid">
          <div>
            <div class="ship-dist-lbl">Total distance</div>
            <div class="ship-dist-val">${s.distanceKm} km</div>
          </div>
          <div class="route-stack">
            <div class="route-pt">
              <div class="route-city">${esc(s.origin.city)}</div>
              <div class="route-addr">${esc(s.origin.addr)}</div>
            </div>
            <div class="route-pt end">
              <div class="route-city">${esc(s.destination.city)}</div>
              <div class="route-addr">${esc(s.destination.addr)}</div>
            </div>
          </div>
        </div>

        <div class="ship-courier-pill">
          <div class="c-avatar">${esc(s.manager.initials)}</div>
          <div style="min-width:0;">
            <div class="c-name">${esc(s.manager.name)}</div>
            <div class="c-role">${esc(s.manager.role)}</div>
          </div>
          <div class="c-actions">
            <button type="button" class="c-circle" data-contact="call:${esc(s.id)}" title="Call ${esc(s.manager.name)}" aria-label="Call ${esc(s.manager.name)}">${ic('phone', 'ic-sm')}</button>
            <button type="button" class="c-circle" data-contact="msg:${esc(s.id)}" title="Message ${esc(s.manager.name)}" aria-label="Message ${esc(s.manager.name)}">${ic('chat', 'ic-sm')}</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     VIEW 3: SHIPMENT DETAIL (Clear Page Header + Quick Shipment Switcher)
     ======================================================================== */
  function renderDetail() {
    const s = getSelectedShipment();
    if (!s) return '<div class="empty-box">No shipment selected.</div>';

    let primaryCta = '';
    if (s.status === 'delayed' && s.swapOption) {
      primaryCta = `<button type="button" class="pill-cta-primary" data-action-confirm="reassign:${esc(s.id)}">${ic('refresh', 'ic-sm')}<span>Reassign to ${esc(s.swapOption.carrier)}</span></button>`;
    } else if (s.status === 'customs') {
      primaryCta = `<button type="button" class="pill-cta-primary" data-action-confirm="approve:${esc(s.id)}">${ic('check', 'ic-sm')}<span>Approve customs release</span></button>`;
    } else if (s.status === 'transit') {
      primaryCta = `<button type="button" class="pill-cta-ghost" data-action-confirm="hold:${esc(s.id)}">${ic('clock', 'ic-sm')}<span>Hold at next hub</span></button>`;
    } else if (s.status === 'hold') {
      primaryCta = `<button type="button" class="pill-cta-primary" data-action-confirm="resume:${esc(s.id)}">${ic('track', 'ic-sm')}<span>Resume transit</span></button>`;
    }

    return `
      <section aria-label="Shipment Tracking Detail">
        <div class="view-toolbar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="status-pill ${statusClass(s.status)}">${esc(s.statusLabel)}</span>
            <button type="button" class="circle-icon-btn" style="width:32px;height:32px;background:var(--bg-card);" data-copy-id="${esc(s.id)}" title="Copy shipment ID" aria-label="Copy shipment ID">${ic('copy', 'ic-xs')}</button>
            <span style="font-size:12px;color:var(--ink-secondary);">ETA: <strong>${esc(s.etaFull)}</strong>${s.delayReason ? ` · ${esc(s.delayReason)}` : ` · ${esc(s.origin.city)} → ${esc(s.destination.city)}`}</span>
          </div>
          <div class="page-header-actions">
            <select class="ship-select-pill" id="detailShipSwitch" aria-label="Switch tracked shipment">
              ${state.shipments.map((item) => `<option value="${esc(item.id)}" ${item.id === s.id ? 'selected' : ''}>${esc(item.id)} · ${esc(item.origin.city.split(',')[0])} → ${esc(item.destination.city.split(',')[0])}</option>`).join('')}
            </select>
            <button type="button" class="pill-cta-ghost" data-nav="shipments">
              ${ic('arrowLeft', 'ic-sm')}
              <span>All shipments</span>
            </button>
            ${primaryCta}
          </div>
        </div>

        <div class="detail-grid">
          <div class="detail-left">
            <div class="detail-hero-map">
              <div class="map-filter-bar">
                <span class="map-legend-pill">
                  <span class="map-legend-item">${modeIcon(s.mode)} <strong>${esc(s.modeLabel)}</strong></span>
                  <span style="opacity:.45;">·</span>
                  <span>${s.remainingKm} km remaining</span>
                </span>
              </div>

              <div id="detailRouteMap" class="map-mount" aria-label="Shipment route map"></div>

              <div class="map-zoom-stack is-top-right">
                <button type="button" class="map-zoom-btn" data-zoom="detailRouteMap:1" aria-label="Zoom in">${ic('plus', 'ic-sm')}</button>
                <button type="button" class="map-zoom-btn" data-zoom="detailRouteMap:-1" aria-label="Zoom out">${ic('minus', 'ic-sm')}</button>
              </div>

              <div class="floating-hub-card">
                <div class="hub-meta-row">
                  <div><span>Mode</span><strong>${esc(s.modeLabel)}</strong></div>
                  <div><span>Waybill</span><strong>${esc(s.id)}</strong></div>
                  <div><span>Billing</span><strong><button type="button" class="link-muted" data-doc-preview="0" style="color:var(--purple-600);">View PDF</button></strong></div>
                </div>
                <div class="hub-supplier-row">
                  <div>
                    <div style="font-size:11px;color:var(--ink-muted);">Assigned carrier</div>
                    <div style="font-weight:700;font-size:13px;">${esc(s.carrier)}</div>
                  </div>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="c-circle" data-contact="call:${esc(s.id)}" title="Call carrier manager" aria-label="Call carrier">${ic('phone', 'ic-sm')}</button>
                    <button type="button" class="c-circle" data-contact="msg:${esc(s.id)}" title="Message carrier manager" aria-label="Message carrier">${ic('chat', 'ic-sm')}</button>
                  </div>
                </div>
              </div>
            </div>

            <div class="bento-card">
              <div class="tab-strip" role="tablist">
                <button type="button" class="sub-tab ${state.detailTab === 'activity' ? 'active' : ''}" data-detail-tab="activity">Activity (${s.activity.length})</button>
                <button type="button" class="sub-tab ${state.detailTab === 'cargo' ? 'active' : ''}" data-detail-tab="cargo">Cargo items (${s.cargoItems.length})</button>
                <button type="button" class="sub-tab ${state.detailTab === 'docs' ? 'active' : ''}" data-detail-tab="docs">Documents (${s.documents.length})</button>
              </div>
              ${renderDetailTabContent(s)}
            </div>
          </div>

          <div class="detail-right">
            <div class="bento-card">
              <h2 class="bento-title" style="margin-bottom:14px;">Route Details</h2>
              <div class="hub-meta-row" style="margin-bottom:14px;">
                <div><span>Total time</span><strong>${esc(s.totalDuration)}</strong></div>
                <div><span>Departure</span><strong>${esc(s.departureTime.replace(/ \w+$/, ''))}</strong></div>
                <div><span>Arrival ETA</span><strong>${esc(s.etaFull.replace(/ \w+$/, ''))}</strong></div>
              </div>

              <div class="route-stack">
                <div class="route-pt">
                  <div class="route-city">Departure · ${esc(s.origin.city)}</div>
                  <div class="route-addr">${esc(s.origin.addr)}</div>
                </div>
                <div class="route-pt end">
                  <div class="route-city">Arrival · ${esc(s.destination.city)}</div>
                  <div class="route-addr">${esc(s.destination.addr)}</div>
                </div>
              </div>

              <button type="button" class="link-muted" id="btnToggleStops" style="margin-top:14px;display:inline-flex;align-items:center;gap:6px;">
                <span>${state.showDetailedRoute ? 'Hide checkpoints' : 'Show all checkpoints'}</span>
                ${ic(state.showDetailedRoute ? 'chevronUp' : 'chevronDown', 'ic-xs')}
              </button>

              ${state.showDetailedRoute ? `
                <div class="detail-route-stops">
                  ${s.stops.map((st) => `
                    <div class="stop-row ${st.state}">
                      <span class="stop-dot"></span>
                      <div style="flex:1;">
                        <div style="font-size:12px;font-weight:600;">${esc(st.name)}</div>
                        <div style="font-size:11px;color:var(--ink-muted);">${esc(st.time)}</div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>

            <div class="bento-card">
              <h2 class="bento-title" style="margin-bottom:12px;">Assigned Vehicle</h2>
              <div class="vehicle-header">
                <div class="vehicle-badge">${esc(s.vehicle.code)}</div>
                <div>
                  <div style="font-weight:700;font-size:13.5px;">${esc(s.vehicle.name)}</div>
                  <div style="font-size:11.5px;color:var(--ink-muted);">${esc(s.vehicle.plate)} · ${esc(s.carrier)}</div>
                </div>
              </div>

              ${window.SentryMaps.vehicleBlueprint(s.vehicle.type)}

              <div class="cap-bar" title="Cargo load ${s.vehicle.spacePct}%">
                <div class="cap-fill" style="width:${s.vehicle.spacePct}%;"></div>
              </div>

              <div class="vehicle-specs">
                <div><span>Load space</span><strong>${s.vehicle.spacePct}%</strong></div>
                <div><span>Weight</span><strong>${esc(s.vehicle.weightKg)}</strong></div>
                <div><span>Condition</span><strong>${esc(s.vehicle.temp)}</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderDetailTabContent(s) {
    if (state.detailTab === 'cargo') {
      return `
        <div class="modern-table-wrap" style="box-shadow:none;border-radius:14px;">
          <table class="modern-table" style="min-width:480px;">
            <thead><tr><th>SKU</th><th>Cargo</th><th>Quantity</th><th>Weight</th><th>Handling</th></tr></thead>
            <tbody>
              ${s.cargoItems.map((c) => `
                <tr>
                  <td><span class="sku-pill">${esc(c.sku)}</span></td>
                  <td><strong>${esc(c.name)}</strong></td>
                  <td>${esc(c.qty)}</td>
                  <td>${esc(c.weight)}</td>
                  <td>${esc(c.handling)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    if (state.detailTab === 'docs') {
      return `
        <div class="task-list">
          ${s.documents.map((d, idx) => `
            <div class="doc-row">
              <div style="display:flex;align-items:center;gap:10px;">
                <div class="task-icon-box" style="width:36px;height:36px;background:var(--bg-card);">${ic('fileText', 'ic-sm')}</div>
                <div>
                  <div style="font-weight:600;font-size:13px;">${esc(d.title)}</div>
                  <div style="font-size:11.5px;color:var(--ink-muted);">${esc(d.id)} · ${esc(d.type)} · ${esc(d.updated)}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="status-pill ${d.status === 'Needs Approval' ? 'is-warn' : 'is-good'}">${esc(d.status)}</span>
                <button type="button" class="pill-cta-ghost" style="height:32px;padding:0 12px;font-size:11.5px;" data-doc-preview="${idx}">Preview</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }

    return `
      <div>
        ${s.activity.map((a) => `
          <div class="feed-item">
            <div class="c-avatar" style="width:32px;height:32px;font-size:11px;">${esc(a.initials)}</div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong style="font-size:12.5px;">${esc(a.author)}</strong>
                <span class="sku-pill" style="padding:1px 8px;font-size:10.5px;">${esc(a.role)}</span>
                <span style="font-size:11px;color:var(--ink-muted);">${esc(a.time)}</span>
              </div>
              <p style="font-size:12.5px;color:var(--ink-secondary);margin-top:4px;">${esc(a.text)}</p>
            </div>
          </div>
        `).join('')}
        <form class="inline-note-form" id="activityNoteForm">
          <input type="text" id="activityNoteInput" placeholder="Add dispatch note for ${esc(s.id)}..." aria-label="Add dispatch note">
          <button type="submit" class="pill-cta-primary" style="height:38px;">
            ${ic('send', 'ic-xs')}
            <span>Post note</span>
          </button>
        </form>
      </div>
    `;
  }

  /* ========================================================================
     VIEW 4: CARGO & INVENTORY
     ======================================================================== */
  function renderInventory() {
    const q = state.search.trim().toLowerCase();
    const cats = ['all', 'Cold chain', 'Industrial', 'Medical', 'Electronics'];

    const rows = state.inventory.filter((item) => {
      if (state.invCategory !== 'all' && item.category !== state.invCategory) return false;
      if (!q) return true;
      return `${item.name} ${item.sku} ${item.warehouse} ${item.shipper} ${item.category}`.toLowerCase().includes(q);
    });

    return `
      <section aria-label="Cargo and Inventory">
        <div class="view-toolbar">
          <div class="ship-filter-pills">
            ${cats.map((c) => `
              <button type="button" class="filter-chip ${state.invCategory === c ? 'active' : ''}" data-inv-cat="${esc(c)}">${c === 'all' ? `All (${state.inventory.length})` : esc(c)}</button>
            `).join('')}
          </div>
          <button type="button" class="pill-cta-dark" id="btnAddCargo">
            ${ic('plus', 'ic-sm')}
            <span>Add cargo SKU</span>
          </button>
        </div>

        <div class="modern-table-wrap">
          ${rows.length === 0 ? `
            <div class="empty-box">
              <strong>No cargo SKUs found</strong>
              <span>No items matched your current search or category filter.</span>
              <button type="button" class="pill-cta-ghost" id="btnClearInvFilters">Clear filters</button>
            </div>
          ` : `
            <table class="modern-table">
              <thead>
                <tr>
                  <th>Cargo item</th>
                  <th>SKU tag</th>
                  <th>Hub warehouse</th>
                  <th>Shipper</th>
                  <th>Stock</th>
                  <th>Unit value</th>
                  <th>Updated</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${rows.map((item) => `
                  <tr data-open-cargo="${esc(item.sku)}" tabindex="0">
                    <td>
                      <div style="display:flex;align-items:center;gap:12px;">
                        <div class="cargo-icon-sq">${ic('inventory', 'ic-sm')}</div>
                        <div>
                          <div style="font-weight:600;">${esc(item.name)}</div>
                          <div style="font-size:11.5px;color:var(--ink-muted);">${esc(item.subtitle)}</div>
                        </div>
                      </div>
                    </td>
                    <td><span class="sku-pill">${esc(item.sku)}</span></td>
                    <td>${esc(item.warehouse)}</td>
                    <td>${esc(item.shipper)}</td>
                    <td>
                      <span style="font-weight:600;">${item.stock}</span>
                      ${item.stock < 50 ? '<span class="status-pill is-warn" style="margin-left:6px;font-size:10px;padding:1px 7px;">Low</span>' : ''}
                    </td>
                    <td>${esc(item.price)}</td>
                    <td style="color:var(--ink-secondary);">${esc(item.updated)}</td>
                    <td style="text-align:right;">
                      <span class="row-inspect-chip">
                        <span>Inspect</span>
                        ${ic('arrowRight', 'ic-xs')}
                      </span>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </section>
    `;
  }

  /* ========================================================================
     VIEW 5: ANALYTICS & AI OPS
     ======================================================================== */
  function renderAnalytics() {
    const ds = window.SENTRY_SEED.analytics[state.analyticsRange] || window.SENTRY_SEED.analytics['6m'];
    const maxTotal = Math.max(...ds.months.map((m) => m.road + m.air + m.ocean), 1);
    const selIdx = Math.min(state.selectedMonthIdx, ds.months.length - 1);
    const selM = ds.months[selIdx];
    const selSum = selM.road + selM.air + selM.ocean;

    return `
      <section aria-label="Analytics and AI Operations">
        <div class="view-toolbar">
          <div class="range-pills" style="margin-bottom:0;">
            <button type="button" class="range-pill ${state.analyticsRange === '30d' ? 'active' : ''}" data-range="30d">Last 30 days</button>
            <button type="button" class="range-pill ${state.analyticsRange === '6m' ? 'active' : ''}" data-range="6m">Last 6 months</button>
            <button type="button" class="range-pill ${state.analyticsRange === 'ytd' ? 'active' : ''}" data-range="ytd">YTD 2026</button>
          </div>
          <span style="font-size:12px;color:var(--ink-secondary);">Click any bar to inspect road, air &amp; ocean breakdown</span>
        </div>

        <div class="analytics-grid">
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="dash-kpis">
              <article class="bento-kpi is-dark" style="cursor:default;">
                <div class="kpi-head-row">
                  <div class="kpi-label-wrap">
                    <span class="kpi-ic-badge">${ic('shipments', 'ic-sm')}</span>
                    <span class="kpi-title">Shipments moved</span>
                  </div>
                </div>
                <div class="kpi-metric-row">
                  <div class="kpi-big-num">${esc(ds.totalShipments)}</div>
                  <span class="kpi-delta-pill">${esc(ds.totalTrend.split(' ')[0])}</span>
                </div>
                <div class="kpi-foot">
                  <div class="kpi-seg-bar"><span class="kpi-seg" style="width:56%;background:#ded6ff;"></span><span class="kpi-seg" style="width:26%;background:#755ee0;"></span><span class="kpi-seg" style="width:18%;background:#fe678a;"></span></div>
                  <div class="kpi-mini-meta"><span>Road 56% · Air 26% · Sea 18%</span></div>
                </div>
              </article>

              <article class="bento-kpi" style="cursor:default;">
                <div class="kpi-head-row">
                  <div class="kpi-label-wrap">
                    <span class="kpi-ic-badge">${ic('clock', 'ic-sm')}</span>
                    <span class="kpi-title">Avg transit time</span>
                  </div>
                </div>
                <div class="kpi-metric-row">
                  <div class="kpi-big-num">${esc(ds.avgTransit)}</div>
                  <span class="kpi-delta-pill">${esc(ds.transitTrend)}</span>
                </div>
                <div class="kpi-foot">
                  <div class="kpi-mini-meta"><span>Fastest lane</span><strong>CHI → DET (4h 45m)</strong></div>
                </div>
              </article>

              <article class="bento-kpi" style="background:var(--bg-panel);cursor:default;">
                <div class="kpi-head-row">
                  <div class="kpi-label-wrap">
                    <span class="kpi-ic-badge">${ic('check', 'ic-sm')}</span>
                    <span class="kpi-title">On-time delivery</span>
                  </div>
                </div>
                <div class="kpi-metric-row">
                  <div class="kpi-big-num">${esc(ds.onTimeRate)}</div>
                  <span class="kpi-delta-pill">Above SLA</span>
                </div>
                <div class="kpi-foot">
                  <div class="kpi-seg-bar"><span class="kpi-seg" style="width:96%;background:var(--purple-600);"></span></div>
                  <div class="kpi-mini-meta"><span>${esc(ds.onTimeSub)}</span><strong>+1.4%</strong></div>
                </div>
              </article>
            </div>

            <div class="accent-chart-card" style="text-align:left;padding:24px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
                <div>
                  <div style="font-size:1rem;font-weight:700;">Shipments by transport mode</div>
                  <div style="font-size:12px;opacity:0.84;margin-top:3px;">
                    Selected <strong>${esc(selM.m)}</strong>: <strong>${selSum} total</strong> (Road ${selM.road} · Air ${selM.air} · Ocean ${selM.ocean})
                  </div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:1.65rem;font-weight:700;line-height:1;">${esc(ds.deltaBanner)}</div>
                  <div style="font-size:11.5px;opacity:0.78;">${esc(ds.deltaSub)}</div>
                </div>
              </div>

              <div class="legend-row">
                <span><i class="lg-dot" style="background:#1e183a;"></i>Road</span>
                <span><i class="lg-dot" style="background:#5c49a8;"></i>Air</span>
                <span><i class="lg-dot" style="background:#fe678a;"></i>Ocean</span>
              </div>

              <div class="stacked-chart" style="grid-template-columns:repeat(${ds.months.length}, minmax(0, 1fr));">
                ${ds.months.map((m, i) => {
                  const total = m.road + m.air + m.ocean;
                  const hPct = Math.max(18, Math.round((total / maxTotal) * 100));
                  const roadP = Math.round((m.road / total) * 100);
                  const airP = Math.round((m.air / total) * 100);
                  const oceanP = 100 - roadP - airP;
                  return `
                    <button type="button" class="stacked-col ${i === selIdx ? 'is-selected' : ''}" data-month-idx="${i}" title="${m.m}: ${total} shipments">
                      <span class="stacked-val">${total}</span>
                      <div class="stacked-bar-shell">
                        <div class="stacked-bar" style="height:${hPct}%;">
                          <span class="seg-ocean" style="height:${oceanP}%;"></span>
                          <span class="seg-air" style="height:${airP}%;"></span>
                          <span class="seg-road" style="height:${roadP}%;"></span>
                        </div>
                      </div>
                      <span class="stacked-lbl">${esc(m.m)}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <aside class="ai-chat-card" aria-label="SENTRY AI Logistics Assistant">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="width:34px;height:34px;border-radius:10px;background:var(--purple-500);display:grid;place-items:center;color:#fff;">${ic('sparkles', 'ic-sm')}</span>
                <div>
                  <div style="font-weight:700;font-size:13.5px;">SENTRY AI Ops</div>
                  <div style="font-size:11px;color:#b8b0de;">Live fleet &amp; SLA copilot</div>
                </div>
              </div>
              <button type="button" class="ai-chip" id="btnResetChat">New chat</button>
            </div>

            <div class="ai-chat-feed" id="aiChatFeed">
              ${state.chat.map((m) => `
                <div class="ai-bubble ${m.role}">
                  <div style="font-size:10.5px;opacity:0.65;margin-bottom:4px;font-weight:600;">${m.role === 'user' ? 'Hannah Cole' : 'SENTRY AI'}</div>
                  <div>${esc(m.text)}</div>
                </div>
              `).join('')}
            </div>

            <div class="ai-prompts">
              <button type="button" class="ai-chip" data-ai-prompt="Which shipments are delayed right now?">Delayed shipments</button>
              <button type="button" class="ai-chip" data-ai-prompt="Summarize cold-chain status">Cold-chain status</button>
              <button type="button" class="ai-chip" data-ai-prompt="Recommend fastest way to protect SLA today">SLA recommendations</button>
            </div>

            <form class="ai-input-bar" id="aiChatForm">
              <input type="text" id="aiChatInput" placeholder="Ask about routes, carriers, customs..." aria-label="Message AI assistant">
              <button type="submit" class="ai-send-btn" aria-label="Send message">${ic('send', 'ic-xs')}</button>
            </form>
          </aside>
        </div>
      </section>
    `;
  }

  function generateAiReply(question) {
    const q = question.toLowerCase();
    const delayed = state.shipments.filter((s) => s.status === 'delayed');
    const customs = state.shipments.filter((s) => s.status === 'customs');
    const cold = state.shipments.filter((s) => /cold|chilled|°c/i.test(s.vehicle.temp) && !/dry|ambient/i.test(s.vehicle.temp));

    if (q.includes('delay') || q.includes('late') || q.includes('alert')) {
      if (!delayed.length) return 'Good news: zero shipments are currently delayed. All active corridors are tracking within SLA.';
      return delayed.map((s) => `${s.id} (${s.origin.city} → ${s.destination.city}) is ${s.statusLabel}. ${s.swapOption ? `Recommend reassigning to ${s.swapOption.carrier} (${s.swapOption.etaGain}).` : s.delayReason}`).join(' ');
    }
    if (q.includes('cold') || q.includes('temp')) {
      return `${cold.length} active cold-chain corridors monitored: ` + cold.map((s) => `${s.id} holding ${s.vehicle.temp} (${s.statusLabel})`).join('; ') + '. Zero temperature excursions detected.';
    }
    if (q.includes('custom') || q.includes('approv')) {
      if (!customs.length) return 'All customs manifests are currently cleared with no pending holds.';
      return `Pending customs review: ${customs.map((s) => `${s.id} (${s.origin.city} → ${s.destination.city})`).join(', ')}. Open Shipment Tracking to approve pre-clearance.`;
    }
    const active = state.shipments.filter((s) => s.status !== 'delivered').length;
    return `Fleet snapshot: ${active} active shipments across ${state.inventory.length} tracked cargo SKUs. ${delayed.length} delayed, ${customs.length} pending customs sign-off. Priority action: ${delayed[0] ? `review ${delayed[0].id} carrier swap` : customs[0] ? `approve ${customs[0].id} customs form` : 'all routes healthy'}.`;
  }

  /* ========================================================================
     MODALS (Create Shipment · Confirmations · Contact Sheet · Cargo Detail)
     ======================================================================== */
  function openModal(html) {
    const host = document.getElementById('modalHost');
    host.innerHTML = html;
    host.hidden = false;
    const firstInput = host.querySelector('input, select, button');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    const host = document.getElementById('modalHost');
    host.hidden = true;
    host.innerHTML = '';
  }

  function openNewShipmentModal() {
    const hubs = Object.keys(window.SENTRY_HUBS);
    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="newShipTitle">
        <div class="bento-head" style="margin-bottom:0;">
          <h2 class="modal-title" id="newShipTitle">Create new shipment</h2>
          <button type="button" class="circle-icon-btn" style="width:34px;height:34px;" data-close-modal aria-label="Close">${ic('close', 'ic-sm')}</button>
        </div>
        <form id="createShipmentForm" novalidate>
          <div class="field-grid">
            <label class="field">Origin hub
              <select name="origin">
                ${hubs.map((h) => `<option value="${esc(h)}" ${h === 'Hamburg, DE' ? 'selected' : ''}>${esc(h)}</option>`).join('')}
              </select>
            </label>
            <label class="field">Destination hub
              <select name="destination">
                ${hubs.map((h) => `<option value="${esc(h)}" ${h === 'Frankfurt, DE' ? 'selected' : ''}>${esc(h)}</option>`).join('')}
              </select>
            </label>
          </div>
          <div class="field-grid" style="margin-top:12px;">
            <label class="field">Transport mode
              <select name="mode">
                <option value="truck">Road Freight (Truck)</option>
                <option value="van">Express Cold Van</option>
                <option value="plane">Air Freight</option>
                <option value="ship">Ocean Feeder</option>
              </select>
            </label>
            <label class="field">Carrier name
              <input type="text" name="carrier" placeholder="e.g. Alpine Road Cargo" value="Alpine Road Cargo">
            </label>
          </div>
          <div class="field-grid" style="margin-top:12px;">
            <label class="field">Cargo description
              <input type="text" name="cargo" placeholder="e.g. Medical Optics Pallets" value="Industrial Sensor Crates">
            </label>
            <label class="field">Weight (kg)
              <input type="number" name="weight" min="50" max="50000" value="4200">
            </label>
          </div>
          <div class="field-err" id="newShipErr" style="min-height:18px;margin-top:8px;"></div>
          <div class="modal-actions">
            <button type="button" class="pill-cta-ghost" data-close-modal>Cancel</button>
            <button type="submit" class="pill-cta-primary">${ic('check', 'ic-sm')}<span>Dispatch shipment</span></button>
          </div>
        </form>
      </div>
    `);

    const form = document.getElementById('createShipmentForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const originKey = fd.get('origin');
      const destKey = fd.get('destination');
      const mode = fd.get('mode');
      const carrier = String(fd.get('carrier') || '').trim();
      const cargo = String(fd.get('cargo') || '').trim();
      const weight = Number(fd.get('weight'));
      const errEl = document.getElementById('newShipErr');

      if (originKey === destKey) {
        errEl.textContent = 'Origin and destination hubs must be different. Please pick another destination.';
        return;
      }
      if (!carrier) {
        errEl.textContent = 'Please enter a carrier name before dispatching.';
        return;
      }
      if (!cargo) {
        errEl.textContent = 'Please enter a cargo description.';
        return;
      }
      if (!weight || weight < 50) {
        errEl.textContent = 'Enter a valid cargo weight of at least 50 kg.';
        return;
      }

      const o = window.SENTRY_HUBS[originKey];
      const d = window.SENTRY_HUBS[destKey];
      const mid1 = [o.coords[0] + (d.coords[0] - o.coords[0]) * 0.35, o.coords[1] + (d.coords[1] - o.coords[1]) * 0.35];
      const mid2 = [o.coords[0] + (d.coords[0] - o.coords[0]) * 0.72, o.coords[1] + (d.coords[1] - o.coords[1]) * 0.72];
      const distKm = Math.max(120, Math.round(haversineKm(o.coords, d.coords) * 1.18));
      const newId = 'SHP-' + (9043 + state.shipments.length);
      const modeMap = { truck: 'Road Freight', van: 'Express Van', plane: 'Air Freight', ship: 'Ocean Feeder' };

      const created = {
        id: newId,
        poRefs: 'PO-' + (4500 + state.shipments.length),
        mode,
        modeLabel: modeMap[mode] || 'Road Freight',
        status: 'transit',
        statusLabel: 'In transit',
        etaShort: Math.max(2, Math.round(distKm / (mode === 'plane' ? 750 : 75))) + 'h 20m',
        etaFull: '29 Dec, 14:00',
        departureTime: '28 Dec, Just now',
        totalDuration: Math.max(3, Math.round(distKm / (mode === 'plane' ? 750 : 75))) + 'h 20m',
        distanceKm: distKm,
        remainingKm: Math.round(distKm * 0.72),
        nextWaypoint: `${o.city.split(',')[0]} Outbound Corridor`,
        nextWaypointDist: '22 km',
        speedKmh: mode === 'plane' ? 810 : mode === 'ship' ? 34 : 84,
        delayReason: '',
        origin: o,
        destination: d,
        routeCoords: [o.coords, mid1, mid2, d.coords],
        progressIdx: 1,
        carrier,
        manager: { name: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', phone: '+1 (415) 555-0199', email: 'h.cole@sentryops.example' },
        swapOption: null,
        vehicle: {
          type: mode,
          code: 'SN-' + (10 + state.shipments.length),
          name: mode === 'plane' ? 'AERO-740F Cargo' : mode === 'van' ? 'VoltVan Sprinter L3' : mode === 'ship' ? 'MV Feeder Class' : 'Nordic E-Hauler 420',
          plate: 'SN-' + (410 + state.shipments.length),
          spacePct: 68,
          weightKg: weight.toLocaleString('en-US') + ' kg',
          temp: mode === 'van' ? '4.0 °C · Chilled' : '18.0 °C · Dry'
        },
        stops: [
          { name: `${o.city} Departure Gate`, time: '28 Dec, Dispatched', state: 'done' },
          { name: 'Mid-corridor Checkpoint', time: 'In progress', state: 'current' },
          { name: `${d.city} Receiving Hub`, time: 'Est. 29 Dec, 14:00', state: 'upcoming' }
        ],
        cargoItems: [{ sku: 'SKU-' + (7000 + state.shipments.length), name: cargo, qty: '12 pallets', weight: weight.toLocaleString('en-US') + ' kg', handling: 'Standard' }],
        documents: [{ id: 'BOL-' + newId.slice(-4), title: `Waybill #${newId}`, type: 'PDF · 240 KB', updated: '28 Dec, Now', status: 'Signed' }],
        activity: [{ author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, Just now', text: `Created and dispatched ${newId} via ${carrier}.` }]
      };

      state.shipments.unshift(created);
      state.selectedId = newId;
      saveState();
      closeModal();
      setView('shipments', { selectedId: newId, shipFilter: 'all' });
      showToast(`Dispatched ${newId} (${o.city.split(',')[0]} → ${d.city.split(',')[0]})`);
    });
  }

  function haversineKm(a, b) {
    const R = 6371;
    const dLat = (b[0] - a[0]) * Math.PI / 180;
    const dLon = (b[1] - a[1]) * Math.PI / 180;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }

  function openConfirmActionModal(action, shipId) {
    const s = state.shipments.find((x) => x.id === shipId);
    if (!s) return;

    const copy = {
      reassign: {
        title: `Reassign ${s.id} to standby carrier?`,
        body: `Transfer active leg from ${s.carrier} to ${s.swapOption ? s.swapOption.carrier : 'Standby Fleet'} (${s.swapOption ? s.swapOption.etaGain : 'faster ETA'}). Status will update to In transit and log an audit note.`,
        cta: 'Confirm reassignment'
      },
      approve: {
        title: `Approve customs release for ${s.id}?`,
        body: `Sign off HS-9027 manifest so ${s.carrier} clears ${s.destination.city} without apron hold.`,
        cta: 'Approve & release'
      },
      hold: {
        title: `Place ${s.id} on hub hold?`,
        body: `Instruct ${s.carrier} to pause at the next relay checkpoint (${s.nextWaypoint}) until Ops Lead resumes transit.`,
        cta: 'Confirm hub hold'
      },
      resume: {
        title: `Resume transit for ${s.id}?`,
        body: `Release hub hold and return ${s.id} to active corridor tracking.`,
        cta: 'Resume transit'
      }
    }[action];

    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="confirmTitle">
        <h2 class="modal-title" id="confirmTitle">${esc(copy.title)}</h2>
        <p style="font-size:12.5px;color:var(--ink-secondary);line-height:1.55;">${esc(copy.body)}</p>
        <div class="modal-actions">
          <button type="button" class="pill-cta-ghost" data-close-modal>Cancel</button>
          <button type="button" class="pill-cta-primary" id="btnConfirmExec">${ic('check', 'ic-sm')}<span>${esc(copy.cta)}</span></button>
        </div>
      </div>
    `);

    document.getElementById('btnConfirmExec').onclick = () => {
      if (action === 'reassign' && s.swapOption) {
        s.carrier = s.swapOption.carrier;
        s.manager.name = s.swapOption.manager;
        s.manager.initials = s.swapOption.manager.split(' ').map((w) => w[0]).join('').slice(0, 2);
        s.status = 'transit';
        s.statusLabel = 'In transit · Swapped';
        s.etaShort = '2h 15m';
        s.delayReason = '';
        s.swapOption = null;
        s.activity.unshift({ author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, Just now', text: `Reassigned corridor to ${s.carrier}. ETA recovered by 35 min.` });
        showToast(`${s.id} reassigned to ${s.carrier}`);
      } else if (action === 'approve') {
        s.status = 'transit';
        s.statusLabel = 'In transit · Cleared';
        s.etaShort = '4h 10m';
        s.delayReason = '';
        s.documents.forEach((d) => { if (d.status === 'Needs Approval') d.status = 'Approved'; });
        s.activity.unshift({ author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, Just now', text: 'Approved HS-9027 customs pre-clearance. Flight cleared for direct release.' });
        showToast(`Customs release approved for ${s.id}`);
      } else if (action === 'hold') {
        s.status = 'hold';
        s.statusLabel = 'On hold';
        s.etaShort = 'Paused';
        s.activity.unshift({ author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, Just now', text: `Placed shipment on hold at ${s.nextWaypoint}.` });
        showToast(`${s.id} placed on hub hold`);
      } else if (action === 'resume') {
        s.status = 'transit';
        s.statusLabel = 'In transit';
        s.etaShort = '3h 50m';
        s.activity.unshift({ author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, Just now', text: 'Resumed active transit.' });
        showToast(`${s.id} resumed transit`);
      }
      saveState();
      closeModal();
      updateChrome();
      render();
    };
  }

  function openContactModal(mode, shipId) {
    const s = state.shipments.find((x) => x.id === shipId);
    if (!s) return;
    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="contactTitle">
        <div class="bento-head" style="margin-bottom:0;">
          <h2 class="modal-title" id="contactTitle">${mode === 'call' ? 'Call' : 'Message'} ${esc(s.manager.name)}</h2>
          <button type="button" class="circle-icon-btn" style="width:34px;height:34px;" data-close-modal aria-label="Close">${ic('close', 'ic-sm')}</button>
        </div>
        <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:var(--bg-page);">
          <div class="c-avatar" style="width:42px;height:42px;">${esc(s.manager.initials)}</div>
          <div>
            <div style="font-weight:700;">${esc(s.manager.name)} · ${esc(s.carrier)}</div>
            <div style="font-size:12px;color:var(--ink-secondary);">${esc(s.manager.phone)} · ${esc(s.id)}</div>
          </div>
        </div>
        ${mode === 'call' ? `
          <p style="font-size:12.5px;color:var(--ink-secondary);">Start a dispatch line call or log this carrier check-in to the shipment activity feed.</p>
          <div class="modal-actions">
            <button type="button" class="pill-cta-ghost" data-close-modal>Close</button>
            <button type="button" class="pill-cta-primary" id="btnLogCall">${ic('phone', 'ic-sm')}<span>Log dispatch call</span></button>
          </div>
        ` : `
          <form id="quickMsgForm">
            <label class="field">Quick message to carrier
              <input type="text" id="quickMsgInput" value="Checking ETA update for ${esc(s.id)} approaching ${esc(s.nextWaypoint)}." required>
            </label>
            <div class="modal-actions" style="margin-top:14px;">
              <button type="button" class="pill-cta-ghost" data-close-modal>Cancel</button>
              <button type="submit" class="pill-cta-primary">${ic('send', 'ic-sm')}<span>Send message</span></button>
            </div>
          </form>
        `}
      </div>
    `);

    const callBtn = document.getElementById('btnLogCall');
    if (callBtn) {
      callBtn.onclick = () => {
        s.activity.unshift({ author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, Just now', text: `Called ${s.manager.name} (${s.manager.phone}) regarding ${s.id}.` });
        saveState();
        closeModal();
        showToast(`Logged call with ${s.manager.name}`);
      };
    }
    const msgForm = document.getElementById('quickMsgForm');
    if (msgForm) {
      msgForm.onsubmit = (e) => {
        e.preventDefault();
        const txt = document.getElementById('quickMsgInput').value.trim();
        if (!txt) return;
        s.activity.unshift({ author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, Just now', text: `Sent to ${s.manager.name}: "${txt}"` });
        saveState();
        closeModal();
        showToast(`Message sent to ${s.manager.name}`);
      };
    }
  }

  function openCargoDetailModal(sku) {
    const item = state.inventory.find((i) => i.sku === sku);
    if (!item) return;
    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="cargoTitle" style="max-width:520px;">
        <div class="bento-head" style="margin-bottom:0;">
          <div>
            <span class="sku-pill">${esc(item.sku)}</span>
            <h2 class="modal-title" id="cargoTitle" style="margin-top:6px;">${esc(item.name)}</h2>
          </div>
          <button type="button" class="circle-icon-btn" style="width:34px;height:34px;" data-close-modal aria-label="Close">${ic('close', 'ic-sm')}</button>
        </div>
        <div class="cargo-detail-grid">
          <div><span>Category</span><strong>${esc(item.category)}</strong></div>
          <div><span>Hub warehouse</span><strong>${esc(item.warehouse)}</strong></div>
          <div><span>Shipper</span><strong>${esc(item.shipper)}</strong></div>
          <div><span>In stock</span><strong>${item.stock} units</strong></div>
          <div><span>Unit value</span><strong>${esc(item.price)}</strong></div>
          <div><span>Weight</span><strong>${esc(item.weight)}</strong></div>
          <div><span>Dimensions</span><strong>${esc(item.dimensions)}</strong></div>
          <div><span>Handling temp</span><strong>${esc(item.tempRange)}</strong></div>
        </div>
        <div class="modal-actions">
          <button type="button" class="pill-cta-ghost" data-close-modal>Close</button>
          ${item.linkedShipment ? `<button type="button" class="pill-cta-primary" id="btnJumpLinked"><span>Track ${esc(item.linkedShipment)}</span>${ic('arrowRight', 'ic-sm')}</button>` : ''}
        </div>
      </div>
    `);
    const jump = document.getElementById('btnJumpLinked');
    if (jump) {
      jump.onclick = () => {
        closeModal();
        setView('detail', { selectedId: item.linkedShipment });
      };
    }
  }

  function openAddCargoModal() {
    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="addCargoTitle">
        <div class="bento-head" style="margin-bottom:0;">
          <h2 class="modal-title" id="addCargoTitle">Add cargo SKU</h2>
          <button type="button" class="circle-icon-btn" style="width:34px;height:34px;" data-close-modal aria-label="Close">${ic('close', 'ic-sm')}</button>
        </div>
        <form id="addCargoForm" novalidate>
          <div class="field-grid">
            <label class="field">Cargo name
              <input type="text" name="name" placeholder="e.g. Cryo Sample Containers">
            </label>
            <label class="field">SKU code
              <input type="text" name="sku" placeholder="e.g. CRY-4402">
            </label>
          </div>
          <div class="field-grid" style="margin-top:12px;">
            <label class="field">Category
              <select name="category">
                <option value="Cold chain">Cold chain</option>
                <option value="Industrial">Industrial</option>
                <option value="Medical">Medical</option>
                <option value="Electronics">Electronics</option>
              </select>
            </label>
            <label class="field">Hub warehouse
              <input type="text" name="warehouse" value="San Jose Cold Hub">
            </label>
          </div>
          <div class="field-grid" style="margin-top:12px;">
            <label class="field">Shipper
              <input type="text" name="shipper" placeholder="e.g. Pacific BioSupply">
            </label>
            <label class="field">Stock units
              <input type="number" name="stock" min="1" value="120">
            </label>
          </div>
          <div class="field-err" id="addCargoErr" style="min-height:18px;margin-top:8px;"></div>
          <div class="modal-actions">
            <button type="button" class="pill-cta-ghost" data-close-modal>Cancel</button>
            <button type="submit" class="pill-cta-primary">${ic('check', 'ic-sm')}<span>Save SKU</span></button>
          </div>
        </form>
      </div>
    `);

    const form = document.getElementById('addCargoForm');
    form.onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const sku = String(fd.get('sku') || '').trim().toUpperCase();
      const shipper = String(fd.get('shipper') || '').trim();
      const stock = Number(fd.get('stock'));
      const err = document.getElementById('addCargoErr');

      if (!name || !sku || !shipper || !stock) {
        err.textContent = 'Please fill in cargo name, SKU code, shipper, and a positive stock count.';
        return;
      }

      state.inventory.unshift({
        sku,
        name,
        subtitle: `${fd.get('category')} · Newly registered`,
        category: fd.get('category'),
        warehouse: String(fd.get('warehouse') || 'Central Hub').trim(),
        shipper,
        stock,
        price: '$480',
        updated: '28 Dec, 2026',
        weight: '42 kg / crate',
        dimensions: '64 × 44 × 38 cm',
        tempRange: fd.get('category') === 'Cold chain' ? '2 °C – 6 °C' : 'Ambient dry',
        linkedShipment: state.shipments[0] ? state.shipments[0].id : ''
      });
      saveState();
      closeModal();
      render();
      showToast(`Added cargo SKU ${sku}`);
    };
  }

  function openAlertsModal() {
    const items = state.shipments.filter((s) => s.status === 'delayed' || s.status === 'customs' || s.status === 'hold');
    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="alertsTitle">
        <div class="bento-head" style="margin-bottom:0;">
          <h2 class="modal-title" id="alertsTitle">Pending dispatch alerts (${items.length})</h2>
          <button type="button" class="circle-icon-btn" style="width:34px;height:34px;" data-close-modal aria-label="Close">${ic('close', 'ic-sm')}</button>
        </div>
        ${items.length === 0 ? '<p style="color:var(--ink-secondary);font-size:12.5px;">All corridors are currently clear with zero pending alerts.</p>' : `
          <div class="task-list">
            ${items.map((s) => `
              <div class="task-row" data-alert-jump="${esc(s.id)}">
                <div class="task-icon-box">${modeIcon(s.mode)}</div>
                <div class="task-main">
                  <div class="task-code">${esc(s.id)} · ${esc(s.statusLabel)}</div>
                  <div class="task-sub">${esc(s.delayReason || `${s.origin.city} → ${s.destination.city}`)}</div>
                </div>
                <span class="row-inspect-chip"><span>Open</span>${ic('arrowRight', 'ic-xs')}</span>
              </div>
            `).join('')}
          </div>
        `}
        <div class="modal-actions">
          <button type="button" class="pill-cta-ghost" data-close-modal>Close</button>
        </div>
      </div>
    `);
    document.querySelectorAll('[data-alert-jump]').forEach((el) => {
      el.onclick = () => {
        closeModal();
        setView('detail', { selectedId: el.dataset.alertJump });
      };
    });
  }

  function openProfileModal() {
    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="profTitle">
        <div class="bento-head" style="margin-bottom:0;">
          <h2 class="modal-title" id="profTitle">Workspace &amp; preferences</h2>
          <button type="button" class="circle-icon-btn" style="width:34px;height:34px;" data-close-modal aria-label="Close">${ic('close', 'ic-sm')}</button>
        </div>
        <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;background:var(--bg-page);">
          <div class="rail-avatar" style="width:44px;height:44px;">HC</div>
          <div>
            <div style="font-weight:700;">Hannah Cole</div>
            <div style="font-size:12px;color:var(--ink-secondary);">Global Logistics Lead · SENTRY Ops</div>
          </div>
        </div>
        <p style="font-size:12px;color:var(--ink-muted);">Keyboard shortcuts: press <strong>1–5</strong> to switch views, <strong>⌘/</strong> to search, and <strong>Esc</strong> to close dialogs.</p>
        <div class="modal-actions">
          <button type="button" class="pill-cta-ghost" id="btnResetDemoData">${ic('refresh', 'ic-sm')}<span>Reset demo data</span></button>
          <button type="button" class="pill-cta-primary" data-close-modal>Done</button>
        </div>
      </div>
    `);
    document.getElementById('btnResetDemoData').onclick = () => {
      sessionStorage.removeItem(STORAGE_KEY);
      loadState();
      closeModal();
      render();
      showToast('Demo data restored to defaults');
    };
  }

  function openDocPreview(idx) {
    const s = getSelectedShipment();
    const d = s && s.documents[idx];
    if (!d) return;
    openModal(`
      <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="docTitle">
        <div class="bento-head" style="margin-bottom:0;">
          <h2 class="modal-title" id="docTitle">${esc(d.title)}</h2>
          <button type="button" class="circle-icon-btn" style="width:34px;height:34px;" data-close-modal aria-label="Close">${ic('close', 'ic-sm')}</button>
        </div>
        <div style="padding:16px;border-radius:14px;background:var(--bg-page);font-size:12.5px;display:flex;flex-direction:column;gap:8px;">
          <div><strong>Document ID:</strong> ${esc(d.id)}</div>
          <div><strong>Shipment:</strong> ${esc(s.id)} (${esc(s.origin.city)} → ${esc(s.destination.city)})</div>
          <div><strong>Carrier:</strong> ${esc(s.carrier)} · ${esc(s.vehicle.name)}</div>
          <div><strong>Status:</strong> <span class="status-pill ${d.status === 'Needs Approval' ? 'is-warn' : 'is-good'}">${esc(d.status)}</span></div>
          <div><strong>File:</strong> ${esc(d.type)} · Updated ${esc(d.updated)}</div>
        </div>
        <div class="modal-actions">
          <button type="button" class="pill-cta-ghost" data-close-modal>Close</button>
          <button type="button" class="pill-cta-primary" id="btnDownloadSim">${ic('fileText', 'ic-sm')}<span>Download copy</span></button>
        </div>
      </div>
    `);
    document.getElementById('btnDownloadSim').onclick = () => {
      closeModal();
      showToast(`Prepared ${d.id}.pdf for download`);
    };
  }

  /* ========================================================================
     RENDER & EVENT WIRING
     ======================================================================== */
  function render() {
    const stage = document.getElementById('viewStage');
    if (state.view === 'dashboard') {
      stage.innerHTML = renderDashboard();
      const mapList = state.shipments.filter((s) => {
        if (state.dashMapFilter === 'attention') return s.status === 'delayed' || s.status === 'customs';
        if (state.dashMapFilter === 'transit') return s.status === 'transit';
        if (state.dashMapFilter === 'road') return s.mode === 'truck' || s.mode === 'van';
        if (state.dashMapFilter === 'air_sea') return s.mode === 'plane' || s.mode === 'ship';
        return true;
      });
      window.SentryMaps.mountOverviewMap('overviewMap', mapList, (id) => setView('detail', { selectedId: id }));
    } else if (state.view === 'shipments') {
      stage.innerHTML = renderShipments();
      const active = getSelectedShipment();
      if (active) window.SentryMaps.mountActiveRouteMap('activeRouteMap', active);
    } else if (state.view === 'detail') {
      stage.innerHTML = renderDetail();
      const active = getSelectedShipment();
      if (active) window.SentryMaps.mountDetailRouteMap('detailRouteMap', active);
    } else if (state.view === 'inventory') {
      stage.innerHTML = renderInventory();
    } else if (state.view === 'analytics') {
      stage.innerHTML = renderAnalytics();
    }
    bindStageEvents();
  }

  function bindStageEvents() {
    const stage = document.getElementById('viewStage');

    stage.querySelectorAll('[data-dash-jump]').forEach((el) => {
      el.onclick = () => {
        const [v, f] = el.dataset.dashJump.split(':');
        setView(v, { shipFilter: f });
      };
    });

    const dashFilter = document.getElementById('dashMapFilter');
    if (dashFilter) {
      dashFilter.onchange = () => {
        state.dashMapFilter = dashFilter.value;
        render();
      };
    }

    const detailSwitch = document.getElementById('detailShipSwitch');
    if (detailSwitch) {
      detailSwitch.onchange = () => {
        state.selectedId = detailSwitch.value;
        state.showDetailedRoute = false;
        updateChrome();
        render();
      };
    }

    stage.querySelectorAll('[data-zoom]').forEach((btn) => {
      btn.onclick = () => {
        const [id, d] = btn.dataset.zoom.split(':');
        window.SentryMaps.zoom(id, Number(d));
      };
    });

    stage.querySelectorAll('[data-ship-filter]').forEach((btn) => {
      btn.onclick = () => {
        state.shipFilter = btn.dataset.shipFilter;
        render();
      };
    });

    const clearShip = document.getElementById('btnClearShipFilters');
    if (clearShip) {
      clearShip.onclick = () => {
        state.shipFilter = 'all';
        state.search = '';
        document.getElementById('globalSearch').value = '';
        render();
      };
    }

    stage.querySelectorAll('[data-select-ship]').forEach((card) => {
      card.onclick = (e) => {
        if (e.target.closest('button')) return;
        state.selectedId = card.dataset.selectShip;
        render();
      };
    });

    stage.querySelectorAll('[data-open-detail]').forEach((el) => {
      el.onclick = (e) => {
        e.stopPropagation();
        setView('detail', { selectedId: el.dataset.openDetail });
      };
    });

    stage.querySelectorAll('[data-contact]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const [mode, id] = btn.dataset.contact.split(':');
        openContactModal(mode, id);
      };
    });

    stage.querySelectorAll('[data-action-confirm]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const [act, id] = btn.dataset.actionConfirm.split(':');
        openConfirmActionModal(act, id);
      };
    });

    stage.querySelectorAll('[data-copy-id]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.copyId;
        if (navigator.clipboard) navigator.clipboard.writeText(id).catch(() => {});
        showToast(`Copied ${id} to clipboard`);
      };
    });

    stage.querySelectorAll('[data-detail-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.detailTab = btn.dataset.detailTab;
        render();
      };
    });

    const toggleStops = document.getElementById('btnToggleStops');
    if (toggleStops) {
      toggleStops.onclick = () => {
        state.showDetailedRoute = !state.showDetailedRoute;
        render();
      };
    }

    stage.querySelectorAll('[data-doc-preview]').forEach((btn) => {
      btn.onclick = () => openDocPreview(Number(btn.dataset.docPreview));
    });

    const noteForm = document.getElementById('activityNoteForm');
    if (noteForm) {
      noteForm.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById('activityNoteInput');
        const txt = inp.value.trim();
        if (!txt) {
          showToast('Type a short dispatch note first');
          inp.focus();
          return;
        }
        const s = getSelectedShipment();
        s.activity.unshift({ author: 'Hannah Cole', initials: 'HC', role: 'Ops Lead', time: '28 Dec, Just now', text: txt });
        saveState();
        render();
        showToast(`Note added to ${s.id}`);
      };
    }

    stage.querySelectorAll('[data-inv-cat]').forEach((btn) => {
      btn.onclick = () => {
        state.invCategory = btn.dataset.invCat;
        render();
      };
    });

    const clearInv = document.getElementById('btnClearInvFilters');
    if (clearInv) {
      clearInv.onclick = () => {
        state.invCategory = 'all';
        state.search = '';
        document.getElementById('globalSearch').value = '';
        render();
      };
    }

    const addCargo = document.getElementById('btnAddCargo');
    if (addCargo) addCargo.onclick = openAddCargoModal;

    stage.querySelectorAll('[data-open-cargo]').forEach((row) => {
      row.onclick = () => openCargoDetailModal(row.dataset.openCargo);
    });

    stage.querySelectorAll('[data-range]').forEach((btn) => {
      btn.onclick = () => {
        state.analyticsRange = btn.dataset.range;
        state.selectedMonthIdx = 0;
        render();
      };
    });

    stage.querySelectorAll('[data-month-idx]').forEach((btn) => {
      btn.onclick = () => {
        state.selectedMonthIdx = Number(btn.dataset.monthIdx);
        render();
      };
    });

    stage.querySelectorAll('[data-ai-prompt]').forEach((chip) => {
      chip.onclick = () => {
        const q = chip.dataset.aiPrompt;
        state.chat.push({ role: 'user', text: q });
        state.chat.push({ role: 'bot', text: generateAiReply(q) });
        render();
        const feed = document.getElementById('aiChatFeed');
        if (feed) feed.scrollTop = feed.scrollHeight;
      };
    });

    const resetChat = document.getElementById('btnResetChat');
    if (resetChat) {
      resetChat.onclick = () => {
        state.chat = [{ role: 'bot', text: 'Ready. Ask me about delayed routes, cold-chain telemetry, customs holds, or SLA performance.' }];
        render();
      };
    }

    const aiForm = document.getElementById('aiChatForm');
    if (aiForm) {
      aiForm.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById('aiChatInput');
        const q = inp.value.trim();
        if (!q) return;
        state.chat.push({ role: 'user', text: q });
        state.chat.push({ role: 'bot', text: generateAiReply(q) });
        render();
        const feed = document.getElementById('aiChatFeed');
        if (feed) feed.scrollTop = feed.scrollHeight;
      };
    }
  }

  function initGlobalEvents() {
    if (window.SentryIcons) window.SentryIcons.hydrate(document);

    document.querySelectorAll('.rail-item[data-view]').forEach((btn) => {
      btn.onclick = () => setView(btn.dataset.view);
    });

    document.getElementById('railBrandBtn').onclick = () => setView('dashboard');
    document.getElementById('btnNewShipmentTop').onclick = openNewShipmentModal;
    document.getElementById('btnAlertsBell').onclick = openAlertsModal;
    document.getElementById('btnProfile').onclick = openProfileModal;
    document.getElementById('btnOpenAi').onclick = () => {
      setView('analytics');
      setTimeout(() => {
        const inp = document.getElementById('aiChatInput');
        if (inp) inp.focus();
      }, 60);
    };

    document.getElementById('themeToggleBtn').onclick = () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      syncThemeButton();
      window.SentryMaps.syncTheme();
      render();
      showToast(next === 'dark' ? 'Switched to Dark Mode' : 'Switched to Light Mode');
    };

    const searchInput = document.getElementById('globalSearch');
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      if (state.view === 'shipments' || state.view === 'inventory') {
        render();
      } else if (state.search.trim().length >= 2) {
        setView('shipments');
      }
    });

    document.body.addEventListener('click', (e) => {
      const navEl = e.target.closest('[data-nav]');
      if (navEl) setView(navEl.dataset.nav);

      if (e.target.closest('[data-close-modal]') || e.target.id === 'modalHost') {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        searchInput.focus();
        return;
      }
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      const mapKeys = { '1': 'dashboard', '2': 'shipments', '3': 'detail', '4': 'inventory', '5': 'analytics' };
      if (mapKeys[e.key]) setView(mapKeys[e.key]);
    });
  }

  function applyUrlParams() {
    try {
      const p = new URLSearchParams(window.location.search);
      const v = p.get('view');
      if (v && ['dashboard', 'shipments', 'detail', 'inventory', 'analytics'].includes(v)) state.view = v;
      const id = p.get('id');
      if (id && state.shipments.some((s) => s.id === id)) state.selectedId = id;
      const th = p.get('theme');
      if (th === 'dark' || th === 'light') document.documentElement.setAttribute('data-theme', th);
    } catch (_) {}
  }

  loadState();
  applyUrlParams();
  initGlobalEvents();
  updateChrome();
  render();
})();
