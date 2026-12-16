/**
 * Unslopped Two-Page Editorial Financial Dashboard Templates
 * Direction: Measured, authoritative, unhurried — Seoul customs ledger & semiconductor research desk.
 * Graphite neutral ramp, IBM Plex Sans + IBM Plex Mono, strict 4px grid, single cobalt accent,
 * 16px 1.5-stroke line icons, zero glows/gradients/emojis/uppercase tracked labels.
 */

const SHARED_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap');

  :root, [data-theme="dark"] {
    --bg: #141415;
    --bg-deep: #0f0f10;
    --card: #19191b;
    --raised: #232325;
    --hairline: rgba(237, 237, 237, 0.08);
    --hairline-strong: rgba(237, 237, 237, 0.14);
    --text-primary: #ededed;
    --text-secondary: #a1a1a6;
    --text-muted: #85858b;
    --accent: #3b82f6;
    --accent-soft: rgba(59, 130, 246, 0.14);
    --accent-ink: #60a5fa;
    --positive: #4cc38a;
    --negative: #e5484d;
    --series-muted: #6e6e76;
    --grid-line: rgba(237, 237, 237, 0.06);
    --btn-primary-bg: #ededed;
    --btn-primary-fg: #141415;
    --shadow-sm: none;
    --shadow-float: 0 12px 32px rgba(0, 0, 0, 0.45);
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
  }

  [data-theme="light"] {
    --bg: #fafafa;
    --bg-deep: #f4f4f5;
    --card: #ffffff;
    --raised: #f4f4f5;
    --hairline: rgba(23, 23, 23, 0.08);
    --hairline-strong: rgba(23, 23, 23, 0.15);
    --text-primary: #171717;
    --text-secondary: #525252;
    --text-muted: #737373;
    --accent: #2563eb;
    --accent-soft: rgba(37, 99, 235, 0.10);
    --accent-ink: #1d4ed8;
    --positive: #16a34a;
    --negative: #dc2626;
    --series-muted: #9ca3af;
    --grid-line: rgba(23, 23, 23, 0.07);
    --btn-primary-bg: #171717;
    --btn-primary-fg: #fafafa;
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);
    --shadow-float: 0 8px 24px rgba(0, 0, 0, 0.08);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background-color: var(--bg);
    color: var(--text-primary);
    font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    line-height: 1.5;
    font-weight: 400;
    -webkit-font-smoothing: antialiased;
    transition: background-color 180ms var(--ease), color 180ms var(--ease);
  }

  .mono {
    font-family: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-variant-numeric: tabular-nums;
  }
  .num { font-variant-numeric: tabular-nums; }

  /* Quiet Top Navigation (60px tall) */
  .topnav {
    position: sticky;
    top: 0;
    z-index: 30;
    height: 60px;
    background-color: var(--bg-deep);
    border-bottom: 1px solid var(--hairline);
    transition: background-color 180ms var(--ease), border-color 180ms var(--ease);
  }
  .topnav-inner {
    max-width: 1440px;
    height: 100%;
    margin: 0 auto;
    padding: 0 28px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }
  .brand-nav {
    display: flex;
    align-items: center;
    gap: 32px;
  }
  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--text-primary);
    font-size: 16px;
    font-weight: 500;
    line-height: 1;
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .nav-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 32px;
    padding: 0 12px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 400;
    color: var(--text-secondary);
    text-decoration: none;
    transition: color 140ms var(--ease), background-color 140ms var(--ease);
  }
  .nav-link:hover { color: var(--text-primary); background-color: var(--raised); }
  .nav-link.active {
    color: var(--text-primary);
    font-weight: 500;
    background-color: var(--raised);
    box-shadow: inset 0 1px 0 var(--hairline-strong);
  }
  .nav-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  /* Signature Detail: Official Customs Stamp */
  .customs-stamp {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: var(--text-secondary);
  }
  .stamp-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: var(--positive);
    flex-shrink: 0;
  }

  /* Buttons & Controls */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 32px;
    padding: 0 12px;
    border-radius: 8px;
    border: 1px solid var(--hairline-strong);
    background-color: var(--raised);
    color: var(--text-primary);
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 140ms var(--ease), border-color 140ms var(--ease), color 140ms var(--ease), transform 120ms var(--ease);
  }
  .btn:hover { border-color: var(--text-muted); }
  .btn:active { transform: scale(0.98); }
  .btn:focus-visible, a:focus-visible, input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  .btn-primary {
    background-color: var(--btn-primary-bg);
    color: var(--btn-primary-fg);
    border-color: transparent;
  }
  .btn-primary:hover { opacity: 0.9; border-color: transparent; }
  .btn-icon { width: 32px; padding: 0; color: var(--text-secondary); }
  .btn-icon:hover { color: var(--text-primary); }
  .btn-quiet {
    background: transparent;
    border-color: transparent;
    color: var(--text-secondary);
    padding: 0 8px;
  }
  .btn-quiet:hover { color: var(--text-primary); background-color: var(--raised); border-color: transparent; }

  /* Segmented Control */
  .seg {
    display: inline-flex;
    padding: 2px;
    border-radius: 10px;
    background-color: var(--bg-deep);
    border: 1px solid var(--hairline);
    gap: 2px;
  }
  .seg button {
    height: 28px;
    padding: 0 12px;
    border-radius: 8px;
    border: 0;
    background: transparent;
    color: var(--text-secondary);
    font-family: inherit;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: color 140ms var(--ease), background-color 140ms var(--ease);
  }
  .seg button:hover { color: var(--text-primary); }
  .seg button.active {
    background-color: var(--raised);
    color: var(--text-primary);
    box-shadow: inset 0 1px 0 var(--hairline-strong);
  }

  /* Page Shell */
  .page {
    max-width: 1440px;
    margin: 0 auto;
    padding: 32px 28px 64px;
    display: flex;
    flex-direction: column;
    gap: 40px;
  }
  .section {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .page-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }
  .page-title {
    font-size: 28px;
    line-height: 1.15;
    font-weight: 500;
    letter-spacing: -0.015em;
    color: var(--text-primary);
  }
  .section-title {
    font-size: 20px;
    line-height: 1.25;
    font-weight: 500;
    color: var(--text-primary);
  }
  .subhead {
    font-size: 14px;
    color: var(--text-secondary);
    margin-top: 4px;
  }

  /* Cards & Grids (Strict 4px Scale) */
  .card {
    background-color: var(--card);
    border: 1px solid var(--hairline);
    border-radius: 12px;
    padding: 20px 24px;
    box-shadow: var(--shadow-sm);
    transition: background-color 180ms var(--ease), border-color 180ms var(--ease);
  }
  .card-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 16px;
  }
  .card-title {
    font-size: 15px;
    font-weight: 500;
    color: var(--text-primary);
  }
  .card-caption {
    font-size: 13px;
    color: var(--text-secondary);
    margin-top: 2px;
  }

  /* Stat Row: 4 Compact Equal-Height Stat Cards (Numbers Only) */
  .stat-row {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }
  .stat-card {
    background-color: var(--card);
    border: 1px solid var(--hairline);
    border-radius: 12px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 12px;
    box-shadow: var(--shadow-sm);
  }
  .stat-label {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.35;
  }
  .stat-value {
    font-size: 32px;
    line-height: 1;
    font-weight: 500;
    color: var(--text-primary);
  }
  .stat-value.accent { color: var(--accent-ink); }
  .stat-delta {
    font-size: 12px;
    color: var(--text-muted);
    line-height: 1.35;
  }
  .pos { color: var(--positive); }
  .neg { color: var(--negative); }

  /* Asymmetric 2:1 Grids */
  .grid-2-1 {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: 20px;
    align-items: stretch;
  }
  .grid-17-10 {
    display: grid;
    grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr);
    gap: 20px;
    align-items: start;
  }

  /* Company Earnings Rows */
  .company-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .company-card {
    background-color: var(--card);
    border: 1px solid var(--hairline);
    border-radius: 12px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    box-shadow: var(--shadow-sm);
  }
  .company-top {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--hairline);
  }
  .company-name {
    font-size: 17px;
    font-weight: 500;
    color: var(--text-primary);
  }
  .company-ticker {
    font-size: 12px;
    color: var(--text-muted);
    margin-left: 8px;
  }
  .company-fit {
    font-size: 12px;
    color: var(--text-muted);
  }
  .company-metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
  .metric-block {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .metric-k {
    font-size: 13px;
    color: var(--text-secondary);
  }
  .metric-v {
    font-size: 28px;
    line-height: 1.05;
    font-weight: 500;
    color: var(--text-primary);
  }
  .metric-sub {
    font-size: 12px;
    color: var(--text-muted);
  }
  .model-strip {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    padding-top: 16px;
    border-top: 1px solid var(--hairline);
  }
  .model-cell {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .model-cell-k { font-size: 12px; color: var(--text-muted); }
  .model-cell-v { font-size: 13px; color: var(--text-secondary); font-weight: 500; }

  /* Lists & Tables */
  .ledger-list {
    display: flex;
    flex-direction: column;
  }
  .ledger-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
    padding: 8px 0;
    border-bottom: 1px solid var(--hairline);
    gap: 12px;
  }
  .ledger-row:last-child { border-bottom: 0; }
  .ledger-left { display: flex; flex-direction: column; gap: 2px; }
  .ledger-right { text-align: right; display: flex; flex-direction: column; gap: 2px; }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }
  th, td {
    padding: 10px 12px;
    text-align: left;
    border-bottom: 1px solid var(--hairline);
  }
  th {
    font-size: 12px;
    font-weight: 500;
    color: var(--text-muted);
    background-color: var(--card);
    position: sticky;
    top: 0;
  }
  tbody tr {
    transition: background-color 120ms var(--ease);
  }
  tbody tr:hover { background-color: var(--raised); }
  th.r, td.r { text-align: right; }
  .compact-table th, .compact-table td { padding: 10px 8px; }

  /* Calibration Sliders */
  .slider-stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .slider-row {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .slider-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-size: 13px;
  }
  .slider-head span { color: var(--text-secondary); }
  .slider-head strong { font-weight: 500; color: var(--text-primary); }
  input[type="range"] {
    width: 100%;
    height: 4px;
    accent-color: var(--accent);
    cursor: pointer;
  }

  /* Canvas Chart */
  .chart-wrap {
    position: relative;
    width: 100%;
    height: 312px;
  }
  .chart-wrap.tall { height: 344px; }
  canvas { width: 100%; height: 100%; display: block; }
  .chart-tooltip {
    position: absolute;
    pointer-events: none;
    display: none;
    background-color: var(--bg-deep);
    border: 1px solid var(--hairline-strong);
    border-radius: 8px;
    padding: 8px 12px;
    font-size: 12px;
    color: var(--text-primary);
    box-shadow: var(--shadow-float);
    z-index: 10;
    white-space: nowrap;
  }

  /* Quiet Callout / Link Banner */
  .inline-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 500;
    color: var(--accent-ink);
    text-decoration: none;
  }
  .inline-link:hover { text-decoration: underline; }

  .divider {
    height: 1px;
    background-color: var(--hairline);
    margin: 4px 0;
  }

  /* Diagnostic Notes on Page 2 */
  .diag-item {
    padding: 14px 0;
    border-bottom: 1px solid var(--hairline);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .diag-item:first-child { padding-top: 0; }
  .diag-item:last-child { border-bottom: 0; padding-bottom: 0; }
  .diag-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-primary);
  }
  .diag-body {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.48;
  }

  /* Local Modal (localhost only) */
  .modal-bg {
    display: none;
    position: fixed;
    inset: 0;
    background-color: rgba(0, 0, 0, 0.6);
    z-index: 60;
    align-items: center;
    justify-content: center;
    padding: 20px;
  }
  .modal-bg.open { display: flex; }
  .modal-box {
    width: 440px;
    max-width: 100%;
    background-color: var(--card);
    border: 1px solid var(--hairline-strong);
    border-radius: 16px;
    padding: 24px;
    box-shadow: var(--shadow-float);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
  .field label { color: var(--text-secondary); }
  .field input {
    height: 36px;
    padding: 0 12px;
    border-radius: 8px;
    border: 1px solid var(--hairline-strong);
    background-color: var(--bg);
    color: var(--text-primary);
    font-family: inherit;
    font-size: 13px;
  }

  .footer {
    border-top: 1px solid var(--hairline);
    padding-top: 20px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 12px;
    font-size: 12px;
    color: var(--text-muted);
  }
  .footer a { color: var(--text-secondary); text-decoration: none; }
  .footer a:hover { color: var(--text-primary); text-decoration: underline; }

  @media (max-width: 1120px) {
    .stat-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .grid-2-1, .grid-17-10 { grid-template-columns: 1fr; }
  }
  @media (max-width: 680px) {
    .topnav-inner { padding: 0 16px; }
    .page { padding: 24px 16px 48px; gap: 32px; }
    .stat-row, .company-metrics, .model-strip { grid-template-columns: 1fr; }
    .customs-stamp { display: none; }
  }
`;

// Minimal 16px 1.5-stroke inline SVG icons (Lucide geometry, single stroke & color)
const ICONS = {
  brand: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true"><rect x="2" y="2" width="14" height="14" rx="3" stroke="currentColor" stroke-width="1.5"/><rect x="6" y="6" width="6" height="6" rx="1" fill="currentColor"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  refresh: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
  arrowRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  ext: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`
};

