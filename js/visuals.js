// SENTRY // Editorial SVG Data Visualization Engine
// Styled with uiux-ai-workspace OKLCH tokens: crisp hairline grids, tabular numbers, no neon glow

const SentryVisuals = {

  // 1. Spend Velocity vs. Normal Area Curve
  renderVelocityChart(containerId, curveData) {
    const container = document.getElementById(containerId);
    if (!container || !curveData) return;

    const width = 420;
    const height = 148;
    const padX = 24;
    const padY = 26;

    const maxVal = Math.max(...curveData.actualValues, 100) * 1.18;
    const minVal = 0;

    const pointsActual = curveData.actualValues.map((val, idx) => {
      const x = padX + (idx / (curveData.actualValues.length - 1)) * (width - padX * 2);
      const y = height - padY - ((val - minVal) / (maxVal - minVal)) * (height - padY * 2);
      return { x, y, val };
    });

    const pointsBaseline = curveData.baselineValues.map((val, idx) => {
      const x = padX + (idx / (curveData.baselineValues.length - 1)) * (width - padX * 2);
      const y = height - padY - ((val - minVal) / (maxVal - minVal)) * (height - padY * 2);
      return { x, y, val };
    });

    function buildSmoothPath(pts) {
      if (pts.length < 2) return '';
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const p0 = i > 0 ? pts[i - 1] : pts[i];
        const p1 = pts[i];
        const p2 = pts[i + 1];
        const p3 = i !== pts.length - 2 ? pts[i + 2] : p2;
        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;
        d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
      }
      return d;
    }

    const actualPath = buildSmoothPath(pointsActual);
    const baselinePath = buildSmoothPath(pointsBaseline);
    const areaPath = `${actualPath} L ${pointsActual[pointsActual.length - 1].x.toFixed(1)} ${height - padY} L ${pointsActual[0].x.toFixed(1)} ${height - padY} Z`;
    const lastPt = pointsActual[pointsActual.length - 1];
    const tagX = Math.max(padX, Math.min(width - 84, lastPt.x - 76));
    const tagY = Math.max(4, lastPt.y - 26);

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" class="chart-svg" role="img" aria-label="Spend velocity spike ${curveData.spikeValue}">
        <defs>
          <linearGradient id="sentryVelocityArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--ds-dataviz-diverging-negative)" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="var(--ds-dataviz-diverging-negative)" stop-opacity="0.01"/>
          </linearGradient>
        </defs>

        <!-- Subtle Ledger Gridlines -->
        <line x1="${padX}" y1="${padY}" x2="${width - padX}" y2="${padY}" stroke="var(--ds-dataviz-grid)" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="${padX}" y1="${(height / 2).toFixed(1)}" x2="${width - padX}" y2="${(height / 2).toFixed(1)}" stroke="var(--ds-dataviz-grid)" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="var(--ds-border-subtle)" stroke-width="1"/>

        <!-- Normal Baseline (Jade) -->
        <path d="${baselinePath}" fill="none" stroke="var(--ds-dataviz-categorical-1)" stroke-width="1.75" stroke-dasharray="4 3" opacity="0.85"/>

        <!-- Actual Velocity Area & Line (Crimson) -->
        <path d="${areaPath}" fill="url(#sentryVelocityArea)"/>
        <path d="${actualPath}" fill="none" stroke="var(--ds-dataviz-diverging-negative)" stroke-width="2.25" stroke-linecap="round"/>

        <!-- Peak Marker -->
        <line x1="${lastPt.x.toFixed(1)}" y1="${lastPt.y.toFixed(1)}" x2="${lastPt.x.toFixed(1)}" y2="${height - padY}" stroke="var(--ds-dataviz-diverging-negative)" stroke-width="1" stroke-dasharray="2 2" opacity="0.65"/>
        <circle cx="${lastPt.x.toFixed(1)}" cy="${lastPt.y.toFixed(1)}" r="4" fill="var(--ds-dataviz-diverging-negative)" stroke="var(--ds-surface-raised)" stroke-width="2"/>

        <!-- Crisp Editorial Value Pill -->
        <g transform="translate(${tagX.toFixed(1)}, ${tagY.toFixed(1)})">
          <rect width="76" height="20" rx="5" fill="var(--ds-action-danger-bg)"/>
          <text x="38" y="13.5" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--ds-action-danger-text)" text-anchor="middle">${curveData.spikeValue}</text>
        </g>

        <!-- Axis Labels -->
        <text x="${pointsActual[0].x}" y="${height - 6}" font-family="var(--font-mono)" font-size="11" fill="var(--ds-dataviz-axis)">${curveData.labels?.[0] || '00:00'}</text>
        <text x="${width / 2}" y="${height - 6}" font-family="var(--font-mono)" font-size="11" fill="var(--ds-dataviz-muted)" text-anchor="middle">Normal baseline (dashed)</text>
        <text x="${lastPt.x}" y="${height - 6}" font-family="var(--font-mono)" font-size="11" font-weight="600" fill="var(--ds-feedback-danger-text)" text-anchor="end">${curveData.labels?.[curveData.labels.length - 1] || 'Now'}</text>
      </svg>
    `;
  },

  // 2. Editorial Risk Score Ring
  renderDonutGauge(containerId, score, maxScore = 100) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    const strokeOffset = circumference - (score / maxScore) * circumference;

    let strokeVar = 'var(--ds-feedback-danger-icon)';
    let textVar = 'var(--ds-feedback-danger-text)';
    let gradeLabel = 'HIGH RISK';
    if (score < 50) {
      strokeVar = 'var(--ds-feedback-success-icon)';
      textVar = 'var(--ds-feedback-success-text)';
      gradeLabel = 'LOW RISK';
    } else if (score < 75) {
      strokeVar = 'var(--ds-feedback-warning-icon)';
      textVar = 'var(--ds-feedback-warning-text)';
      gradeLabel = 'REVIEW';
    }

    container.innerHTML = `
      <div class="donut-gauge-wrap">
        <svg viewBox="0 0 112 112" class="donut-svg" role="img" aria-label="Risk score ${score} out of 100, ${gradeLabel}">
          <circle cx="56" cy="56" r="${radius}" fill="none" stroke="var(--ds-border-subtle)" stroke-width="8"/>
          <circle cx="56" cy="56" r="${radius}" fill="none" stroke="${strokeVar}" stroke-width="8"
            stroke-dasharray="${circumference}" stroke-dashoffset="${strokeOffset}"
            stroke-linecap="round" transform="rotate(-90 56 56)"
            style="transition: stroke-dashoffset 0.55s cubic-bezier(0.2, 0, 0, 1);"/>
        </svg>
        <div class="donut-center-text">
          <span class="donut-score mono bold" style="color: ${textVar};">${score}</span>
          <span class="donut-lbl">${gradeLabel}</span>
        </div>
      </div>
    `;
  },

  // 3. Location & Login Distance Diagram
  renderGeoHopDiagram(containerId, geoData) {
    const container = document.getElementById(containerId);
    if (!container || !geoData) return;

    const isImpossible = geoData.isImpossible;
    const arcColor = isImpossible ? 'var(--ds-feedback-danger-icon)' : 'var(--ds-action-primary-bg)';
    const shortCity = name => String(name || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
    const originCity = shortCity(geoData.origin.name);
    const destCity = shortCity(geoData.destination.name);

    container.innerHTML = `
      <div class="geo-hop-box">
        <div class="geo-hop-header">
          <span class="geo-tag mono">${geoData.distanceKm} · ${geoData.timeDeltaMin}</span>
          <span class="badge-tag ${isImpossible ? 'tag-danger' : 'tag-clean'}">${geoData.speedKmh}</span>
        </div>

        <svg viewBox="0 0 340 82" class="geo-arc-svg" role="img" aria-label="Login distance from ${originCity} to ${destCity}: ${geoData.distanceKm}">
          <line x1="20" y1="54" x2="320" y2="54" stroke="var(--ds-border-subtle)" stroke-width="1"/>
          <circle cx="60" cy="54" r="7" fill="var(--ds-surface-brand-subtle)" stroke="var(--ds-action-primary-bg)" stroke-width="2"/>
          <text x="60" y="75" font-family="var(--font-mono)" font-size="11.5" fill="var(--ds-text-secondary)" text-anchor="middle">${originCity}</text>

          <path d="M 60 54 Q 170 6, 280 54" fill="none" stroke="${arcColor}" stroke-width="2" stroke-dasharray="5 4"/>
          <circle cx="170" cy="30" r="3" fill="${arcColor}"/>

          <circle cx="280" cy="54" r="7" fill="${isImpossible ? 'var(--ds-feedback-danger-surface)' : 'var(--ds-surface-brand-subtle)'}" stroke="${arcColor}" stroke-width="2"/>
          <text x="280" y="75" font-family="var(--font-mono)" font-size="11.5" fill="${isImpossible ? 'var(--ds-feedback-danger-text)' : 'var(--ds-text-primary)'}" font-weight="700" text-anchor="middle">${destCity}</text>
        </svg>

        <div class="geo-verdict-bar ${isImpossible ? 'is-danger' : 'is-clean'}">
          <svg class="sentry-icon sentry-icon-sm" viewBox="0 0 24 24" aria-hidden="true">
            ${isImpossible ? '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>' : '<polyline points="20 6 9 17 4 12"/>'}
          </svg>
          <span>${geoData.verdict}</span>
        </div>
      </div>
    `;
  },

  // 4. Refined Payment Card Widget
  renderVirtualCard(containerId, cardVisual) {
    const container = document.getElementById(containerId);
    if (!container || !cardVisual) return;

    container.innerHTML = `
      <div class="virtual-card-widget" style="background: ${cardVisual.gradient};">
        <div class="card-widget-top">
          <div class="card-brand-title">${cardVisual.type}</div>
          <div class="card-network-logo">${cardVisual.brand}</div>
        </div>

        <div class="card-chip-row">
          <div class="card-emv-chip" style="background: ${cardVisual.chipColor};">
            <div class="chip-line"></div>
          </div>
          <svg class="contactless-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M8.5 16.5a5 5 0 0 1 0-9"/>
            <path d="M12 19a8.5 8.5 0 0 1 0-14"/>
            <path d="M15.5 21.5a12 12 0 0 1 0-19"/>
          </svg>
        </div>

        <div class="card-pan-row mono">${cardVisual.panMasked}</div>

        <div class="card-widget-bottom">
          <div>
            <div class="card-sub-lbl">CARDHOLDER</div>
            <div class="card-holder-name">${cardVisual.cardholder}</div>
          </div>
          <div style="text-align: right;">
            <div class="card-sub-lbl">EXPIRES</div>
            <div class="card-holder-name mono">${cardVisual.expiry}</div>
          </div>
        </div>
      </div>
    `;
  },

  // 5. Payment & Session Flow Steps
  renderEntityGraph(containerId, graphData) {
    const container = document.getElementById(containerId);
    if (!container || !graphData) return;

    let nodesHtml = '';
    graphData.forEach(step => {
      const tone = step.status === 'danger' ? 'node-danger' : (step.status === 'warning' ? 'node-warning' : 'node-clean');
      nodesHtml += `
        <div class="entity-step-node ${tone}">
          <div class="entity-name">${step.from}</div>
          <div class="entity-arrow-wrap">
            <span class="entity-link-lbl mono">${step.label}</span>
            <svg class="sentry-icon sentry-icon-sm entity-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </div>
          <div class="entity-target">${step.to}</div>
        </div>
      `;
    });

    container.innerHTML = `<div class="entity-graph-strip">${nodesHtml}</div>`;
  }
};

window.SentryVisuals = SentryVisuals;
