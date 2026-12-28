/* ==========================================================================
   SENTRY — Unified Icon System (24x24 Geometric Outline Set, Lucide-compatible)
   Single source of truth for all UI, Navigation, Modal & Map Pin icons.
   ========================================================================== */

(function () {
  const PATHS = {
    brand:        '<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4l8-4.6z"/><circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none"/>',
    dashboard:    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    shipments:    '<path d="M5 17h14"/><path d="M15 13l4 4-4 4"/><path d="M19 7H5"/><path d="M9 11L5 7l4-4"/>',
    track:        '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    inventory:    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
    analytics:    '<path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>',

    truck:        '<rect x="1" y="5" width="14" height="11" rx="2"/><path d="M15 9h4.2l2.8 3.2V16h-7z"/><circle cx="5.5" cy="18" r="2"/><circle cx="18.5" cy="18" r="2"/>',
    van:          '<path d="M2 7h12.5l4.5 4.2V16H2z"/><path d="M14.5 7v5H19"/><circle cx="6.5" cy="18" r="2"/><circle cx="16.5" cy="18" r="2"/>',
    plane:        '<path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    ship:         '<path d="M2 20c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1"/><path d="M4 17l-1-6h18l-1 6"/><path d="M8.5 11V6h7v5"/><path d="M12 6V3"/>',

    search:       '<circle cx="11" cy="11" r="7.5"/><path d="M21 21l-4.35-4.35"/>',
    plus:         '<path d="M12 5v14"/><path d="M5 12h14"/>',
    minus:        '<path d="M5 12h14"/>',
    bell:         '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
    chat:         '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    sun:          '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41"/>',
    moon:         '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    phone:        '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/>',
    copy:         '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    arrowRight:   '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    arrowLeft:    '<path d="M19 12H5"/><path d="M11 18l-6-6 6-6"/>',
    arrowUpRight: '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
    close:        '<path d="M18 6L6 18"/><path d="M6 6l12 12"/>',
    chevronDown:  '<path d="M6 9l6 6 6-6"/>',
    chevronUp:    '<path d="M18 15l-6-6-6 6"/>',
    check:        '<path d="M20 6L9 17l-5-5"/>',
    alert:        '<circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    clock:        '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    mapPin:       '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
    fileText:     '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
    sparkles:     '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z"/>',
    send:         '<path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    refresh:      '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/>'
  };

  function get(name, extraClass) {
    const body = PATHS[name] || PATHS.inventory;
    const cls = extraClass ? `ic ${extraClass}` : 'ic';
    return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  }

  function hydrate(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      const cls = el.getAttribute('data-icon-class') || '';
      el.innerHTML = get(name, cls);
    });
  }

  window.SentryIcons = { get, hydrate, names: Object.keys(PATHS) };
})();