// Shared Client-Side Econometric Engine (identical math to model-engine.mjs)
const SHARED_ENGINE_JS = `
  function tCrit90(df) {
    const tbl = { 5:2.015,6:1.943,7:1.895,8:1.860,9:1.833,10:1.812,11:1.796,12:1.782,13:1.771,14:1.761,15:1.753,16:1.746,18:1.734,20:1.725 };
    return tbl[df] || (df < 5 ? 2.132 : 1.69);
  }

  function fitOls(xs, ys) {
    const n = xs.length;
    const mx = xs.reduce((a,b)=>a+b,0)/n, my = ys.reduce((a,b)=>a+b,0)/n;
    let sxy=0, sxx=0, syy=0;
    for (let i=0;i<n;i++){ const dx=xs[i]-mx, dy=ys[i]-my; sxy+=dx*dy; sxx+=dx*dx; syy+=dy*dy; }
    const slope = sxy/sxx, intercept = my - slope*mx, r = sxy/Math.sqrt(sxx*syy), r2 = r*r;
    const adjR2 = n > 2 ? 1 - ((1 - r2)*(n - 1))/(n - 2) : r2;
    let sse=0, mae=0, mapeSum=0, allPos=true, hits=0;
    const dxs=[], dys=[], pctDxs=[], pctDys=[];
    const fitted = xs.map((x,i) => {
      const p = intercept + slope*x;
      const err = ys[i] - p;
      sse += err*err; mae += Math.abs(err);
      if (ys[i] <= 0) allPos = false; else mapeSum += Math.abs(err)/ys[i];
      return Number(p.toFixed(2));
    });
    for (let i=1;i<n;i++) {
      const dx = xs[i]-xs[i-1], dy = ys[i]-ys[i-1];
      dxs.push(dx); dys.push(dy);
      if (xs[i-1] > 0) pctDxs.push(dx / xs[i-1]);
      if (allPos && ys[i-1] > 0) pctDys.push(dy / ys[i-1]);
      if ((dx > 0 && dy > 0) || (dx < 0 && dy < 0) || (dx === 0 && dy === 0)) hits++;
    }
    const qn = dxs.length;
    const mdx = dxs.reduce((a,b)=>a+b,0)/qn, mdy = dys.reduce((a,b)=>a+b,0)/qn;
    let qxy=0, qxx=0, qyy=0;
    for (let i=0;i<qn;i++){ qxy+=(dxs[i]-mdx)*(dys[i]-mdy); qxx+=(dxs[i]-mdx)**2; qyy+=(dys[i]-mdy)**2; }
    const qoqR = qxx>0 && qyy>0 ? qxy/Math.sqrt(qxx*qyy) : 0;

    let pctQoqR = null;
    if (allPos && pctDxs.length === qn && pctDys.length === qn) {
      const mpx = pctDxs.reduce((a,b)=>a+b,0)/qn, mpy = pctDys.reduce((a,b)=>a+b,0)/qn;
      let pxy=0, pxx=0, pyy=0;
      for (let i=0;i<qn;i++){ pxy+=(pctDxs[i]-mpx)*(pctDys[i]-mpy); pxx+=(pctDxs[i]-mpx)**2; pyy+=(pctDys[i]-mpy)**2; }
      pctQoqR = pxx>0 && pyy>0 ? pxy/Math.sqrt(pxx*pyy) : 0;
    }

    const df = Math.max(1, n-2), se = Math.sqrt(sse/df);
    const seSlope = sxx > 0 ? se / Math.sqrt(sxx) : 0;
    const tStat = seSlope > 0 ? slope / seSlope : 0;

    // Leave-One-Out Cross-Validation (LOOCV) Out-of-Sample Error & R²
    let loocvMaeSum=0, loocvMapeSum=0, loocvSse=0;
    for (let i=0;i<n;i++) {
      const tx = xs.filter((_,k)=>k!==i), ty = ys.filter((_,k)=>k!==i);
      const tn = n - 1;
      const tmx = tx.reduce((a,b)=>a+b,0)/tn, tmy = ty.reduce((a,b)=>a+b,0)/tn;
      let tsxy=0, tsxx=0;
      for (let k=0;k<tn;k++){ tsxy+=(tx[k]-tmx)*(ty[k]-tmy); tsxx+=(tx[k]-tmx)**2; }
      const tb = tsxx > 0 ? tsxy/tsxx : 0, ta = tmy - tb*tmx;
      const oosErr = Math.abs(ys[i] - (ta + tb*xs[i]));
      loocvMaeSum += oosErr; loocvSse += oosErr*oosErr;
      if (allPos) loocvMapeSum += oosErr / ys[i];
    }
    const loocvR2 = syy > 0 ? 1 - loocvSse / syy : 0;

    return {
      n, slope, intercept, r, r2, adjR2, tStat, qoqR, pctQoqR,
      mae: Number((mae/n).toFixed(2)),
      mape: allPos ? Number(((mapeSum/n)*100).toFixed(1)) : null,
      loocvR2,
      loocvMae: Number((loocvMaeSum/n).toFixed(2)),
      loocvMape: allPos ? Number(((loocvMapeSum/n)*100).toFixed(1)) : null,
      dirHits: hits, dirTotal: qn,
      dirAccPct: Number(((hits/qn)*100).toFixed(1)),
      fitted,
      residuals: ys.map((y,i) => Number((y - fitted[i]).toFixed(2))),
      predict: xStar => {
        const pt = intercept + slope*xStar;
        const hw = tCrit90(df) * se * Math.sqrt(1 + 1/n + ((xStar-mx)**2)/sxx);
        return { point: Number(pt.toFixed(2)), low90: Number((pt-hw).toFixed(2)), high90: Number((pt+hw).toFixed(2)), halfWidth: Number(hw.toFixed(2)) };
      }
    };
  }

  function fitArdl(xCurr, xLag, ys) {
    const n = ys.length;
    const m1 = xCurr.reduce((a,b)=>a+b,0)/n, m2 = xLag.reduce((a,b)=>a+b,0)/n, my = ys.reduce((a,b)=>a+b,0)/n;
    let s11=0, s22=0, s12=0, s1y=0, s2y=0, syy=0;
    for (let i=0;i<n;i++){
      const d1=xCurr[i]-m1, d2=xLag[i]-m2, dy=ys[i]-my;
      s11+=d1*d1; s22+=d2*d2; s12+=d1*d2; s1y+=d1*dy; s2y+=d2*dy; syy+=dy*dy;
    }
    const det = s11*s22 - s12*s12;
    const b0 = Math.abs(det)>1e-9 ? (s22*s1y - s12*s2y)/det : s1y/s11;
    const b1 = Math.abs(det)>1e-9 ? (s11*s2y - s12*s1y)/det : 0;
    const alpha = my - b0*m1 - b1*m2;
    let sse=0, hits=0, prevP=0;
    for (let i=0;i<n;i++){
      const p = Number((alpha + b0*xCurr[i] + b1*xLag[i]).toFixed(2));
      sse += (ys[i] - (alpha + b0*xCurr[i] + b1*xLag[i]))**2;
      if (i>0) {
        const dp = p - prevP, dy = ys[i] - ys[i-1];
        if ((dp > 0 && dy > 0) || (dp < 0 && dy < 0) || (dp === 0 && dy === 0)) hits++;
      }
      prevP = p;
    }
    const r2 = syy > 0 ? Math.max(0, 1 - sse/syy) : 0;
    const df = Math.max(1, n - 3);
    const adjR2 = n > 3 ? 1 - ((1 - r2)*(n - 1))/(n - 3) : r2;
    const se = Math.sqrt(sse / df);
    return {
      r: Math.sqrt(r2), r2, adjR2, betaCurr: b0, betaLag: b1,
      dirAccPct: Number(((hits/Math.max(1,n-1))*100).toFixed(1)),
      predict: (xc, xl) => {
        const pt = alpha + b0*xc + b1*xl;
        const d1 = xc - m1, d2 = xl - m2;
        const quad = Math.abs(det) > 1e-9 ? (d1*d1*s22 - 2*d1*d2*s12 + d2*d2*s11)/det : (s11 > 0 ? (d1*d1)/s11 : 0);
        const hw = tCrit90(df) * se * Math.sqrt(1 + 1/n + Math.max(0, quad));
        return { point: Number(pt.toFixed(2)), low90: Number((pt-hw).toFixed(2)), high90: Number((pt+hw).toFixed(2)), halfWidth: Number(hw.toFixed(2)) };
      }
    };
  }

  function computeFullModel(store, opts = {}) {
    const w = store.wedgeSettings || {};
    const scenario = opts.scenario || 'base';
    const seas = opts.seas !== undefined ? opts.seas : (w.decSeasonalityMomPct ?? 6.5);
    const fx = opts.fx !== undefined ? opts.fx : (store.meta.qtdUsdKrw || store.meta.liveUsdKrw || 1339.2);
    const skhBoost = opts.skhBoost !== undefined ? opts.skhBoost : (w.skhHbmMixBoostPct ?? 1.5);
    const secDrag = (opts.secDrag !== undefined ? opts.secDrag : (w.samsungFoundryDragKrwT ?? -1.5))
                  + (opts.secOneOff !== undefined ? opts.secOneOff : (w.samsungOneOffKrwT ?? 0));

    const hist = store.historicalQuarters;
    const lastH = hist[hist.length - 1];
    const targetQ = store.meta.activeTargetQuarter;
    const yr = targetQ.slice(0,4), qn = parseInt(targetQ.slice(5),10);
    const qMonths = [0,1,2].map(o => yr + '-' + String((qn-1)*3 + 1 + o).padStart(2,'0'));
    const mMap = new Map(store.monthlyExports.map(m => [m.ym, m]));
    const prelimMap = new Map();
    const winRank = x => parseInt(String(x || '0'), 10) || 0;
    for (const p of (store.preliminaryDrops || [])) {
      const prev = prelimMap.get(p.ym);
      if (!prev || winRank(p.window) >= winRank(prev.window)) prelimMap.set(p.ym, p);
    }
    let lastSemi = store.monthlyExports.length ? store.monthlyExports[store.monthlyExports.length-1].semiUsdB : lastH.krSemiExpUsdB/3;
    let lockedB=0, lockedCnt=0, cons=0, base=0, bull=0;

    const monthBreakdown = qMonths.map(ym => {
      const off = mMap.get(ym);
      if (off && off.status === 'official') {
        lockedB += off.semiUsdB; lockedCnt++; lastSemi = off.semiUsdB;
        cons += off.semiUsdB; base += off.semiUsdB; bull += off.semiUsdB;
        return { ...off, conservative: off.semiUsdB, base: off.semiUsdB, bull: off.semiUsdB };
      }
      const bullMom = ym.endsWith('-12') ? Math.max(seas+6, 15.9) : Math.max(seas+5, 10);
      const cV = Number(lastSemi.toFixed(2));
      const bV = Number((lastSemi*(1+seas/100)).toFixed(2));
      const uV = Number((lastSemi*(1+bullMom/100)).toFixed(2));
      lastSemi = bV; cons += cV; base += bV; bull += uV;
      const prelim = prelimMap.get(ym) || null;
      return { ym, status: prelim ? ('prelim-' + prelim.window) : 'projected', prelim, semiUsdB: bV, source: 'Projected (' + (seas>=0?'+':'') + seas.toFixed(1) + '% MoM)', conservative: cV, base: bV, bull: uV };
    });

    const selUsd = Number((scenario==='conservative' ? cons : scenario==='bull' ? bull : base).toFixed(2));
    const selKrw = Number(((selUsd * fx)/1000).toFixed(2));
    const xUsd = hist.map(h => h.krSemiExpUsdB);
    const xKrw = hist.map(h => (h.krSemiExpUsdB * h.avgUsdKrw)/1000);
    const preIdx = hist.filter(h => h.quarter <= '2025Q4').length;

    function evalMetric(key, deltaT, boostPct) {
      const ys = hist.map(h => h[key]);
      const ols = fitOls(xUsd, ys), pre = fitOls(xUsd.slice(0,preIdx), ys.slice(0,preIdx));
      const fxM = fitOls(xKrw, ys), fxPre = fitOls(xKrw.slice(0,preIdx), ys.slice(0,preIdx));
      const ardl = fitArdl(xUsd.slice(1), xUsd.slice(0,-1), ys.slice(1));
      const pO = ols.predict(selUsd), pF = fxM.predict(selKrw), pA = ardl.predict(selUsd, lastH.krSemiExpUsdB);
      const pt = Number(((0.45*pO.point + 0.40*pF.point + 0.15*pA.point)*(1 + boostPct/100) + deltaT).toFixed(2));
      const mu = (pO.point + pF.point + pA.point)/3;
      const spread = Math.sqrt(((pO.point-mu)**2 + (pF.point-mu)**2 + (pA.point-mu)**2)/3);
      const hb = Number(Math.sqrt(pO.halfWidth**2 + spread**2).toFixed(2));
      const prev = ys[ys.length-1], yoy = ys[ys.length-4];
      return {
        composite: {
          point: pt, halfBand: hb, low90: Number((pt-hb).toFixed(2)), high90: Number((pt+hb).toFixed(2)),
          qoqPct: Number((((pt-prev)/prev)*100).toFixed(1)),
          yoyPct: Number((((pt-yoy)/yoy)*100).toFixed(1)), prev, yoy
        },
        ols, pre, fxM, fxPre, ardl, pO, pF, pA
      };
    }

    const skhRev = evalMetric('skhRev', 0, skhBoost*0.5);
    const skhOp = evalMetric('skhOp', 0, skhBoost);
    const secRev = evalMetric('secDsRev', 0, 0);
    const secOp = evalMetric('secDsOp', secDrag, 0);
    const combSeries = hist.map(h => Number((h.skhRev + h.secDsRev).toFixed(2)));
    const combRev = fitOls(xUsd, combSeries);
    const combRevPre = fitOls(xUsd.slice(0,preIdx), combSeries.slice(0,preIdx));
    const combRevFx = fitOls(xKrw, combSeries);
    const combRevFxPre = fitOls(xKrw.slice(0,preIdx), combSeries.slice(0,preIdx));

    const skhCostM = fitOls(hist.map(h=>h.skhRev), hist.map(h=>h.skhRev-h.skhOp));
    const secCostM = fitOls(hist.map(h=>h.secDsRev), hist.map(h=>h.secDsRev-h.secDsOp));
    const skhCostOp = Number((skhRev.composite.point - Math.max(lastH.skhRev-lastH.skhOp, skhCostM.predict(skhRev.composite.point).point) + (skhBoost/100)*skhRev.composite.point*0.35).toFixed(2));
    const secCostOp = Number((secRev.composite.point - Math.max(lastH.secDsRev-lastH.secDsOp, secCostM.predict(secRev.composite.point).point) + secDrag).toFixed(2));

    function finishOp(opR, revR, costOp, cap) {
      const b = selUsd > lastH.krSemiExpUsdB ? Number((0.5*opR.composite.point + 0.5*costOp).toFixed(2)) : opR.composite.point;
      const fp = Math.min(b, Number((revR.composite.point*cap).toFixed(2)));
      const hb = opR.composite.halfBand;
      opR.composite.point = fp;
      opR.composite.costOp = costOp;
      opR.composite.low90 = Number((fp - hb).toFixed(2));
      opR.composite.high90 = Number(Math.min(fp + hb, revR.composite.high90*(cap+0.02)).toFixed(2));
      opR.composite.qoqPct = Number((((fp - opR.composite.prev)/opR.composite.prev)*100).toFixed(1));
      if (opR.composite.yoy > 0) {
        opR.composite.yoyPct = Number((((fp - opR.composite.yoy)/opR.composite.yoy)*100).toFixed(1));
      }
    }
    finishOp(skhOp, skhRev, skhCostOp, 0.835);
    finishOp(secOp, secRev, secCostOp, 0.775);

    const latestMo = store.monthlyExports[store.monthlyExports.length - 1];
    return {
      targetQ, selUsd, selKrw, fx, lastH, latestMo, lockedB: Number(lockedB.toFixed(2)), lockedCnt,
      qoqExp: Number((((selUsd - lastH.krSemiExpUsdB)/lastH.krSemiExpUsdB)*100).toFixed(1)),
      yoyExp: Number((((selUsd - hist[hist.length-4].krSemiExpUsdB)/hist[hist.length-4].krSemiExpUsdB)*100).toFixed(1)),
      fxDeltaPct: Number((((fx - lastH.avgUsdKrw)/lastH.avgUsdKrw)*100).toFixed(1)),
      monthBreakdown, skhRev, skhOp, secRev, secOp, combRev, combRevPre, combRevFx, combRevFxPre,
      skhOpm: Number(((skhOp.composite.point/skhRev.composite.point)*100).toFixed(1)),
      secOpm: Number(((secOp.composite.point/secRev.composite.point)*100).toFixed(1)),
      prevSkhOpm: Number(((lastH.skhOp/lastH.skhRev)*100).toFixed(1)),
      prevSecOpm: Number(((lastH.secDsOp/lastH.secDsRev)*100).toFixed(1))
    };
  }

  function formatQuarterLabel(q) { return 'Q' + q.slice(5) + ' ' + q.slice(0,4); }
  function formatYmShort(ym) {
    const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const [y, m] = ym.split('-');
    return names[parseInt(m,10)-1] + ' ' + y;
  }

  function initTheme() {
    const saved = localStorage.getItem('kr_semi_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    updateThemeIcon();
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('kr_semi_theme', next);
    updateThemeIcon();
    if (typeof onThemeChange === 'function') onThemeChange();
  }
  function updateThemeIcon() {
    const btn = document.getElementById('themeBtn');
    if (!btn) return;
    const isDark = (document.documentElement.getAttribute('data-theme') || 'dark') === 'dark';
    btn.innerHTML = isDark ? \`${ICONS.sun}\` : \`${ICONS.moon}\`;
    btn.title = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  }
  function getCanvasPalette() {
    const cs = getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue('--card').trim(),
      text: cs.getPropertyValue('--text-primary').trim(),
      sec: cs.getPropertyValue('--text-secondary').trim(),
      muted: cs.getPropertyValue('--text-muted').trim(),
      accent: cs.getPropertyValue('--accent').trim(),
      accentInk: cs.getPropertyValue('--accent-ink').trim(),
      pos: cs.getPropertyValue('--positive').trim(),
      neg: cs.getPropertyValue('--negative').trim(),
      seriesMuted: cs.getPropertyValue('--series-muted').trim(),
      grid: cs.getPropertyValue('--grid-line').trim(),
      hairline: cs.getPropertyValue('--hairline-strong').trim()
    };
  }
  function setupHiDpi(canvas) {
    const dpr = window.devicePixelRatio || 1;
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    return { ctx, w: r.width, h: r.height };
  }
`;

