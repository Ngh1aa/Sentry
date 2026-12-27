// SENTRY // Smart Delivery Ops — Visual Rendering Engine
// Clean Violet/Coral/Sky SVG charts, Live Route Arc, Courier Dispatch Pass & 3-Step Journey

const SentryVisuals = {

  // 1. ETA Drift Curve (Planned vs Actual Minutes)
  renderVelocityChart(containerId, curveData) {
    const container = document.getElementById(containerId);
    if (!container || !curveData) return;

    const width = 420;
    const height = 142;
    const padX = 24;
    const padY = 24;

    const maxVal = Math.max(...curveData.actualValues, 25) * 1.18;
    const pointsActual = curveData.actualValues.map((val, idx) => ({
      x: padX + (idx / (curveData.actualValues.length - 1)) * (width - padX * 2),
      y: height - padY - (val / maxVal) * (height - padY * 2)
    }));
    const pointsBaseline = curveData.baselineValues.map((val, idx) => ({
      x: padX + (idx / (curveData.baselineValues.length - 1)) * (width - padX * 2),
      y: height - padY - (val / maxVal) * (height - padY * 2)
    }));

    function buildSmoothPath(pts) {
      if (pts.length < 2) return '';
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = i > 0 ? pts[i - 1] : pts[i];
        const p1 = pts[i], p2 = pts[i + 1];
        const p3 = i !== pts.length - 2 ? pts[i + 2] : p2;
        d += ` C ${(p1.x + (p2.x - p0.x) / 6).toFixed(1)} ${(p1.y + (p2.y - p0.y) / 6).toFixed(1)}, ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)} ${(p2.y - (p3.y - p1.y) / 6).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      }
      return d;
    }

    const actualPath = buildSmoothPath(pointsActual);
    const baselinePath = buildSmoothPath(pointsBaseline);
    const areaPath = `${actualPath} L ${pointsActual[pointsActual.length - 1].x.toFixed(1)} ${height - padY} L ${pointsActual[0].x.toFixed(1)} ${height - padY} Z`;
    const lastPt = pointsActual[pointsActual.length - 1];
    const tagX = Math.max(padX, Math.min(width - 80, lastPt.x - 74));
    const tagY = Math.max(4, lastPt.y - 26);

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="ETA drift ${curveData.spikeValue}">
        <defs>
          <linearGradient id="sentryVelocityArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--ds-dataviz-diverging-negative)" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="var(--ds-dataviz-diverging-negative)" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${padY}" x2="${width - padX}" y2="${padY}" stroke="var(--ds-dataviz-grid)" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="${padX}" y1="${(height / 2).toFixed(1)}" x2="${width - padX}" y2="${(height / 2).toFixed(1)}" stroke="var(--ds-dataviz-grid)" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="var(--ds-border-subtle)" stroke-width="1"/>
        <path d="${baselinePath}" fill="none" stroke="var(--ds-dataviz-categorical-1)" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.85"/>
        <path d="${areaPath}" fill="url(#sentryVelocityArea)"/>
        <path d="${actualPath}" fill="none" stroke="var(--ds-dataviz-diverging-negative)" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="${lastPt.x.toFixed(1)}" cy="${lastPt.y.toFixed(1)}" r="4" fill="var(--ds-dataviz-diverging-negative)" stroke="var(--ds-surface-raised)" stroke-width="2"/>
        <g transform="translate(${tagX.toFixed(1)}, ${tagY.toFixed(1)})">
          <rect width="74" height="20" rx="5" fill="var(--ds-action-danger-bg)"/>
          <text x="37" y="13.5" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="#ffffff" text-anchor="middle">${curveData.spikeValue}</text>
        </g>
        <text x="${pointsActual[0].x}" y="${height - 6}" font-family="var(--font-mono)" font-size="11" fill="var(--ds-dataviz-axis)">${curveData.labels?.[0] || ''}</text>
        <text x="${width / 2}" y="${height - 6}" font-family="var(--font-mono)" font-size="11" fill="var(--ds-dataviz-muted)" text-anchor="middle">Planned ETA</text>
        <text x="${lastPt.x}" y="${height - 6}" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--ds-feedback-danger-text)" text-anchor="end">${curveData.labels?.[curveData.labels.length - 1] || 'Now'}</text>
      </svg>
    `;
  },

  // 2. Urgency Score Ring
  renderDonutGauge(containerId, score, maxScore = 100) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const radius = 38;
    const circumference = 2 * Math.PI * radius;
    const strokeOffset = circumference - (score / maxScore) * circumference;

    let strokeVar = 'var(--ds-feedback-danger-icon)';
    let textVar = 'var(--ds-feedback-danger-text)';
    let gradeLabel = 'URGENT';
    if (score < 50) {
      strokeVar = 'var(--ds-feedback-success-icon)';
      textVar = 'var(--ds-feedback-success-text)';
      gradeLabel = 'ON TIME';
    } else if (score < 75) {
      strokeVar = 'var(--ds-feedback-warning-icon)';
      textVar = 'var(--ds-feedback-warning-text)';
      gradeLabel = 'WATCH';
    }

    container.innerHTML = `
      <div class="donut-gauge-wrap">
        <svg viewBox="0 0 96 96" class="donut-svg" role="img" aria-label="Urgency score ${score}, ${gradeLabel}">
          <circle cx="48" cy="48" r="${radius}" fill="none" stroke="var(--ds-border-subtle)" stroke-width="8"/>
          <circle cx="48" cy="48" r="${radius}" fill="none" stroke="${strokeVar}" stroke-width="8"
            stroke-dasharray="${circumference}" stroke-dashoffset="${strokeOffset}"
            stroke-linecap="round" transform="rotate(-90 48 48)"
            style="transition: stroke-dashoffset 0.5s cubic-bezier(0.2, 0, 0, 1);"/>
        </svg>
        <div class="donut-center-text">
          <span class="donut-score mono bold" style="color: ${textVar};">${score}</span>
          <span class="donut-lbl">${gradeLabel}</span>
        </div>
      </div>
    `;
  },

  // 3. Live Route Arc (Hub -> Drop-Off)
  renderGeoHopDiagram(containerId, geoData) {
    const container = document.getElementById(containerId);
    if (!container || !geoData) return;

    const isDelayed = geoData.isImpossible;
    const arcColor = isDelayed ? 'var(--ds-feedback-danger-icon)' : 'var(--ds-sky-500)';
    const shortName = name => String(name || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
    const origin = shortName(geoData.origin.name);
    const dest = shortName(geoData.destination.name);

    container.innerHTML = `
      <div class="geo-hop-box">
        <div class="geo-hop-header">
          <span class="geo-tag mono">${geoData.distanceKm} · ${geoData.timeDeltaMin}</span>
          <span class="badge-tag ${isDelayed ? 'tag-danger' : 'tag-clean'}">${geoData.speedKmh}</span>
        </div>
        <svg viewBox="0 0 340 74" class="geo-arc-svg" role="img" aria-label="Route from ${origin} to ${dest}">
          <line x1="20" y1="48" x2="320" y2="48" stroke="var(--ds-border-subtle)" stroke-width="1"/>
          <circle cx="58" cy="48" r="6.5" fill="var(--ds-surface-brand-subtle)" stroke="var(--ds-sky-500)" stroke-width="2"/>
          <text x="58" y="68" font-family="var(--font-mono)" font-size="11" fill="var(--ds-text-secondary)" text-anchor="middle">${origin}</text>
          <path d="M 58 48 Q 170 6, 282 48" fill="none" stroke="${arcColor}" stroke-width="2.2" stroke-dasharray="5 4"/>
          <circle cx="170" cy="27" r="3.5" fill="${arcColor}"/>
          <circle cx="282" cy="48" r="6.5" fill="${isDelayed ? 'var(--ds-feedback-danger-surface)' : 'var(--ds-feedback-success-surface)'}" stroke="${arcColor}" stroke-width="2"/>
          <text x="282" y="68" font-family="var(--font-mono)" font-size="11" fill="${isDelayed ? 'var(--ds-feedback-danger-text)' : 'var(--ds-text-primary)'}" font-weight="700" text-anchor="middle">${dest}</text>
        </svg>
        <div class="geo-verdict-bar ${isDelayed ? 'is-danger' : 'is-clean'}">
          <svg class="sentry-icon sentry-icon-sm" viewBox="0 0 24 24" aria-hidden="true">
            ${isDelayed ? '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>' : '<polyline points="20 6 9 17 4 12"/>'}
          </svg>
          <span>${geoData.verdict}</span>
        </div>
      </div>
    `;
  },

  // 4. Courier & Parcel Dispatch Card (Visual Card Slot)
  renderVirtualCard(containerId, cardVisual) {
    const container = document.getElementById(containerId);
    if (!container || !cardVisual) return;

    container.innerHTML = `
      <div class="virtual-card-widget" style="background: ${cardVisual.gradient};">
        <div class="card-widget-top">
          <div class="card-brand-title">${cardVisual.type}</div>
          <div class="card-network-logo">${cardVisual.brand}</div>
        </div>
        <div class="card-pan-row mono" style="margin-top: 6px; letter-spacing: 0.04em;">${cardVisual.panMasked}</div>
        <div class="card-widget-bottom" style="margin-top: 10px;">
          <div>
            <div class="card-sub-lbl">UNIT / STATUS</div>
            <div class="card-holder-name mono">${cardVisual.cardholder}</div>
          </div>
          <div style="text-align: right;">
            <div class="card-sub-lbl">RATING</div>
            <div class="card-holder-name mono">${cardVisual.expiry}</div>
          </div>
        </div>
      </div>
    `;
  },

  // 5. Horizontal 3-Step Delivery Journey
  renderEntityGraph(containerId, graphData) {
    const container = document.getElementById(containerId);
    if (!container || !graphData) return;

    let nodesHtml = '';
    graphData.forEach((step, idx) => {
      const tone = step.status === 'danger' ? 'node-danger' : (step.status === 'warning' ? 'node-warning' : 'node-clean');
      nodesHtml += `
        <div class="entity-step-node ${tone}">
          <div class="entity-node-top">
            <span class="entity-step-num">0${idx + 1}</span>
            <span class="entity-link-lbl">${step.label}</span>
          </div>
          <div class="entity-name">${step.from}</div>
          <div class="entity-target">→ ${step.to}</div>
        </div>
      `;
    });

    container.innerHTML = `<div class="entity-graph-strip">${nodesHtml}</div>`;
  }
};

window.SentryVisuals = SentryVisuals;