function renderNav(activePage, isLocalServer) {
  return `
  <header class="topnav">
    <div class="topnav-inner">
      <div class="brand-nav">
        <a href="index.html" class="brand">${ICONS.brand}<span>KR Semi Ledger</span></a>
        <nav class="nav-links" aria-label="Primary">
          <a href="index.html" class="nav-link ${activePage === 'index' ? 'active' : ''}">Exports & Forecast</a>
          <a href="correlation.html" class="nav-link ${activePage === 'correlation' ? 'active' : ''}">Correlation & Model</a>
        </nav>
      </div>
      <div class="nav-right">
        <div class="customs-stamp mono" id="navStamp"><span class="stamp-dot"></span><span>MOTIR #172476 · Nov 2026</span></div>
        ${isLocalServer ? `<button class="btn" id="btnLocalSync" onclick="localSyncNow()">${ICONS.refresh}<span>Sync MOTIR</span></button><button class="btn" onclick="openModal('modalDrop')">Log drop</button>` : ''}
        <button class="btn btn-icon" id="themeBtn" onclick="toggleTheme()" aria-label="Toggle theme">${ICONS.sun}</button>
      </div>
    </div>
  </header>`;
}

export function renderExportsForecastPage(embeddedStoreJson, isLocalServer = false) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>KR Semi Ledger — South Korea Semiconductor Exports & Memory Earnings Forecast</title>
  <meta name="description" content="Official South Korean MOTIR semiconductor export tracker and next-quarter Revenue and Operating Profit nowcaster for SK Hynix and Samsung Electronics DS." />
  <style>${SHARED_CSS}</style>
</head>
<body>
  ${renderNav('index', isLocalServer)}

  <main class="page">
    <!-- SECTION 1: KR SEMICONDUCTOR EXPORT NUMBERS FIRST -->
    <section class="section">
      <div class="page-header">
        <div>
          <h1 class="page-title" id="pageTitle">Q4 2026 Semiconductor Exports</h1>
          <p class="subhead" id="pageSubhead">Official Republic of Korea MOTIR customs releases and intra-quarter nowcast</p>
        </div>
        <div class="seg" role="group" aria-label="December projection scenario">
          <button id="sc-conservative" onclick="setScenario('conservative')">Flat Dec (0%)</button>
          <button id="sc-base" class="active" onclick="setScenario('base')">Base (+6.5%)</button>
          <button id="sc-bull" onclick="setScenario('bull')">Hist. Dec (+15.9%)</button>
        </div>
      </div>

      <!-- 4 Compact Numbers-Only Stat Cards -->
      <div class="stat-row">
        <div class="stat-card">
          <div class="stat-label" id="lblLatestMo">Latest monthly drop (Nov 2026)</div>
          <div class="stat-value mono" id="valLatestMo">$62.98B</div>
          <div class="stat-delta mono" id="delLatestMo"><span class="pos">+264.9%</span> vs Nov 2025</div>
        </div>
        <div class="stat-card">
          <div class="stat-label" id="lblLocked">Q4 locked to date (Oct + Nov)</div>
          <div class="stat-value mono" id="valLocked">$119.42B</div>
          <div class="stat-delta mono" id="delLocked">2 of 3 months official</div>
        </div>
        <div class="stat-card">
          <div class="stat-label" id="lblNowcast">Q4 full-quarter nowcast</div>
          <div class="stat-value mono accent" id="valNowcast">$186.49B</div>
          <div class="stat-delta mono" id="delNowcast"><span class="pos">+26.0%</span> vs Q3 2026 ($147.96B)</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Quarter-to-date USD/KRW</div>
          <div class="stat-value mono" id="valFx">1,339.2</div>
          <div class="stat-delta mono" id="delFx">-5.5% vs Q3 avg (1,417.2)</div>
        </div>
      </div>

      <!-- Asymmetric 2:1 Hero Visual: Monthly Export Bar Chart + Right Month/Price Ledger -->
      <div class="grid-2-1">
        <div class="card">
          <div class="card-head">
            <div>
              <h2 class="card-title">Monthly semiconductor exports (2026)</h2>
              <p class="card-caption">Official MOTIR monthly releases in USD billions with projected December bar</p>
            </div>
            <div class="mono" style="font-size:12px; color:var(--text-muted);" id="chartKrwMeta">KRW 249.8T equiv</div>
          </div>
          <div class="chart-wrap">
            <canvas id="exportsChart"></canvas>
            <div class="chart-tooltip mono" id="exportsTip"></div>
          </div>
        </div>

        <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; gap:16px;">
          <div>
            <div class="card-head" style="margin-bottom:8px;">
              <div>
                <h2 class="card-title" id="qtrLedgerTitle">Q4 2026 monthly ledger</h2>
                <p class="card-caption">Customs clearance values by month</p>
              </div>
            </div>
            <div class="ledger-list" id="qtrMonthLedger"></div>
          </div>

          <div class="divider"></div>

          <div>
            <div style="font-size:13px; font-weight:500; color:var(--text-primary); margin-bottom:6px;">MOTIR fixed contract prices</div>
            <div class="ledger-list" id="contractLedger"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: PROJECTED EARNINGS FOR SOUTH KOREAN MEMORY MAKERS -->
    <section class="section">
      <div class="page-header">
        <div>
          <h2 class="section-title" id="earningsTitle">Projected Q4 2026 Memory Earnings</h2>
          <p class="subhead">Blended forecast across USD OLS, DEXKOUS FX-KRW OLS, Dynamic ARDL(0,1), and fab cost structure</p>
        </div>
        <a href="correlation.html" class="inline-link"><span>Explore predictive correlation & 15-quarter backtest</span>${ICONS.arrowRight}</a>
      </div>

      <div class="grid-17-10">
        <!-- Left 1.75fr: SK Hynix + Samsung DS Forecast Cards -->
        <div class="company-stack">
          <!-- SK Hynix -->
          <div class="company-card">
            <div class="company-top">
              <div>
                <span class="company-name">SK Hynix</span>
                <span class="company-ticker mono">000660.KS · Pure-play memory</span>
              </div>
              <div class="company-fit mono" id="skhFitMeta">R² 0.9986 · 2.9% MAPE · 3.4% LOOCV · 100% directional</div>
            </div>
            <div class="company-metrics">
              <div class="metric-block">
                <div class="metric-k">Projected revenue</div>
                <div class="metric-v mono" id="skhRev">--</div>
                <div class="metric-sub mono" id="skhRevSub">--</div>
              </div>
              <div class="metric-block">
                <div class="metric-k">Projected operating profit</div>
                <div class="metric-v mono" id="skhOp">--</div>
                <div class="metric-sub mono" id="skhOpSub">--</div>
              </div>
              <div class="metric-block">
                <div class="metric-k">Implied operating margin</div>
                <div class="metric-v mono" id="skhOpm">--</div>
                <div class="metric-sub mono" id="skhOpmSub">--</div>
              </div>
            </div>
            <div class="model-strip" id="skhModels"></div>
          </div>

          <!-- Samsung Electronics DS -->
          <div class="company-card">
            <div class="company-top">
              <div>
                <span class="company-name">Samsung Electronics DS</span>
                <span class="company-ticker mono">005930.KS · Memory, Foundry & System LSI</span>
              </div>
              <div class="company-fit mono" id="secFitMeta">R² 0.9912 FX rev · 0.8194 pre-2026 OP · Wedge-adjusted</div>
            </div>
            <div class="company-metrics">
              <div class="metric-block">
                <div class="metric-k">Projected DS revenue</div>
                <div class="metric-v mono" id="secRev">--</div>
                <div class="metric-sub mono" id="secRevSub">--</div>
              </div>
              <div class="metric-block">
                <div class="metric-k">Projected DS operating profit</div>
                <div class="metric-v mono" id="secOp">--</div>
                <div class="metric-sub mono" id="secOpSub">--</div>
              </div>
              <div class="metric-block">
                <div class="metric-k">Implied DS margin</div>
                <div class="metric-v mono" id="secOpm">--</div>
                <div class="metric-sub mono" id="secOpmSub">--</div>
              </div>
            </div>
            <div class="model-strip" id="secModels"></div>
          </div>
        </div>

        <!-- Right 1fr: Quiet Calibration Controls + Next Government Drops -->
        <div style="display:flex; flex-direction:column; gap:20px;">
          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Assumptions & structural wedges</h3>
                <p class="card-caption">Adjust live in browser</p>
              </div>
              <button class="btn btn-quiet" onclick="resetSliders()">Reset</button>
            </div>
            <div class="slider-stack">
              <div class="slider-row">
                <div class="slider-head"><span>Unreported month MoM</span><strong class="mono" id="lblSeas">+6.5%</strong></div>
                <input type="range" id="rngSeas" min="-10" max="22" step="0.5" value="6.5" oninput="recompute()" />
              </div>
              <div class="slider-row">
                <div class="slider-head"><span>Quarter avg USD/KRW</span><strong class="mono" id="lblFx">1,335.9</strong></div>
                <input type="range" id="rngFx" min="1150" max="1550" step="0.01" value="1335.88" oninput="recompute()" />
              </div>
              <div class="slider-row">
                <div class="slider-head"><span>SK Hynix HBM mix boost</span><strong class="mono" id="lblSkh">+1.5%</strong></div>
                <input type="range" id="rngSkh" min="-5" max="10" step="0.5" value="1.5" oninput="recompute()" />
              </div>
              <div class="slider-row">
                <div class="slider-head"><span>Samsung Foundry & LSI drag</span><strong class="mono" id="lblDrag">-1.5T</strong></div>
                <input type="range" id="rngDrag" min="-8" max="4" step="0.2" value="-1.5" oninput="recompute()" />
              </div>
              <div class="slider-row">
                <div class="slider-head"><span>Samsung one-off provision</span><strong class="mono" id="lblOne">0.0T</strong></div>
                <input type="range" id="rngOne" min="-6" max="6" step="0.2" value="0.0" oninput="recompute()" />
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-head" style="margin-bottom:8px;">
              <div>
                <h3 class="card-title">Next government releases</h3>
                <p class="card-caption">Anchored to 09:00 KST</p>
              </div>
            </div>
            <div class="ledger-list" id="scheduleLedger"></div>
          </div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div>Sources: Ministry of Trade, Industry and Resources (www.motir.go.kr) · Federal Reserve / Bank of Korea DEXKOUS · SK Hynix & Samsung Electronics IR</div>
      <div><a href="correlation.html">Predictive correlation & 15-quarter backtest</a></div>
    </footer>
  </main>

  ${isLocalServer ? `
  <div class="modal-bg" id="modalDrop">
    <div class="modal-box">
      <h3 class="card-title">Log official monthly MOTIR drop</h3>
      <div class="field"><label>Year-month (YYYY-MM)</label><input id="inpYm" value="2026-12" class="mono" /></div>
      <div class="field"><label>Semiconductor exports (USD B)</label><input id="inpSemiB" type="number" step="0.01" placeholder="67.07" class="mono" /></div>
      <div class="field"><label>YoY growth % (optional)</label><input id="inpYoy" type="number" step="0.1" placeholder="224.0" class="mono" /></div>
      <div style="display:flex; justify-content:flex-end; gap:8px;">
        <button class="btn" onclick="closeModal('modalDrop')">Cancel</button>
        <button class="btn btn-primary" onclick="submitDrop()">Save drop</button>
      </div>
    </div>
  </div>` : ''}

  <script>
    const EMBEDDED_STORE = ${embeddedStoreJson};
    const IS_LOCAL = ${isLocalServer ? 'true' : 'false'};
    let store = EMBEDDED_STORE;
    let scenario = 'base';
    let lastM = null;
    let barHitboxes = [];

    ${SHARED_ENGINE_JS}

    function setScenario(sc) {
      scenario = sc;
      ['conservative','base','bull'].forEach(k => document.getElementById('sc-'+k).classList.toggle('active', k===sc));
      recompute();
    }

    function resetSliders() {
      const w = store.wedgeSettings || {};
      document.getElementById('rngSeas').value = w.decSeasonalityMomPct ?? 6.5;
      document.getElementById('rngFx').value = Number((store.meta.qtdUsdKrw || store.meta.liveUsdKrw || 1335.88).toFixed(2));
      document.getElementById('rngSkh').value = w.skhHbmMixBoostPct ?? 1.5;
      document.getElementById('rngDrag').value = w.samsungFoundryDragKrwT ?? -1.5;
      document.getElementById('rngOne').value = w.samsungOneOffKrwT ?? 0.0;
      setScenario('base');
    }

    function upcomingSchedule() {
      const now = new Date();
      const kst = new Date(now.getTime() + 9*3600*1000);
      const yr = kst.getUTCFullYear(), mo = kst.getUTCMonth();
      const list = [];
      for (let off=0; off<=2; off++){
        const d1 = new Date(Date.UTC(yr, mo+off, 1, 0, 0));
        const d11 = new Date(Date.UTC(yr, mo+off, 11, 0, 0));
        const d15 = new Date(Date.UTC(yr, mo+off, 15, 2, 0));
        const d21 = new Date(Date.UTC(yr, mo+off, 21, 0, 0));
        const prevMo = new Date(Date.UTC(d1.getUTCFullYear(), d1.getUTCMonth()-1, 1)).toLocaleString('en-US',{month:'short',timeZone:'UTC'});
        const currMo = d11.toLocaleString('en-US',{month:'short',timeZone:'UTC'});
        list.push(
          { d: d1, label: 'MOTIR monthly', covers: prevMo + ' full month' },
          { d: d11, label: 'KCS 10-day', covers: currMo + ' days 1–10' },
          { d: d15, label: 'MSIT / MOTIR ICT', covers: prevMo + ' DRAM & NAND' },
          { d: d21, label: 'KCS 20-day', covers: currMo + ' days 1–20' }
        );
      }
      return list.filter(x => x.d.getTime() >= now.getTime() - 12*3600*1000).sort((a,b)=>a.d-b.d).slice(0,4);
    }

    function recompute() {
      const seas = Number(document.getElementById('rngSeas').value);
      const fx = Number(document.getElementById('rngFx').value);
      const skhBoost = Number(document.getElementById('rngSkh').value);
      const drag = Number(document.getElementById('rngDrag').value);
      const oneOff = Number(document.getElementById('rngOne').value);

      document.getElementById('lblSeas').textContent = (seas>=0?'+':'') + seas.toFixed(1) + '%';
      document.getElementById('lblFx').textContent = fx.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 2 });
      document.getElementById('lblSkh').textContent = (skhBoost>=0?'+':'') + skhBoost.toFixed(1) + '%';
      document.getElementById('lblDrag').textContent = (drag>=0?'+':'') + drag.toFixed(1) + 'T';
      document.getElementById('lblOne').textContent = (oneOff>=0?'+':'') + oneOff.toFixed(1) + 'T';

      lastM = computeFullModel(store, { scenario, seas, fx, skhBoost, secDrag: drag, secOneOff: oneOff });
      renderPage();
    }

    function renderPage() {
      const m = lastM;
      const qLabel = formatQuarterLabel(m.targetQ);
      document.getElementById('pageTitle').textContent = qLabel + ' Semiconductor Exports';
      document.getElementById('pageSubhead').textContent = 'Official Republic of Korea MOTIR customs releases · ' + m.lockedCnt + ' of 3 months locked';
      document.getElementById('qtrLedgerTitle').textContent = qLabel + ' monthly ledger';
      document.getElementById('earningsTitle').textContent = 'Projected ' + qLabel + ' Memory Earnings';

      const latest = m.latestMo;
      const srcCode = (latest.source.match(/#\\d+/) || ['#172476'])[0];
      const activePrelim = m.monthBreakdown.map(r => r.prelim).find(p => p && p.semiUsdB);
      const stampSuffix = activePrelim
        ? ' · KCS ' + formatYmShort(activePrelim.ym).slice(0,3) + ' 1–' + activePrelim.window.replace('d','')
        : ' · ' + formatYmShort(latest.ym);
      document.getElementById('navStamp').innerHTML = '<span class="stamp-dot"></span><span>MOTIR ' + srcCode + stampSuffix + '</span>';

      // 4 Top Stat Cards
      document.getElementById('lblLatestMo').textContent = 'Latest monthly drop (' + formatYmShort(latest.ym) + ')';
      document.getElementById('valLatestMo').textContent = '$' + latest.semiUsdB.toFixed(2) + 'B';
      document.getElementById('delLatestMo').innerHTML = latest.yoyPct !== null
        ? '<span class="pos">+' + latest.yoyPct.toFixed(1) + '%</span> vs prior year'
        : 'Official MOTIR release';

      const lockedNames = m.monthBreakdown.filter(x => x.status==='official').map(x => formatYmShort(x.ym).slice(0,3)).join(' + ');
      document.getElementById('lblLocked').textContent = qLabel.split(' ')[0] + ' locked to date' + (lockedNames ? ' (' + lockedNames + ')' : '');
      document.getElementById('valLocked').textContent = '$' + m.lockedB.toFixed(2) + 'B';
      document.getElementById('delLocked').textContent = m.lockedCnt + ' of 3 months official';

      document.getElementById('lblNowcast').textContent = qLabel.split(' ')[0] + ' full-quarter nowcast';
      document.getElementById('valNowcast').textContent = '$' + m.selUsd.toFixed(2) + 'B';
      document.getElementById('delNowcast').innerHTML = '<span class="' + (m.qoqExp>=0?'pos':'neg') + '">' + (m.qoqExp>=0?'+':'') + m.qoqExp.toFixed(1) + '%</span> vs ' + formatQuarterLabel(m.lastH.quarter) + ' ($' + m.lastH.krSemiExpUsdB.toFixed(2) + 'B)';

      document.getElementById('valFx').textContent = m.fx.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      const fxObsNote = store.meta.fxUpdatedUtc ? ' · DEXKOUS ' + store.meta.fxUpdatedUtc : '';
      document.getElementById('delFx').textContent = (m.fxDeltaPct>=0?'+':'') + m.fxDeltaPct.toFixed(1) + '% vs Q3 (' + m.lastH.avgUsdKrw.toFixed(1) + ')' + fxObsNote;
      document.getElementById('chartKrwMeta').textContent = 'KRW ' + m.selKrw.toFixed(1) + 'T equiv';

      // Q4 Monthly Ledger (includes official KCS 10d/20d intra-month preliminary pulse when published)
      document.getElementById('qtrMonthLedger').innerHTML = m.monthBreakdown.map(row => {
        const isOff = row.status === 'official';
        const val = scenario==='conservative' ? row.conservative : scenario==='bull' ? row.bull : row.base;
        let html = '<div class="ledger-row"><div class="ledger-left"><div style="font-weight:500;display:flex;align-items:center;gap:8px;">'
          + (isOff ? '<span class="stamp-dot"></span>' : '<span style="width:6px;height:6px;border-radius:50%;border:1px solid var(--text-muted);display:inline-block;"></span>')
          + '<span>' + formatYmShort(row.ym) + '</span></div>'
          + '<div class="mono" style="font-size:12px;color:var(--text-muted);">' + (isOff ? 'Official MOTIR' : 'Projected full month') + '</div></div>'
          + '<div class="ledger-right"><div class="mono" style="font-weight:500;color:' + (isOff?'var(--text-primary)':'var(--text-secondary)') + ';">$' + val.toFixed(2) + 'B</div>'
          + '<div class="mono" style="font-size:12px;color:' + (row.yoyPct?'var(--positive)':'var(--text-muted)') + ';">' + (row.yoyPct ? '+' + row.yoyPct.toFixed(1) + '% YoY' : row.source.replace('Projected ','')) + '</div></div></div>';
        if (!isOff && row.prelim && row.prelim.semiUsdB) {
          const p = row.prelim;
          const daysLabel = '1–' + String(p.window).replace('d','');
          const kcsLink = p.url
            ? '<a href="' + p.url + '" target="_blank" rel="noopener" style="color:var(--accent-ink);text-decoration:none;">KCS ' + formatYmShort(p.ym).slice(0,3) + ' ' + daysLabel + ' prelim</a>'
            : 'KCS ' + formatYmShort(p.ym).slice(0,3) + ' ' + daysLabel + ' prelim';
          const shareMeta = p.semiSharePct ? ' · ' + p.semiSharePct.toFixed(1) + '% export share' : '';
          html += '<div class="ledger-row"><div class="ledger-left"><div style="font-weight:500;display:flex;align-items:center;gap:8px;">'
            + '<span class="stamp-dot"></span>' + kcsLink + '</div>'
            + '<div class="mono" style="font-size:12px;color:var(--text-muted);">Official KCS' + shareMeta + '</div></div>'
            + '<div class="ledger-right"><div class="mono" style="font-weight:500;color:var(--text-primary);">$' + Number(p.semiUsdB).toFixed(2) + 'B</div>'
            + '<div class="mono" style="font-size:12px;color:' + (p.semiYoyPct>=0?'var(--positive)':'var(--negative)') + ';">' + (p.semiYoyPct>=0?'+':'') + Number(p.semiYoyPct).toFixed(1) + '% YoY</div></div></div>';
        }
        return html;
      }).join('');

      // Contract Prices
      const cp = store.meta.latestContractPrices;
      const cpSrc = cp && cp.source && cp.source.includes('ICT') ? 'MOTIR/MSIT ICT' : 'MOTIR';
      document.getElementById('contractLedger').innerHTML = cp ? (
        '<div class="ledger-row">'
        + '<div class="ledger-left"><span>DDR5 16Gb fixed</span><span class="mono" style="font-size:12px;color:var(--text-muted);">' + formatYmShort(cp.ym) + ' ' + cpSrc + '</span></div>'
        + '<div class="ledger-right mono" style="font-weight:500;">$' + Number(cp.ddr5_16gb_usd).toFixed(2) + '</div>'
        + '</div>'
        + '<div class="ledger-row">'
        + '<div class="ledger-left"><span>NAND 128Gb fixed</span><span class="mono" style="font-size:12px;color:var(--text-muted);">' + formatYmShort(cp.ym) + ' ' + cpSrc + '</span></div>'
        + '<div class="ledger-right mono" style="font-weight:500;">$' + Number(cp.nand_128gb_usd).toFixed(2) + '</div>'
        + '</div>'
      ) : '';

      // SK Hynix Card
      document.getElementById('skhRev').textContent = m.skhRev.composite.point.toFixed(2) + 'T';
      document.getElementById('skhRevSub').innerHTML = '<span class="pos">+' + m.skhRev.composite.qoqPct.toFixed(1) + '%</span> vs Q3 · 90% PI ' + m.skhRev.composite.low90.toFixed(1) + '–' + m.skhRev.composite.high90.toFixed(1) + 'T';
      document.getElementById('skhOp').textContent = m.skhOp.composite.point.toFixed(2) + 'T';
      document.getElementById('skhOpSub').innerHTML = '<span class="pos">+' + m.skhOp.composite.qoqPct.toFixed(1) + '%</span> vs Q3 · 90% PI ' + m.skhOp.composite.low90.toFixed(1) + '–' + m.skhOp.composite.high90.toFixed(1) + 'T';
      document.getElementById('skhOpm').textContent = m.skhOpm.toFixed(1) + '%';
      document.getElementById('skhOpmSub').textContent = 'vs ' + m.prevSkhOpm.toFixed(1) + '% in ' + formatQuarterLabel(m.lastH.quarter);
      document.getElementById('skhModels').innerHTML =
        '<div class="model-cell"><span class="model-cell-k">USD OLS</span><span class="model-cell-v mono">' + m.skhRev.pO.point.toFixed(1) + 'T / ' + m.skhOp.pO.point.toFixed(1) + 'T</span></div>'
        + '<div class="model-cell"><span class="model-cell-k">FX-KRW OLS</span><span class="model-cell-v mono">' + m.skhRev.pF.point.toFixed(1) + 'T / ' + m.skhOp.pF.point.toFixed(1) + 'T</span></div>'
        + '<div class="model-cell"><span class="model-cell-k">Dynamic ARDL</span><span class="model-cell-v mono">' + m.skhRev.pA.point.toFixed(1) + 'T / ' + m.skhOp.pA.point.toFixed(1) + 'T</span></div>'
        + '<div class="model-cell"><span class="model-cell-k">Cost-structure OP</span><span class="model-cell-v mono">' + m.skhOp.composite.costOp.toFixed(1) + 'T KRW</span></div>';

      // Samsung DS Card
      document.getElementById('secRev').textContent = m.secRev.composite.point.toFixed(2) + 'T';
      document.getElementById('secRevSub').innerHTML = '<span class="pos">+' + m.secRev.composite.qoqPct.toFixed(1) + '%</span> vs Q3 · 90% PI ' + m.secRev.composite.low90.toFixed(1) + '–' + m.secRev.composite.high90.toFixed(1) + 'T';
      document.getElementById('secOp').textContent = m.secOp.composite.point.toFixed(2) + 'T';
      document.getElementById('secOpSub').innerHTML = '<span class="pos">+' + m.secOp.composite.qoqPct.toFixed(1) + '%</span> vs Q3 · 90% PI ' + m.secOp.composite.low90.toFixed(1) + '–' + m.secOp.composite.high90.toFixed(1) + 'T';
      document.getElementById('secOpm').textContent = m.secOpm.toFixed(1) + '%';
      document.getElementById('secOpmSub').textContent = 'vs ' + m.prevSecOpm.toFixed(1) + '% in ' + formatQuarterLabel(m.lastH.quarter);
      document.getElementById('secModels').innerHTML =
        '<div class="model-cell"><span class="model-cell-k">USD OLS</span><span class="model-cell-v mono">' + m.secRev.pO.point.toFixed(1) + 'T / ' + m.secOp.pO.point.toFixed(1) + 'T</span></div>'
        + '<div class="model-cell"><span class="model-cell-k">FX-KRW OLS</span><span class="model-cell-v mono">' + m.secRev.pF.point.toFixed(1) + 'T / ' + m.secOp.pF.point.toFixed(1) + 'T</span></div>'
        + '<div class="model-cell"><span class="model-cell-k">Dynamic ARDL</span><span class="model-cell-v mono">' + m.secRev.pA.point.toFixed(1) + 'T / ' + m.secOp.pA.point.toFixed(1) + 'T</span></div>'
        + '<div class="model-cell"><span class="model-cell-k">Cost-structure OP</span><span class="model-cell-v mono">' + m.secOp.composite.costOp.toFixed(1) + 'T KRW</span></div>';

      // Schedule
      document.getElementById('scheduleLedger').innerHTML = upcomingSchedule().map(s =>
        '<div class="ledger-row"><div class="ledger-left"><span style="font-weight:500;">' + s.label + '</span><span style="font-size:12px;color:var(--text-muted);">' + s.covers + '</span></div>'
        + '<div class="ledger-right mono" style="font-size:12px;color:var(--text-secondary);">' + s.d.toISOString().slice(0,10) + '</div></div>'
      ).join('');

      drawExportsChart();
    }

    function drawExportsChart() {
      if (!lastM) return;
      const cv = document.getElementById('exportsChart');
      const { ctx, w, h } = setupHiDpi(cv);
      const pal = getCanvasPalette();
      ctx.clearRect(0, 0, w, h);

      // Build 12-month series (Jan–Nov official + Dec projected from active scenario)
      const baseMonths = store.monthlyExports.filter(x => x.ym.startsWith(lastM.targetQ.slice(0,4))).map(x => ({
        ym: x.ym, val: x.semiUsdB, official: true, yoy: x.yoyPct, inTargetQ: x.quarter === lastM.targetQ
      }));
      const projMonths = lastM.monthBreakdown.filter(x => x.status !== 'official').map(x => ({
        ym: x.ym,
        val: scenario==='conservative' ? x.conservative : scenario==='bull' ? x.bull : x.base,
        official: false, yoy: null, inTargetQ: true
      }));
      const items = [...baseMonths, ...projMonths];
      const maxVal = Math.max(...items.map(i => i.val)) * 1.16;

      const pad = { l: 48, r: 16, t: 20, b: 32 };
      const pw = w - pad.l - pad.r;
      const ph = h - pad.t - pad.b;
      const yAt = v => pad.t + (1 - v / maxVal) * ph;

      ctx.font = '11px "IBM Plex Mono", monospace';
      for (let g = 0; g <= 4; g++) {
        const v = (g / 4) * maxVal;
        const y = yAt(v);
        ctx.strokeStyle = pal.grid;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w - pad.r, y); ctx.stroke();
        ctx.fillStyle = pal.muted;
        ctx.textAlign = 'right';
        ctx.fillText('$' + v.toFixed(0) + 'B', pad.l - 8, y + 4);
      }

      const step = pw / items.length;
      const barW = Math.min(40, Math.max(14, step * 0.58));
      barHitboxes = [];

      items.forEach((it, idx) => {
        const cx = pad.l + step * (idx + 0.5);
        const x = cx - barW / 2;
        const y = yAt(it.val);
        const bh = Math.max(2, yAt(0) - y);
        barHitboxes.push({ x, y, w: barW, h: bh, item: it });

        ctx.save();
        ctx.beginPath();
        const rad = 4;
        ctx.moveTo(x, y + bh);
        ctx.lineTo(x, y + rad);
        ctx.quadraticCurveTo(x, y, x + rad, y);
        ctx.lineTo(x + barW - rad, y);
        ctx.quadraticCurveTo(x + barW, y, x + barW, y + rad);
        ctx.lineTo(x + barW, y + bh);
        ctx.closePath();

        if (!it.official) {
          ctx.fillStyle = pal.grid;
          ctx.fill();
          ctx.strokeStyle = pal.accent;
          ctx.setLineDash([4, 3]);
          ctx.lineWidth = 1.4;
          ctx.stroke();
        } else if (it.inTargetQ) {
          ctx.fillStyle = pal.accent;
          ctx.fill();
        } else {
          ctx.fillStyle = pal.seriesMuted;
          ctx.globalAlpha = 0.45;
          ctx.fill();
        }
        ctx.restore();

        // Value label above active Q4 bars only (keeps chart clean!)
        if (it.inTargetQ) {
          ctx.fillStyle = it.official ? pal.text : pal.accentInk;
          ctx.textAlign = 'center';
          ctx.fillText('$' + it.val.toFixed(1) + 'B', cx, y - 7);
        }

        // X axis label (sentence case month)
        ctx.fillStyle = it.inTargetQ ? pal.text : pal.muted;
        ctx.textAlign = 'center';
        const moShort = formatYmShort(it.ym).slice(0, 3);
        ctx.fillText(it.official ? moShort : moShort + ' E', cx, h - 10);
      });
    }

    // Hover Tooltip for Bar Chart
    const expCanvas = document.getElementById('exportsChart');
    const expTip = document.getElementById('exportsTip');
    expCanvas.addEventListener('mousemove', e => {
      const rect = expCanvas.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      const hit = barHitboxes.find(b => mx >= b.x - 6 && mx <= b.x + b.w + 6 && my >= b.y - 12 && my <= rect.height);
      if (hit) {
        const it = hit.item;
        expTip.style.display = 'block';
        expTip.innerHTML = '<div>' + formatYmShort(it.ym) + (it.official ? ' · Official MOTIR' : ' · Projected') + '</div>'
          + '<div style="margin-top:2px;font-weight:500;">$' + it.val.toFixed(2) + 'B' + (it.yoy ? ' (+' + it.yoy.toFixed(1) + '% YoY)' : '') + '</div>';
        expTip.style.left = Math.min(rect.width - 170, Math.max(8, hit.x - 10)) + 'px';
        expTip.style.top = Math.max(8, hit.y - 54) + 'px';
      } else {
        expTip.style.display = 'none';
      }
    });
    expCanvas.addEventListener('mouseleave', () => { expTip.style.display = 'none'; });

    function onThemeChange() { drawExportsChart(); }

    ${isLocalServer ? `
    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }
    async function localSyncNow() {
      const btn = document.getElementById('btnLocalSync');
      btn.disabled = true;
      try {
        const r = await fetch('/api/sync', { method: 'POST' });
        if (r.ok) {
          const sr = await fetch('/api/state');
          if (sr.ok) { location.reload(); }
        }
      } finally { btn.disabled = false; }
    }
    async function submitDrop() {
      const ym = document.getElementById('inpYm').value.trim();
      const semiUsdB = Number(document.getElementById('inpSemiB').value);
      const yoyPct = document.getElementById('inpYoy').value ? Number(document.getElementById('inpYoy').value) : null;
      if (!ym || isNaN(semiUsdB)) return;
      await fetch('/api/monthly-drop', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ ym, semiUsdB, yoyPct }) });
      closeModal('modalDrop');
      location.reload();
    }` : ''}

    async function boot() {
      initTheme();
      try {
        const url = IS_LOCAL ? '/api/state' : './store.json';
        const res = await fetch(url, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (IS_LOCAL && data.historicalQuarters) {
            store = {
              meta: data.meta,
              historicalQuarters: data.historicalQuarters,
              monthlyExports: data.monthlyExports,
              preliminaryDrops: data.preliminaryDrops || [],
              liveFeedLog: data.liveFeedLog,
              wedgeSettings: data.wedgesUsed
            };
          } else if (data.historicalQuarters) {
            store = data;
          }
        }
      } catch {}
      resetSliders();
    }

    window.addEventListener('resize', drawExportsChart);
    boot();
  </script>
</body>
</html>`;
}

export function renderCorrelationPage(embeddedStoreJson, isLocalServer = false) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Correlation & Predictive Model — KR Semi Ledger</title>
  <meta name="description" content="Empirical 15-quarter correlation, regression accuracy, and backtest residuals of South Korean MOTIR semiconductor exports predicting SK Hynix and Samsung DS earnings." />
  <style>${SHARED_CSS}</style>
</head>
<body>
  ${renderNav('correlation', isLocalServer)}

  <main class="page">
    <!-- SECTION 1: HEADLINE PROOF METRICS -->
    <section class="section">
      <div class="page-header">
        <div>
          <h1 class="page-title">Predictive Correlation & Backtest</h1>
          <p class="subhead">15 quarters of official Republic of Korea MOTIR semiconductor exports tested against SK Hynix and Samsung DS earnings (Q1 2023 – Q3 2026)</p>
        </div>
        <a href="index.html" class="btn">Back to Exports & Forecast</a>
      </div>

      <div class="stat-row">
        <div class="stat-card">
          <div class="stat-label">SK Hynix revenue fit (FX-KRW)</div>
          <div class="stat-value mono accent" id="stSkhR2">0.9986</div>
          <div class="stat-delta mono" id="stSkhMape">2.9% MAPE · 3.4% LOOCV MAPE</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Pre-2026 normal cycle R²</div>
          <div class="stat-value mono" id="stPreR2">0.9932</div>
          <div class="stat-delta mono" id="stPreSub">SKH FX rev · 0.9787 USD · 0.9566 SEC</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Quarterly directional accuracy</div>
          <div class="stat-value mono" id="stDirAcc">100%</div>
          <div class="stat-delta mono" id="stDirSub">14 of 14 quarters · t = 96.2</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Timeliness lead before earnings</div>
          <div class="stat-value mono">3–5 wks</div>
          <div class="stat-delta mono">MOTIR 1st vs late-month filings</div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: COMMANDING HERO CORRELATION CHART + DIAGNOSTICS -->
    <section class="section">
      <div class="grid-2-1">
        <div class="card">
          <div class="card-head">
            <div>
              <h2 class="card-title" id="corrChartTitle">Regression scatter: MOTIR exports vs SK Hynix revenue</h2>
              <p class="card-caption" id="corrChartSub">Each point represents one reported quarter; dashed line shows fitted OLS slope through Q4 2026 forecast</p>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <div class="seg" role="group" aria-label="Chart mode">
                <button id="mode-scatter" class="active" onclick="setMode('scatter')">Regression scatter</button>
                <button id="mode-backtest" onclick="setMode('backtest')">Actual vs model fit</button>
              </div>
              <div class="seg" role="group" aria-label="Predictor basis">
                <button id="basis-fx" class="active" onclick="setBasis('fx')">FX-KRW basis</button>
                <button id="basis-usd" onclick="setBasis('usd')">USD basis</button>
              </div>
              <div class="seg" role="group" aria-label="Target series">
                <button id="tgt-skhRev" class="active" onclick="setTarget('skhRev')">SKH rev</button>
                <button id="tgt-skhOp" onclick="setTarget('skhOp')">SKH OP</button>
                <button id="tgt-secRev" onclick="setTarget('secRev')">SEC rev</button>
                <button id="tgt-secOp" onclick="setTarget('secOp')">SEC OP</button>
              </div>
            </div>
          </div>

          <div class="chart-wrap tall">
            <canvas id="corrCanvas"></canvas>
            <div class="chart-tooltip mono" id="corrTip"></div>
          </div>
        </div>

        <div class="card">
          <div class="card-head" style="margin-bottom:8px;">
            <div>
              <h2 class="card-title">Why Korean exports predict earnings</h2>
              <p class="card-caption">Structural findings from the 2023–2026 audit</p>
            </div>
          </div>
          <div>
            <div class="diag-item">
              <div class="diag-head"><span>Duopoly revenue vs exports</span><span class="mono pos" style="white-space:nowrap;">91.5%–92.1%</span></div>
              <p class="diag-body">Consolidated SK Hynix + Samsung DS revenue equaled 91.5%–92.1% of national semi exports in 2024–2025 (119.6% in Q1–Q3 2026 including overseas China/US fabs and domestic sales), while the pair accounts for &gt;95% of domestic memory exports.</p>
            </div>
            <div class="diag-item">
              <div class="diag-head"><span>FX translation wedge</span><span class="mono" style="white-space:nowrap;">5.2% → 2.9% MAPE</span></div>
              <p class="diag-body">MOTIR publishes in USD while makers report in KRW. Translating exports by quarterly average DEXKOUS cuts SK Hynix's 15-quarter revenue MAPE from 5.2% to 2.9% (3.4% out-of-sample LOOCV).</p>
            </div>
            <div class="diag-item">
              <div class="diag-head"><span>Samsung DS Foundry drag</span><span class="mono" style="white-space:nowrap;">0.8194 OP R²</span></div>
              <p class="diag-body">Samsung DS bundles non-memory Foundry and System LSI losses plus incentive provisions, explaining why SK Hynix tracks customs tighter (0.9569 pre-2026 OP R²) during mixed cycles.</p>
            </div>
            <div class="diag-item">
              <div class="diag-head"><span>Contrast with Taiwan MOF data</span><span class="mono" style="white-space:nowrap;">2.5% coverage</span></div>
              <p class="diag-body">Taiwan's headline exports are logic-dominated (TSMC) and HS 8542.32 memory is roughly 78% Micron Taiwan and OSAT re-exports, making Korea's dataset uniquely predictive for domestic makers.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: STATISTICAL ACCURACY MATRIX -->
    <section class="section">
      <div class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Statistical accuracy &amp; cross-validation matrix</h2>
            <p class="card-caption">Full-cycle sample (Q1 2023 – Q3 2026, N = 15) and pre-supercycle normal regime (Q1 2023 – Q4 2025, N = 12) audited with Leave-One-Out Cross-Validation (LOOCV)</p>
          </div>
        </div>
        <div style="overflow-x:auto;">
          <table id="accuracyTable" class="compact-table" style="white-space:nowrap;"></table>
        </div>
      </div>
    </section>

    <!-- SECTION 4: AUDITED 15-QUARTER LEDGER & OFFICIAL MOTIR SOURCES -->
    <section class="section">
      <div class="grid-2-1">
        <div class="card">
          <div class="card-head">
            <div>
              <h2 class="card-title">15-quarter historical backtest ledger</h2>
              <p class="card-caption" id="backtestSub">Official MOTIR quarterly exports and DEXKOUS average FX against actual corporate prints and FX-KRW OLS fitted values (KRW trillions)</p>
            </div>
          </div>
          <div style="overflow-x:auto; max-height:380px;">
            <table id="backtestTable" class="compact-table" style="white-space:nowrap;"></table>
          </div>
        </div>

        <div class="card">
          <div class="card-head" style="margin-bottom:8px;">
            <div>
              <h2 class="card-title">Official MOTIR release archive</h2>
              <p class="card-caption">Direct links to www.motir.go.kr &amp; english.motir.go.kr</p>
            </div>
          </div>
          <div class="ledger-list" style="max-height:380px; overflow-y:auto;" id="officialLinks"></div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div>Sources: Republic of Korea Ministry of Trade, Industry and Resources (www.motir.go.kr) · Federal Reserve / Bank of Korea DEXKOUS · SK Hynix &amp; Samsung Electronics IR</div>
      <div><a href="index.html">Return to Q4 Exports &amp; Earnings Forecast</a></div>
    </footer>
  </main>

  <script>
    const EMBEDDED_STORE = ${embeddedStoreJson};
    const IS_LOCAL = ${isLocalServer ? 'true' : 'false'};
    let store = EMBEDDED_STORE;
    let M = null;
    let chartMode = 'scatter';
    let predictorBasis = 'fx';
    let targetKey = 'skhRev';
    let pointHits = [];

    ${SHARED_ENGINE_JS}

    const TARGET_META = {
      skhRev: { label: 'SK Hynix revenue', prop: 'skhRev', mKey: 'skhRev' },
      skhOp:  { label: 'SK Hynix operating profit', prop: 'skhOp', mKey: 'skhOp' },
      secRev: { label: 'Samsung DS revenue', prop: 'secDsRev', mKey: 'secRev' },
      secOp:  { label: 'Samsung DS operating profit', prop: 'secDsOp', mKey: 'secOp' }
    };

    function setMode(m) {
      chartMode = m;
      ['scatter','backtest'].forEach(k => document.getElementById('mode-'+k).classList.toggle('active', k===m));
      drawMainChart();
    }
    function setBasis(b) {
      predictorBasis = b;
      ['fx','usd'].forEach(k => document.getElementById('basis-'+k).classList.toggle('active', k===b));
      renderBacktestTable();
      drawMainChart();
    }
    function setTarget(t) {
      targetKey = t;
      ['skhRev','skhOp','secRev','secOp'].forEach(k => document.getElementById('tgt-'+k).classList.toggle('active', k===t));
      drawMainChart();
    }

    function renderBacktestTable() {
      if (!M) return;
      const hist = store.historicalQuarters;
      const useFx = predictorBasis === 'fx';
      const subLabel = useFx ? 'FX-KRW OLS' : 'USD OLS';
      document.getElementById('backtestSub').textContent =
        'Official MOTIR quarterly exports and DEXKOUS average FX against actual corporate prints and ' + subLabel + ' fitted values (KRW trillions)';

      const fitSkhRev = useFx ? M.skhRev.fxM.fitted : M.skhRev.ols.fitted;
      const fitSkhOp  = useFx ? M.skhOp.fxM.fitted  : M.skhOp.ols.fitted;
      const fitSecRev = useFx ? M.secRev.fxM.fitted : M.secRev.ols.fitted;
      const fitSecOp  = useFx ? M.secOp.fxM.fitted  : M.secOp.ols.fitted;

      document.getElementById('backtestTable').innerHTML =
        '<thead><tr><th>Quarter</th><th class="r">MOTIR ($B)</th><th class="r">DEXKOUS</th><th class="r">Exp (KRW T)</th>'
        + '<th class="r">SKH rev (fit)</th><th class="r">SKH OP (fit)</th>'
        + '<th class="r">SEC rev (fit)</th><th class="r">SEC OP (fit)</th></tr></thead>'
        + '<tbody>' + hist.slice().reverse().map((h, ri) => {
          const i = hist.length - 1 - ri;
          const expKrwT = (h.krSemiExpUsdB * h.avgUsdKrw) / 1000;
          return '<tr>'
            + '<td class="mono" style="font-weight:500;">' + formatQuarterLabel(h.quarter) + '</td>'
            + '<td class="r mono">$' + h.krSemiExpUsdB.toFixed(2) + 'B</td>'
            + '<td class="r mono">' + h.avgUsdKrw.toFixed(1) + '</td>'
            + '<td class="r mono">' + expKrwT.toFixed(2) + 'T</td>'
            + '<td class="r mono">' + h.skhRev.toFixed(2) + ' <span style="color:var(--text-muted);">(' + fitSkhRev[i].toFixed(1) + ')</span></td>'
            + '<td class="r mono">' + h.skhOp.toFixed(2) + ' <span style="color:var(--text-muted);">(' + fitSkhOp[i].toFixed(1) + ')</span></td>'
            + '<td class="r mono">' + h.secDsRev.toFixed(2) + ' <span style="color:var(--text-muted);">(' + fitSecRev[i].toFixed(1) + ')</span></td>'
            + '<td class="r mono">' + h.secDsOp.toFixed(2) + ' <span style="color:var(--text-muted);">(' + fitSecOp[i].toFixed(1) + ')</span></td>'
            + '</tr>';
        }).join('') + '</tbody>';
    }

    function renderStaticBlocks() {
      const latest = M.latestMo;
      const srcCode = (latest.source.match(/#\\d+/) || ['#172476'])[0];
      const activePrelim = M.monthBreakdown.map(r => r.prelim).find(p => p && p.semiUsdB);
      const stampSuffix = activePrelim
        ? ' · KCS ' + formatYmShort(activePrelim.ym).slice(0,3) + ' 1–' + activePrelim.window.replace('d','')
        : ' · ' + formatYmShort(latest.ym);
      document.getElementById('navStamp').innerHTML = '<span class="stamp-dot"></span><span>MOTIR ' + srcCode + stampSuffix + '</span>';

      document.getElementById('stSkhR2').textContent = M.skhRev.fxM.r2.toFixed(4);
      document.getElementById('stSkhMape').textContent = M.skhRev.fxM.mape.toFixed(1) + '% MAPE · ' + M.skhRev.fxM.loocvMape.toFixed(1) + '% LOOCV MAPE';
      document.getElementById('stPreR2').textContent = M.skhRev.fxPre.r2.toFixed(4);
      document.getElementById('stPreSub').textContent = 'SKH FX rev · ' + M.skhRev.pre.r2.toFixed(4) + ' USD · ' + M.secRev.pre.r2.toFixed(4) + ' SEC';
      document.getElementById('stDirAcc').textContent = M.skhRev.fxM.dirAccPct.toFixed(0) + '%';
      document.getElementById('stDirSub').textContent = M.skhRev.fxM.dirHits + ' of ' + M.skhRev.fxM.dirTotal + ' quarters · slope t = ' + M.skhRev.fxM.tStat.toFixed(1);

      const rows = [
        ['SK Hynix revenue (FX-KRW OLS)', 'Full (N=15)', M.skhRev.fxM],
        ['SK Hynix revenue (USD OLS)', 'Full (N=15)', M.skhRev.ols],
        ['SK Hynix operating profit (FX-KRW OLS)', 'Full (N=15)', M.skhOp.fxM],
        ['SK Hynix operating profit (USD OLS)', 'Full (N=15)', M.skhOp.ols],
        ['Samsung DS revenue (FX-KRW OLS)', 'Full (N=15)', M.secRev.fxM],
        ['Samsung DS operating profit (FX-KRW OLS)', 'Full (N=15)', M.secOp.fxM],
        ['Combined duopoly revenue (FX-KRW OLS)', 'Full (N=15)', M.combRevFx],
        ['SK Hynix revenue (FX-KRW OLS)', 'Pre-2026 (N=12)', M.skhRev.fxPre],
        ['SK Hynix revenue (USD OLS)', 'Pre-2026 (N=12)', M.skhRev.pre],
        ['SK Hynix operating profit (USD OLS)', 'Pre-2026 (N=12)', M.skhOp.pre],
        ['Samsung DS revenue (USD OLS)', 'Pre-2026 (N=12)', M.secRev.pre],
        ['Samsung DS operating profit (USD OLS)', 'Pre-2026 (N=12)', M.secOp.pre],
        ['Combined duopoly revenue (USD OLS)', 'Pre-2026 (N=12)', M.combRevPre]
      ];
      document.getElementById('accuracyTable').innerHTML =
        '<thead><tr><th>Model specification</th><th>Sample</th><th class="r">R²</th><th class="r">Adj. R²</th>'
        + '<th class="r">LOOCV R²</th><th class="r">Slope t</th><th class="r">QoQ Δ r</th><th class="r">% QoQ r</th>'
        + '<th class="r">Directional</th><th class="r">MAPE</th><th class="r">OOS MAPE</th><th class="r">MAE (T)</th></tr></thead>'
        + '<tbody>' + rows.map(([name, smp, mod]) =>
          '<tr>'
          + '<td style="font-weight:500;">' + name + '</td>'
          + '<td style="color:var(--text-secondary);">' + smp + '</td>'
          + '<td class="r mono" style="color:var(--text-primary);font-weight:500;">' + mod.r2.toFixed(4) + '</td>'
          + '<td class="r mono">' + mod.adjR2.toFixed(4) + '</td>'
          + '<td class="r mono">' + mod.loocvR2.toFixed(4) + '</td>'
          + '<td class="r mono">' + mod.tStat.toFixed(1) + '</td>'
          + '<td class="r mono">' + mod.qoqR.toFixed(3) + '</td>'
          + '<td class="r mono">' + (mod.pctQoqR !== null ? mod.pctQoqR.toFixed(3) : '—') + '</td>'
          + '<td class="r mono">' + mod.dirAccPct.toFixed(1) + '% (' + mod.dirHits + '/' + mod.dirTotal + ')</td>'
          + '<td class="r mono">' + (mod.mape !== null ? mod.mape.toFixed(1) + '%' : '—') + '</td>'
          + '<td class="r mono">' + (mod.loocvMape !== null ? mod.loocvMape.toFixed(1) + '%' : '—') + '</td>'
          + '<td class="r mono">' + mod.mae.toFixed(2) + '</td>'
          + '</tr>'
        ).join('') + '</tbody>';

      renderBacktestTable();

      document.getElementById('officialLinks').innerHTML = (store.liveFeedLog || []).slice(0, 12).map(f =>
        '<div class="ledger-row" style="align-items:flex-start;">'
        + '<div class="ledger-left" style="max-width:78%;">'
        + '<a href="' + (f.url || '#') + '" target="_blank" rel="noopener" style="color:var(--text-primary);text-decoration:none;font-size:13px;line-height:1.35;">' + f.title + '</a>'
        + '<span class="mono" style="font-size:11px;color:var(--text-muted);">' + f.source + '</span>'
        + '</div>'
        + '<div class="ledger-right mono" style="font-size:12px;color:var(--text-muted);flex-shrink:0;">' + (f.pubDate || '') + '</div>'
        + '</div>'
      ).join('');

      drawMainChart();
    }

    function drawMainChart() {
      if (!M) return;
      const meta = TARGET_META[targetKey];
      const modObj = M[meta.mKey];
      const useFx = predictorBasis === 'fx';
      const spec = useFx ? modObj.fxM : modObj.ols;
      const purePred = useFx ? modObj.pF : modObj.pO;
      const specName = useFx ? 'FX-KRW OLS' : 'USD OLS';
      const hist = store.historicalQuarters;
      const cv = document.getElementById('corrCanvas');
      const { ctx, w, h } = setupHiDpi(cv);
      const pal = getCanvasPalette();
      ctx.clearRect(0, 0, w, h);
      pointHits = [];

      const pad = { l: 54, r: 24, t: 28, b: 36 };
      const pw = w - pad.l - pad.r;
      const ph = h - pad.t - pad.b;

      if (chartMode === 'scatter') {
        document.getElementById('corrChartTitle').textContent =
          'Regression scatter (' + (useFx ? 'FX-KRW' : 'USD') + '): MOTIR exports vs ' + meta.label;
        document.getElementById('corrChartSub').textContent = useFx
          ? 'Slope +' + spec.slope.toFixed(3) + 'T per 1T KRW exports · R² ' + spec.r2.toFixed(4) + ' (LOOCV ' + spec.loocvR2.toFixed(4) + ') · t = ' + spec.tStat.toFixed(1)
          : 'Slope +' + spec.slope.toFixed(3) + 'T KRW per $1B exports · R² ' + spec.r2.toFixed(4) + ' (LOOCV ' + spec.loocvR2.toFixed(4) + ') · t = ' + spec.tStat.toFixed(1);

        const xs = useFx
          ? hist.map(q => Number(((q.krSemiExpUsdB * q.avgUsdKrw) / 1000).toFixed(2)))
          : hist.map(q => q.krSemiExpUsdB);
        const ys = hist.map(q => q[meta.prop]);
        const fxX = useFx ? M.selKrw : M.selUsd;
        const fxY = modObj.composite.point;
        const pureY = purePred.point;

        const minX = Math.min(...xs) * 0.85;
        const maxX = Math.max(fxX, ...xs) * 1.07;
        const minY = Math.min(0, ...ys, modObj.composite.low90, pureY) - 8;
        const maxY = Math.max(fxY, pureY, modObj.composite.high90, ...ys) * 1.1;
        const xAt = x => pad.l + ((x - minX) / (maxX - minX)) * pw;
        const yAt = y => pad.t + (1 - (y - minY) / (maxY - minY)) * ph;

        ctx.font = '11px "IBM Plex Mono", monospace';
        for (let g=0; g<=4; g++) {
          const yv = minY + (g/4)*(maxY-minY), y = yAt(yv);
          ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w-pad.r, y); ctx.stroke();
          ctx.fillStyle = pal.muted; ctx.textAlign = 'right';
          ctx.fillText(yv.toFixed(0) + 'T', pad.l - 8, y + 4);

          const xv = minX + (g/4)*(maxX-minX), x = xAt(xv);
          ctx.textAlign = 'center';
          ctx.fillText(useFx ? xv.toFixed(0) + 'T' : '$' + xv.toFixed(0) + 'B', x, h - 12);
        }

        // OLS line for selected basis
        ctx.save();
        ctx.strokeStyle = pal.accent;
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(xAt(minX), yAt(spec.intercept + spec.slope * minX));
        ctx.lineTo(xAt(maxX), yAt(spec.intercept + spec.slope * maxX));
        ctx.stroke();
        ctx.restore();

        // Historical points
        hist.forEach((q, i) => {
          const px = xAt(xs[i]), py = yAt(ys[i]);
          const xStr = useFx ? xs[i].toFixed(2) + 'T KRW' : '$' + xs[i].toFixed(2) + 'B';
          pointHits.push({
            x: px, y: py,
            title: formatQuarterLabel(q.quarter) + ' · Official actual',
            detail: 'Exports ' + xStr + ' → Actual ' + ys[i].toFixed(2) + 'T (' + specName + ' fit ' + spec.fitted[i].toFixed(2) + 'T)'
          });
          ctx.fillStyle = pal.text;
          ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fill();
        });

        // Pure single-equation OLS point sitting strictly ON the regression line
        const tx = xAt(fxX), pyPure = yAt(pureY), ty = yAt(fxY);
        ctx.save();
        ctx.fillStyle = pal.bg;
        ctx.strokeStyle = pal.accentInk;
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(tx, pyPure, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
        if (Math.abs(pyPure - ty) > 10) {
          pointHits.push({
            x: tx, y: pyPure,
            title: formatQuarterLabel(M.targetQ) + ' · Pure ' + specName + ' point',
            detail: (useFx ? fxX.toFixed(2) + 'T KRW' : '$' + fxX.toFixed(2) + 'B') + ' → ' + pureY.toFixed(2) + 'T (strictly on ' + specName + ' line)'
          });
        }

        // Forecast Q4 Ensemble point + 90% vertical whisker
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, yAt(modObj.composite.low90));
        ctx.lineTo(tx, yAt(modObj.composite.high90));
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.beginPath(); ctx.arc(tx, ty, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.accentInk;
        ctx.textAlign = 'right';
        ctx.fillText(formatQuarterLabel(M.targetQ) + ' ensemble: ' + fxY.toFixed(1) + 'T', tx - 16, Math.max(pad.t + 16, Math.min(ty, pyPure) - 10));
        pointHits.push({
          x: tx, y: ty,
          title: formatQuarterLabel(M.targetQ) + ' · Blended ensemble',
          detail: 'Ensemble ' + fxY.toFixed(2) + 'T (Pure ' + specName + ' ' + pureY.toFixed(2) + 'T · 90% PI ' + modObj.composite.low90.toFixed(1) + '–' + modObj.composite.high90.toFixed(1) + 'T)'
        });

        // Quiet Top-Left Legend
        ctx.textAlign = 'left';
        ctx.fillStyle = pal.muted;
        ctx.fillText('-- ' + specName + ' slope   ○ Pure OLS (' + pureY.toFixed(1) + 'T)   ● Ensemble (' + fxY.toFixed(1) + 'T)', pad.l + 6, pad.t - 8);
      } else {
        document.getElementById('corrChartTitle').textContent =
          'Actual vs ' + specName + ' backtest: ' + meta.label;
        document.getElementById('corrChartSub').textContent =
          'Solid line shows reported actuals; dashed grey shows pure ' + specName + ' fit across all 15 quarters + ' + formatQuarterLabel(M.targetQ) + ' (' + purePred.point.toFixed(1) + 'T vs ' + modObj.composite.point.toFixed(1) + 'T ensemble)';

        const labels = [...hist.map(q => q.quarter.slice(2)), M.targetQ.slice(2) + ' E'];
        const actuals = hist.map(q => q[meta.prop]);
        const fitted = [...spec.fitted, purePred.point];
        const all = [...actuals, ...fitted, modObj.composite.point, modObj.composite.low90, modObj.composite.high90, 0];
        const minY = Math.min(...all) - 8, maxY = Math.max(...all) * 1.1;
        const xAt = i => pad.l + (i / (labels.length - 1)) * pw;
        const yAt = y => pad.t + (1 - (y - minY) / (maxY - minY)) * ph;

        ctx.font = '11px "IBM Plex Mono", monospace';
        for (let g=0; g<=4; g++) {
          const yv = minY + (g/4)*(maxY-minY), y = yAt(yv);
          ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(w-pad.r, y); ctx.stroke();
          ctx.fillStyle = pal.muted; ctx.textAlign = 'right';
          ctx.fillText(yv.toFixed(0) + 'T', pad.l - 8, y + 4);
        }
        labels.forEach((l, i) => {
          if (i % 2 === 0 || i === labels.length - 1) {
            ctx.fillStyle = i === labels.length - 1 ? pal.accentInk : pal.muted;
            ctx.textAlign = 'center';
            ctx.fillText(l, xAt(i), h - 12);
          }
        });

        // Dashed Pure Specification Fit Line (Q1 23 -> Q4 26 pure OLS)
        ctx.save();
        ctx.strokeStyle = pal.seriesMuted;
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        fitted.forEach((v, i) => { if (i===0) ctx.moveTo(xAt(i), yAt(v)); else ctx.lineTo(xAt(i), yAt(v)); });
        ctx.stroke();
        ctx.restore();

        // Solid Actual Line
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        actuals.forEach((v, i) => { if (i===0) ctx.moveTo(xAt(i), yAt(v)); else ctx.lineTo(xAt(i), yAt(v)); });
        ctx.stroke();

        // Connect last actual to Q4 Ensemble forecast
        const li = labels.length - 1;
        ctx.save();
        ctx.strokeStyle = pal.accent;
        ctx.setLineDash([4, 4]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(xAt(li - 1), yAt(actuals[li - 1]));
        ctx.lineTo(xAt(li), yAt(modObj.composite.point));
        ctx.stroke();
        ctx.restore();

        // Open ring for Pure OLS Q4 point
        ctx.save();
        ctx.fillStyle = pal.bg;
        ctx.strokeStyle = pal.seriesMuted;
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(xAt(li), yAt(purePred.point), 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();

        // 90% PI whisker on Ensemble forecast
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(xAt(li), yAt(modObj.composite.low90));
        ctx.lineTo(xAt(li), yAt(modObj.composite.high90));
        ctx.stroke();

        actuals.forEach((v, i) => {
          const px = xAt(i), py = yAt(v);
          ctx.fillStyle = pal.accent;
          ctx.beginPath(); ctx.arc(px, py, 3.4, 0, Math.PI * 2); ctx.fill();
          pointHits.push({
            x: px, y: py,
            title: formatQuarterLabel(hist[i].quarter),
            detail: 'Actual ' + v.toFixed(2) + 'T · ' + specName + ' fit ' + spec.fitted[i].toFixed(2) + 'T (Δ ' + (v - spec.fitted[i] >= 0 ? '+' : '') + (v - spec.fitted[i]).toFixed(2) + 'T)'
          });
        });
        ctx.fillStyle = pal.accent;
        ctx.beginPath(); ctx.arc(xAt(li), yAt(modObj.composite.point), 5.5, 0, Math.PI * 2); ctx.fill();
        pointHits.push({
          x: xAt(li), y: yAt(modObj.composite.point),
          title: formatQuarterLabel(M.targetQ) + ' forecast',
          detail: 'Ensemble ' + modObj.composite.point.toFixed(2) + 'T · Pure ' + specName + ' ' + purePred.point.toFixed(2) + 'T (90% PI ' + modObj.composite.low90.toFixed(1) + '–' + modObj.composite.high90.toFixed(1) + 'T)'
        });

        // Quiet Legend
        ctx.textAlign = 'left';
        ctx.fillStyle = pal.accentInk; ctx.fillText('— Reported actual & ensemble', pad.l + 6, pad.t - 8);
        ctx.fillStyle = pal.muted; ctx.fillText('-- Pure ' + specName + ' fit', pad.l + 225, pad.t - 8);
      }
    }

    const corrCv = document.getElementById('corrCanvas');
    const corrTip = document.getElementById('corrTip');
    corrCv.addEventListener('mousemove', e => {
      const rect = corrCv.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      let best = null, bestD = 24;
      for (const p of pointHits) {
        const d = Math.hypot(mx - p.x, my - p.y);
        if (d < bestD) { bestD = d; best = p; }
      }
      if (best) {
        corrTip.style.display = 'block';
        corrTip.innerHTML = '<div style="font-weight:500;">' + best.title + '</div><div style="color:var(--text-secondary);margin-top:2px;">' + best.detail + '</div>';
        corrTip.style.left = Math.min(rect.width - 250, Math.max(8, best.x + 12)) + 'px';
        corrTip.style.top = Math.max(8, best.y - 46) + 'px';
      } else {
        corrTip.style.display = 'none';
      }
    });
    corrCv.addEventListener('mouseleave', () => { corrTip.style.display = 'none'; });

    function onThemeChange() { drawMainChart(); }

    async function boot() {
      initTheme();
      try {
        const url = IS_LOCAL ? '/api/state' : './store.json';
        const res = await fetch(url, { cache: 'no-store' });
        if (res.ok) {
          const data = await res.json();
          if (IS_LOCAL && data.historicalQuarters) {
            store = { meta: data.meta, historicalQuarters: data.historicalQuarters, monthlyExports: data.monthlyExports, preliminaryDrops: data.preliminaryDrops || [], liveFeedLog: data.liveFeedLog, wedgeSettings: data.wedgesUsed };
          } else if (data.historicalQuarters) {
            store = data;
          }
        }
      } catch {}
      M = computeFullModel(store);
      renderStaticBlocks();
    }

    window.addEventListener('resize', drawMainChart);
    boot();
  </script>
</body>
</html>`;
}
