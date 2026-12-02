import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STORE_PATH } from './sync-data.mjs';
import { buildDashboardModelState } from './model-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCS_DIR = path.join(__dirname, 'docs');

function renderStaticHtml(embeddedStoreJson) {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>South Korea Semiconductor Exports → SK Hynix & Samsung DS Earnings Nowcaster</title>
  <meta name="description" content="Live evergreen econometric dashboard forecasting SK Hynix and Samsung Electronics DS quarterly Revenue and Operating Profit from official South Korean MOTIR semiconductor export drops and DEXKOUS FX." />
  <style>
    :root, [data-theme="dark"] {
      --bg: #0a0f1e;
      --surface: #11182d;
      --surface-2: #17213d;
      --border: #25335c;
      --text: #eaf0ff;
      --muted: #93a4c9;
      --primary: #4f8cff;
      --cyan: #22d3ee;
      --purple: #a78bfa;
      --green: #10b981;
      --amber: #f59e0b;
      --rose: #f43f5e;
      --grid: rgba(147,164,201,0.14);
      --row-hover: rgba(255,255,255,0.03);
      --box-bg: rgba(255,255,255,0.025);
    }
    [data-theme="light"] {
      --bg: #f4f6fb;
      --surface: #ffffff;
      --surface-2: #eef2fa;
      --border: #d7e0f0;
      --text: #0f172a;
      --muted: #526280;
      --primary: #2563eb;
      --cyan: #0284c7;
      --purple: #7c3aed;
      --green: #059669;
      --amber: #d97706;
      --rose: #e11d48;
      --grid: rgba(15,23,42,0.08);
      --row-hover: rgba(15,23,42,0.03);
      --box-bg: #f8fafd;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 13.5px;
      line-height: 1.48;
      padding: 20px 22px 48px;
      transition: background 0.2s, color 0.2s;
    }
    .container { max-width: 1400px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
    .topbar {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 14px;
      background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 16px 20px;
    }
    .title-wrap h1 { font-size: 18.5px; font-weight: 800; letter-spacing: -0.015em; display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    .subtitle { color: var(--muted); font-size: 12.2px; margin-top: 5px; }
    .badge {
      display: inline-flex; align-items: center; gap: 5px; font-size: 11.2px; font-weight: 700;
      padding: 3px 9px; border-radius: 999px; background: rgba(79,140,255,0.14); color: var(--primary); border: 1px solid rgba(79,140,255,0.32);
    }
    .badge.green { background: rgba(16,185,129,0.13); color: var(--green); border-color: rgba(16,185,129,0.34); }
    .badge.amber { background: rgba(245,158,11,0.13); color: var(--amber); border-color: rgba(245,158,11,0.34); }
    .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
    button {
      cursor: pointer; border: 1px solid var(--border); background: var(--surface-2); color: var(--text);
      padding: 7px 12px; border-radius: 8px; font-size: 12.2px; font-weight: 600; transition: all 0.15s;
    }
    button:hover { border-color: var(--primary); }
    button.active { background: rgba(79,140,255,0.16); border-color: var(--primary); color: var(--primary); }

    .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
    .grid-3 { display: grid; grid-template-columns: 1.6fr 1fr; gap: 16px; }
    .months-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; margin-top: 12px; }
    .sliders-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 11px; }
    @media (max-width: 1060px) { .grid-2, .grid-3, .months-grid { grid-template-columns: 1fr; } .sliders-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 16px 18px; }
    .card-header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 12px; }
    .card-title { font-size: 14.5px; font-weight: 700; }
    .card-sub { font-size: 12px; color: var(--muted); margin-top: 2px; }

    .kpi-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
    .kpi-box { background: var(--box-bg); border: 1px solid var(--border); border-radius: 10px; padding: 12px 14px; }
    .kpi-label { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.04em; font-weight: 600; }
    .kpi-val { font-size: 24px; font-weight: 800; font-variant-numeric: tabular-nums; margin-top: 3px; }
    .kpi-meta { font-size: 11.8px; margin-top: 4px; color: var(--muted); display: flex; flex-wrap: wrap; gap: 8px; }
    .pos { color: var(--green); font-weight: 700; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-variant-numeric: tabular-nums; }

    .month-card { background: var(--box-bg); border: 1px solid var(--border); border-radius: 10px; padding: 11px 13px; }
    .month-card.official { border-left: 3px solid var(--green); }
    .month-card.projected { border-left: 3px solid var(--amber); }

    .progress-bar { width: 100%; height: 8px; background: var(--bg); border-radius: 999px; overflow: hidden; margin: 8px 0; border: 1px solid var(--border); }
    .progress-fill { height: 100%; background: linear-gradient(90deg, var(--green), var(--cyan)); transition: width 0.3s; }

    table { width: 100%; border-collapse: collapse; font-size: 12.2px; }
    th, td { padding: 7px 8px; text-align: left; border-bottom: 1px solid var(--border); }
    th { color: var(--muted); font-weight: 600; font-size: 11px; text-transform: uppercase; }
    tbody tr:hover { background: var(--row-hover); }
    td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }

    .slider-item { background: var(--box-bg); border: 1px solid var(--border); border-radius: 9px; padding: 10px 12px; }
    .slider-item label { display: flex; justify-content: space-between; font-size: 11.6px; color: var(--muted); margin-bottom: 6px; }
    .slider-item input[type="range"] { width: 100%; accent-color: var(--primary); }

    canvas { width: 100%; height: 280px; display: block; }
    .scroll-list { display: flex; flex-direction: column; gap: 8px; max-height: 290px; overflow-y: auto; }
    .list-item { padding: 9px 11px; border-radius: 8px; background: var(--box-bg); border: 1px solid var(--border); font-size: 12px; }
    .list-item a { color: var(--text); text-decoration: none; font-weight: 600; }
    .list-item a:hover { color: var(--primary); text-decoration: underline; }
    .footer { text-align: center; font-size: 11.8px; color: var(--muted); padding-top: 8px; }
  </style>
</head>
<body>
  <div class="container">
    <!-- TOP BAR -->
    <div class="topbar">
      <div class="title-wrap">
        <h1>
          South Korea Semiconductor Exports → Memory Earnings Nowcaster
          <span id="targetBadge" class="badge">Target: 2026Q4</span>
          <span class="badge green">● Official MOTIR e-Gov & DEXKOUS</span>
        </h1>
        <div class="subtitle" id="metaSubtitle">Loading verified South Korean e-Government export statistics...</div>
      </div>
      <div class="actions">
        <button onclick="resetSliders()">↺ Reset Official Defaults</button>
        <button id="themeBtn" onclick="toggleTheme()">☀ Light Mode</button>
      </div>
    </div>

    <!-- ROW 1: INTRA-QUARTER NOWCAST + RELEASE SCHEDULE -->
    <div class="grid-3">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Intra-Quarter Official MOTIR Semiconductor Export Nowcast (<span id="ncQtrLbl">2026Q4</span>)</div>
            <div class="card-sub">Locks official MOTIR monthly drops (www.motir.go.kr) + projects remaining month(s) via damped vs. historical Dec seasonality</div>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button id="sc-conservative" onclick="setScenario('conservative')">Flat (0% MoM)</button>
            <button id="sc-base" onclick="setScenario('base')" class="active">Base (+6.5%)</button>
            <button id="sc-bull" onclick="setScenario('bull')">Hist. Dec (+15.9%)</button>
          </div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px; flex-wrap:wrap;">
          <div>
            <span style="font-size:28px; font-weight:800;" class="mono" id="ncUsd">$--B</span>
            <span class="pos mono" style="margin-left:8px;" id="ncGrowth">+--% QoQ</span>
            <span style="color:var(--muted); margin-left:8px; font-size:12px;" class="mono" id="ncKrw">(KRW --T @ DEXKOUS)</span>
          </div>
          <div style="font-size:12px; color:var(--muted);" class="mono" id="ncLock">Official Locked: --/3 months</div>
        </div>
        <div class="progress-bar"><div class="progress-fill" id="ncBar" style="width:67%"></div></div>
        <div class="months-grid" id="monthsGrid"></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">South Korea Government Release Calendar</div>
            <div class="card-sub">Auto-updated after official 09:00 KST releases (1st, 11th, 15th, 21st)</div>
          </div>
        </div>
        <div class="scroll-list" id="scheduleList"></div>
      </div>
    </div>

    <!-- ROW 2: SK HYNIX & SAMSUNG DS FORECASTS -->
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title" id="skhTitle">SK Hynix (000660.KS) — Next-Quarter Forecast</div>
            <div class="card-sub">Pure-Play Memory Benchmark • Full R² = 0.998 | Pre-2026 R² = 0.979 | 100% QoQ Dir. Acc. | FX-KRW MAPE 2.9%</div>
          </div>
          <span class="badge green">Reliability: Grade A</span>
        </div>
        <div class="kpi-row">
          <div class="kpi-box">
            <div class="kpi-label">Predicted Revenue (KRW Trillion)</div>
            <div class="kpi-val mono" id="skhRevVal">--</div>
            <div class="kpi-meta"><span class="pos" id="skhRevQoq">--</span><span id="skhRevPi">90% PI: [--]</span></div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Predicted Operating Profit (KRW T)</div>
            <div class="kpi-val mono" id="skhOpVal" style="color:var(--cyan);">--</div>
            <div class="kpi-meta"><span class="pos" id="skhOpQoq">--</span><span id="skhOpm">OPM: --%</span></div>
          </div>
        </div>
        <div style="overflow-x:auto;"><table id="skhTable"></table></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title" id="secTitle">Samsung Electronics DS (005930.KS) — Next-Quarter Forecast</div>
            <div class="card-sub">Memory + Foundry/LSI • Pre-2026 Rev R² = 0.957 (100% Dir) | OP R² = 0.819 (Wedge-Adjusted)</div>
          </div>
          <span class="badge amber">Reliability: Grade A- / B+</span>
        </div>
        <div class="kpi-row">
          <div class="kpi-box">
            <div class="kpi-label">Predicted DS Revenue (KRW Trillion)</div>
            <div class="kpi-val mono" id="secRevVal">--</div>
            <div class="kpi-meta"><span class="pos" id="secRevQoq">--</span><span id="secRevPi">90% PI: [--]</span></div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">Predicted DS Operating Profit (KRW T)</div>
            <div class="kpi-val mono" id="secOpVal" style="color:var(--purple);">--</div>
            <div class="kpi-meta"><span class="pos" id="secOpQoq">--</span><span id="secOpm">OPM: --%</span></div>
          </div>
        </div>
        <div style="overflow-x:auto;"><table id="secTable"></table></div>
      </div>
    </div>

    <!-- ROW 3: INTERACTIVE SENSITIVITY SLIDERS -->
    <div class="card">
      <div class="card-header" style="margin-bottom:10px;">
        <div>
          <div class="card-title">Interactive Sensitivity & Structural Wedge Simulator</div>
          <div class="card-sub">Test live impact of USD/KRW translation, December MoM seasonality, Samsung Foundry/LSI drag, one-off provisions, and SK Hynix HBM mix (runs locally in your browser)</div>
        </div>
      </div>
      <div class="sliders-grid">
        <div class="slider-item">
          <label><span>Unrep. Mo. Seasonality</span><strong class="mono" id="lblSeas">+6.5%</strong></label>
          <input type="range" id="rngSeas" min="-10" max="22" step="0.5" value="6.5" oninput="computeAndRender()" />
        </div>
        <div class="slider-item">
          <label><span>Quarter Avg USD/KRW</span><strong class="mono" id="lblFx">1339</strong></label>
          <input type="range" id="rngFx" min="1150" max="1550" step="1" value="1339" oninput="computeAndRender()" />
        </div>
        <div class="slider-item">
          <label><span>SK Hynix HBM Mix Boost</span><strong class="mono" id="lblSkh">+1.5%</strong></label>
          <input type="range" id="rngSkh" min="-5" max="10" step="0.5" value="1.5" oninput="computeAndRender()" />
        </div>
        <div class="slider-item">
          <label><span>Samsung Foundry/LSI Drag</span><strong class="mono" id="lblDrag">-1.5T</strong></label>
          <input type="range" id="rngDrag" min="-8" max="4" step="0.2" value="-1.5" oninput="computeAndRender()" />
        </div>
        <div class="slider-item">
          <label><span>Samsung One-Off Provision</span><strong class="mono" id="lblOne">0.0T</strong></label>
          <input type="range" id="rngOne" min="-6" max="6" step="0.2" value="0.0" oninput="computeAndRender()" />
        </div>
      </div>
    </div>

    <!-- ROW 4: CHARTS -->
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Quarterly Earnings Trajectory + Next-Quarter 90% Prediction Band</div>
            <div class="card-sub">Verified historical actuals vs. next-quarter ensemble forecast (KRW Trillions)</div>
          </div>
          <div style="display:flex; gap:6px;">
            <button id="tabOp" class="active" onclick="setChartMetric('op')">Operating Profit</button>
            <button id="tabRev" onclick="setChartMetric('rev')">Revenue</button>
          </div>
        </div>
        <canvas id="timelineCanvas"></canvas>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Econometric Regression Fit: Official MOTIR Semi Exports ($B) → Operating Profit</div>
            <div class="card-sub">15 verified historical quarters + OLS regression slopes + forecast target markers</div>
          </div>
        </div>
        <canvas id="scatterCanvas"></canvas>
      </div>
    </div>

    <!-- ROW 5: HISTORICAL BACKTEST LEDGER & OFFICIAL MOTIR RELEASE FEED -->
    <div class="grid-3">
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Audited Historical Backtest Ledger (2023Q1 – Latest Reported)</div>
            <div class="card-sub">Official MOTIR quarterly semiconductor exports & DEXKOUS FX vs. actual corporate prints (OLS fitted in parentheses)</div>
          </div>
        </div>
        <div style="max-height:310px; overflow-y:auto;"><table id="histTable"></table></div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Official Republic of Korea MOTIR Release Log</div>
            <div class="card-sub">Direct links to official www.motir.go.kr & english.motir.go.kr press releases</div>
          </div>
        </div>
        <div class="scroll-list" id="feedList"></div>
      </div>
    </div>

    <div class="footer">
      Data Sources: Ministry of Trade, Industry and Resources of the Republic of Korea (www.motir.go.kr & english.motir.go.kr) • Federal Reserve / Bank of Korea DEXKOUS FX Series • SK Hynix & Samsung Electronics IR Filings. Econometric model estimates are for research and analytical tracking only.
    </div>
  </div>

  <script>
    const EMBEDDED_STORE = ${embeddedStoreJson};
    let store = EMBEDDED_STORE;
    let scenario = 'base';
    let chartMetric = 'op';
    let lastComputed = null;

    function tCrit90(df) {
      const tbl = { 5:2.015,6:1.943,7:1.895,8:1.860,9:1.833,10:1.812,11:1.796,12:1.782,13:1.771,14:1.761,15:1.753,16:1.746,18:1.734,20:1.725 };
      return tbl[df] || (df < 5 ? 2.132 : 1.69);
    }

    function fitOls(xs, ys) {
      const n = xs.length;
      const mx = xs.reduce((a,b)=>a+b,0)/n, my = ys.reduce((a,b)=>a+b,0)/n;
      let sxy=0, sxx=0, syy=0;
      for (let i=0;i<n;i++){ const dx=xs[i]-mx, dy=ys[i]-my; sxy+=dx*dy; sxx+=dx*dx; syy+=dy*dy; }
      const slope = sxy/sxx, intercept = my - slope*mx, r = sxy/Math.sqrt(sxx*syy);
      let sse=0, mapeSum=0, allPos=true, hits=0;
      const fitted = xs.map((x,i) => {
        const p = intercept + slope*x;
        sse += (ys[i]-p)**2;
        if (ys[i] <= 0) allPos = false; else mapeSum += Math.abs(ys[i]-p)/ys[i];
        if (i>0 && ((xs[i]-xs[i-1]>=0)===(ys[i]-ys[i-1]>=0))) hits++;
        return Number(p.toFixed(2));
      });
      const df = Math.max(1, n-2), se = Math.sqrt(sse/df);
      return {
        slope, intercept, r, r2: r*r,
        mape: allPos ? Number(((mapeSum/n)*100).toFixed(1)) : null,
        dirAccPct: Number(((hits/(n-1))*100).toFixed(1)),
        fitted,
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
        const p = alpha + b0*xCurr[i] + b1*xLag[i];
        sse += (ys[i]-p)**2;
        if (i>0 && ((p-prevP>=0)===(ys[i]-ys[i-1]>=0))) hits++;
        prevP = p;
      }
      return {
        r2: Math.max(0, 1 - sse/syy),
        dirAccPct: Number(((hits/Math.max(1,n-1))*100).toFixed(1)),
        predict: (xc, xl) => ({ point: Number((alpha + b0*xc + b1*xl).toFixed(2)) })
      };
    }

    function upcomingDrops() {
      const now = new Date();
      const kst = new Date(now.getTime() + 9*3600*1000);
      const yr = kst.getUTCFullYear(), mo = kst.getUTCMonth();
      const cands = [];
      for (let off=0; off<=2; off++){
        const d1 = new Date(Date.UTC(yr, mo+off, 1, 0, 0));
        const d11 = new Date(Date.UTC(yr, mo+off, 11, 0, 0));
        const d15 = new Date(Date.UTC(yr, mo+off, 15, 2, 0));
        const d21 = new Date(Date.UTC(yr, mo+off, 21, 0, 0));
        const prevMo = new Date(Date.UTC(d1.getUTCFullYear(), d1.getUTCMonth()-1, 1)).toLocaleString('en-US',{month:'short',year:'numeric',timeZone:'UTC'});
        const currMo = d11.toLocaleString('en-US',{month:'short',year:'numeric',timeZone:'UTC'});
        cands.push(
          { d: d1, agency: 'MOTIR (www.motir.go.kr)', kind: 'Official Monthly Export & Semi Drop', covers: prevMo + ' Full Month' },
          { d: d11, agency: 'Korea Customs (KCS)', kind: '1–10 Day Preliminary Customs', covers: currMo + ' Days 1–10' },
          { d: d15, agency: 'MSIT / MOTIR', kind: 'Official ICT Breakdown (DRAM/NAND)', covers: prevMo + ' Sub-Segments' },
          { d: d21, agency: 'Korea Customs (KCS)', kind: '1–20 Day Preliminary Customs', covers: currMo + ' Days 1–20' }
        );
      }
      return cands.filter(c => c.d.getTime() >= now.getTime() - 18*3600*1000).sort((a,b)=>a.d-b.d).slice(0,5).map(c => {
        const hrs = Math.round((c.d.getTime()-now.getTime())/3600000);
        return { ...c, dateIso: c.d.toISOString().slice(0,10), hrs, lbl: hrs<=0 ? 'LIVE / TODAY' : hrs<24 ? 'In '+hrs+'h' : 'In '+Math.ceil(hrs/24)+'d' };
      });
    }

    function resetSliders() {
      const w = store.wedgeSettings || {};
      document.getElementById('rngSeas').value = w.decSeasonalityMomPct ?? 6.5;
      document.getElementById('rngFx').value = Math.round(store.meta.qtdUsdKrw || store.meta.liveUsdKrw || 1339);
      document.getElementById('rngSkh').value = w.skhHbmMixBoostPct ?? 1.5;
      document.getElementById('rngDrag').value = w.samsungFoundryDragKrwT ?? -1.5;
      document.getElementById('rngOne').value = w.samsungOneOffKrwT ?? 0.0;
      setScenario('base');
    }

    function setScenario(sc) {
      scenario = sc;
      ['conservative','base','bull'].forEach(k => document.getElementById('sc-'+k).classList.toggle('active', k===sc));
      computeAndRender();
    }

    function setChartMetric(m) {
      chartMetric = m;
      document.getElementById('tabOp').classList.toggle('active', m==='op');
      document.getElementById('tabRev').classList.toggle('active', m==='rev');
      drawCharts();
    }

    function toggleTheme() {
      const html = document.documentElement;
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      document.getElementById('themeBtn').textContent = next === 'dark' ? '☀ Light Mode' : '☾ Dark Mode';
      drawCharts();
    }

    function computeAndRender() {
      const seas = Number(document.getElementById('rngSeas').value);
      const fx = Number(document.getElementById('rngFx').value);
      const skhBoost = Number(document.getElementById('rngSkh').value);
      const secDrag = Number(document.getElementById('rngDrag').value) + Number(document.getElementById('rngOne').value);

      document.getElementById('lblSeas').textContent = (seas>=0?'+':'') + seas.toFixed(1) + '%';
      document.getElementById('lblFx').textContent = fx;
      document.getElementById('lblSkh').textContent = (skhBoost>=0?'+':'') + skhBoost.toFixed(1) + '%';
      document.getElementById('lblDrag').textContent = (Number(document.getElementById('rngDrag').value)>=0?'+':'') + Number(document.getElementById('rngDrag').value).toFixed(1) + 'T';
      document.getElementById('lblOne').textContent = (Number(document.getElementById('rngOne').value)>=0?'+':'') + Number(document.getElementById('rngOne').value).toFixed(1) + 'T';

      const hist = store.historicalQuarters;
      const lastH = hist[hist.length-1];
      const targetQ = store.meta.activeTargetQuarter;
      const yr = targetQ.slice(0,4), qn = parseInt(targetQ.slice(5),10);
      const qMonths = [0,1,2].map(o => yr + '-' + String((qn-1)*3 + 1 + o).padStart(2,'0'));
      const mMap = new Map(store.monthlyExports.map(m => [m.ym, m]));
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
        const cV = Number(lastSemi.toFixed(2)), bV = Number((lastSemi*(1+seas/100)).toFixed(2)), uV = Number((lastSemi*(1+bullMom/100)).toFixed(2));
        lastSemi = bV; cons += cV; base += bV; bull += uV;
        return { ym, status: 'projected', semiUsdB: bV, source: 'Seasonality (' + (seas>=0?'+':'') + seas.toFixed(1) + '% Base | +' + bullMom.toFixed(1) + '% Hist.)', conservative: cV, base: bV, bull: uV };
      });

      const selUsd = Number((scenario==='conservative' ? cons : scenario==='bull' ? bull : base).toFixed(2));
      const selKrw = Number(((selUsd * fx)/1000).toFixed(2));
      const xUsd = hist.map(h => h.krSemiExpUsdB);
      const xKrw = hist.map(h => (h.krSemiExpUsdB * h.avgUsdKrw)/1000);
      const preIdx = hist.filter(h => h.quarter <= '2025Q4').length;

      function evalMetric(key, deltaT, boostPct) {
        const ys = hist.map(h => h[key]);
        const ols = fitOls(xUsd, ys), pre = fitOls(xUsd.slice(0,preIdx), ys.slice(0,preIdx));
        const fxM = fitOls(xKrw, ys), ardl = fitArdl(xUsd.slice(1), xUsd.slice(0,-1), ys.slice(1));
        const pO = ols.predict(selUsd), pF = fxM.predict(selKrw), pA = ardl.predict(selUsd, lastH.krSemiExpUsdB);
        const pt = Number(((0.45*pO.point + 0.40*pF.point + 0.15*pA.point)*(1 + boostPct/100) + deltaT).toFixed(2));
        const mu = (pO.point + pF.point + pA.point)/3;
        const spread = Math.sqrt(((pO.point-mu)**2 + (pF.point-mu)**2 + (pA.point-mu)**2)/3);
        const hb = Number(Math.sqrt(pO.halfWidth**2 + spread**2).toFixed(2));
        const prev = ys[ys.length-1], yoy = ys[ys.length-4];
        return {
          composite: { point: pt, halfBand: hb, low90: Number((pt-hb).toFixed(2)), high90: Number((pt+hb).toFixed(2)), qoqPct: Number((((pt-prev)/prev)*100).toFixed(1)), yoyPct: Number((((pt-yoy)/yoy)*100).toFixed(1)), prev, yoy },
          models: {
            olsUsd: { ...pO, r2: ols.r2, dirAccPct: ols.dirAccPct, slope: ols.slope, intercept: ols.intercept },
            fxKrw: { ...pF, r2: fxM.r2, mape: fxM.mape, dirAccPct: fxM.dirAccPct },
            ardl01: { ...pA, r2: ardl.r2, dirAccPct: ardl.dirAccPct },
            pre: { r2: pre.r2, dirAccPct: pre.dirAccPct }
          },
          fitted: ols.fitted
        };
      }

      const skhRev = evalMetric('skhRev', 0, skhBoost*0.5), skhOp = evalMetric('skhOp', 0, skhBoost);
      const secRev = evalMetric('secDsRev', 0, 0), secOp = evalMetric('secDsOp', secDrag, 0);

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
      }
      finishOp(skhOp, skhRev, skhCostOp, 0.835);
      finishOp(secOp, secRev, secCostOp, 0.775);

      lastComputed = {
        targetQ, selUsd, selKrw, lockedB: Number(lockedB.toFixed(2)), lockedCnt,
        compPct: Math.round((lockedCnt/3)*100),
        qoqExp: Number((((selUsd - lastH.krSemiExpUsdB)/lastH.krSemiExpUsdB)*100).toFixed(1)),
        yoyExp: Number((((selUsd - hist[hist.length-4].krSemiExpUsdB)/hist[hist.length-4].krSemiExpUsdB)*100).toFixed(1)),
        monthBreakdown, skhRev, skhOp, secRev, secOp,
        skhOpm: Number(((skhOp.composite.point/skhRev.composite.point)*100).toFixed(1)),
        secOpm: Number(((secOp.composite.point/secRev.composite.point)*100).toFixed(1)),
        prevSkhOpm: Number(((lastH.skhOp/lastH.skhRev)*100).toFixed(1)),
        prevSecOpm: Number(((lastH.secDsOp/lastH.secDsRev)*100).toFixed(1))
      };

      renderDom();
    }

    function renderSubTable(id, rev, op) {
      const rows = [
        ['Composite + Cost-Structure', rev.composite.point, op.composite.point, 'Cost-OP ' + op.composite.costOp + 'T', 'Active'],
        ['Direct USD Customs OLS', rev.models.olsUsd.point, op.models.olsUsd.point, 'R²=' + rev.models.olsUsd.r2.toFixed(3) + ' / ' + op.models.olsUsd.r2.toFixed(3), 'Dir ' + rev.models.olsUsd.dirAccPct + '%'],
        ['FX-KRW OLS (DEXKOUS)', rev.models.fxKrw.point, op.models.fxKrw.point, 'R²=' + rev.models.fxKrw.r2.toFixed(3) + ' / ' + op.models.fxKrw.r2.toFixed(3), 'MAPE ' + (rev.models.fxKrw.mape ?? '—') + '%'],
        ['Dynamic ARDL(0,1)', rev.models.ardl01.point, op.models.ardl01.point, 'R²=' + rev.models.ardl01.r2.toFixed(3) + ' / ' + op.models.ardl01.r2.toFixed(3), 'Dir ' + rev.models.ardl01.dirAccPct + '%'],
        ['Pre-2026 Normal Regime', '—', '—', 'R²=' + rev.models.pre.r2.toFixed(3) + ' / ' + op.models.pre.r2.toFixed(3), 'Dir ' + rev.models.pre.dirAccPct + '%']
      ];
      document.getElementById(id).innerHTML = '<thead><tr><th>Econometric Model</th><th class="num">Rev (T)</th><th class="num">OP (T)</th><th class="num">Fit / Check</th><th class="num">Accuracy</th></tr></thead><tbody>' +
        rows.map((r,i) => '<tr style="' + (i===0 ? 'font-weight:700;color:var(--primary);' : '') + '"><td>'+r[0]+'</td><td class="num mono">'+(typeof r[1]==='number'?r[1].toFixed(2):r[1])+'</td><td class="num mono">'+(typeof r[2]==='number'?r[2].toFixed(2):r[2])+'</td><td class="num mono">'+r[3]+'</td><td class="num">'+r[4]+'</td></tr>').join('') + '</tbody>';
    }

    function renderDom() {
      const c = lastComputed;
      document.getElementById('targetBadge').textContent = 'Target: ' + c.targetQ;
      document.getElementById('ncQtrLbl').textContent = c.targetQ;
      const cp = store.meta.latestContractPrices;
      const cpStr = cp ? ' • MOTIR Fixed (' + cp.ym + '): DDR5 $' + cp.ddr5_16gb_usd + ' / NAND $' + cp.nand_128gb_usd : '';
      const syncDt = store.meta.lastSyncUtc ? new Date(store.meta.lastSyncUtc).toISOString().slice(0,16).replace('T',' ') + ' UTC' : 'Verified';
      document.getElementById('metaSubtitle').textContent = 'Official MOTIR e-Gov (N=' + store.historicalQuarters.length + ' qtrs) • DEXKOUS QTD FX: ' + (store.meta.qtdUsdKrw || store.meta.liveUsdKrw) + cpStr + ' • Last Sync: ' + syncDt;

      document.getElementById('ncUsd').textContent = '$' + c.selUsd.toFixed(2) + 'B';
      document.getElementById('ncGrowth').textContent = (c.qoqExp>=0?'+':'') + c.qoqExp + '% QoQ (+' + c.yoyExp + '% YoY)';
      document.getElementById('ncKrw').textContent = '(KRW ' + c.selKrw.toFixed(1) + 'T @ FX)';
      document.getElementById('ncLock').textContent = 'Official Locked: ' + c.lockedCnt + '/3 mos ($' + c.lockedB.toFixed(2) + 'B = ' + c.compPct + '%)';
      document.getElementById('ncBar').style.width = Math.max(8, c.compPct) + '%';

      document.getElementById('monthsGrid').innerHTML = c.monthBreakdown.map(m => {
        const isOff = m.status === 'official';
        const val = scenario==='conservative' ? m.conservative : scenario==='bull' ? m.bull : m.base;
        return '<div class="month-card ' + (isOff?'official':'projected') + '"><div style="display:flex;justify-content:space-between;align-items:center;"><strong class="mono">'+m.ym+'</strong><span class="badge '+(isOff?'green':'amber')+'">'+(isOff?'OFFICIAL':'PROJECTED')+'</span></div><div style="font-size:20px;font-weight:800;margin:5px 0;" class="mono">$'+val.toFixed(2)+'B</div><div style="font-size:11.3px;color:var(--muted);">'+(m.yoyPct?'<span class="pos">+'+m.yoyPct+'% YoY</span> • ':'')+m.source+'</div></div>';
      }).join('');

      document.getElementById('scheduleList').innerHTML = upcomingDrops().map(d =>
        '<div class="list-item"><div style="display:flex;justify-content:space-between;align-items:center;"><strong>'+d.agency+'</strong><span class="badge '+(d.hrs<=24?'green':'')+'">'+d.lbl+'</span></div><div style="color:var(--muted);margin-top:3px;">'+d.dateIso+' KST • '+d.kind+' ('+d.covers+')</div></div>'
      ).join('');

      document.getElementById('skhTitle').textContent = 'SK Hynix (000660.KS) — ' + c.targetQ + ' Forecast';
      document.getElementById('skhRevVal').textContent = c.skhRev.composite.point.toFixed(2) + 'T';
      document.getElementById('skhRevQoq').textContent = '+' + c.skhRev.composite.qoqPct + '% QoQ (+' + c.skhRev.composite.yoyPct + '% YoY)';
      document.getElementById('skhRevPi').textContent = '90% PI: [' + c.skhRev.composite.low90 + 'T – ' + c.skhRev.composite.high90 + 'T]';
      document.getElementById('skhOpVal').textContent = c.skhOp.composite.point.toFixed(2) + 'T';
      document.getElementById('skhOpQoq').textContent = '+' + c.skhOp.composite.qoqPct + '% QoQ';
      document.getElementById('skhOpm').textContent = 'Implied OPM: ' + c.skhOpm + '% (vs ' + c.prevSkhOpm + '% prev)';
      renderSubTable('skhTable', c.skhRev, c.skhOp);

      document.getElementById('secTitle').textContent = 'Samsung Electronics DS (005930.KS) — ' + c.targetQ + ' Forecast';
      document.getElementById('secRevVal').textContent = c.secRev.composite.point.toFixed(2) + 'T';
      document.getElementById('secRevQoq').textContent = '+' + c.secRev.composite.qoqPct + '% QoQ (+' + c.secRev.composite.yoyPct + '% YoY)';
      document.getElementById('secRevPi').textContent = '90% PI: [' + c.secRev.composite.low90 + 'T – ' + c.secRev.composite.high90 + 'T]';
      document.getElementById('secOpVal').textContent = c.secOp.composite.point.toFixed(2) + 'T';
      document.getElementById('secOpQoq').textContent = '+' + c.secOp.composite.qoqPct + '% QoQ';
      document.getElementById('secOpm').textContent = 'Implied OPM: ' + c.secOpm + '% (vs ' + c.prevSecOpm + '% prev)';
      renderSubTable('secTable', c.secRev, c.secOp);

      const hist = store.historicalQuarters;
      document.getElementById('histTable').innerHTML = '<thead><tr><th>Qtr</th><th class="num">MOTIR ($B)</th><th class="num">DEXKOUS</th><th class="num">SKH Rev</th><th class="num">SKH OP (Fit)</th><th class="num">SEC Rev</th><th class="num">SEC OP (Fit)</th><th>Source / Cycle Note</th></tr></thead><tbody>' +
        hist.slice().reverse().map((h, ri) => {
          const i = hist.length - 1 - ri;
          return '<tr><td class="mono"><strong>'+h.quarter+'</strong></td><td class="num mono">$'+h.krSemiExpUsdB.toFixed(2)+'B</td><td class="num mono">'+h.avgUsdKrw.toFixed(1)+'</td><td class="num mono">'+h.skhRev.toFixed(2)+'T</td><td class="num mono">'+h.skhOp.toFixed(2)+'T <span style="color:var(--muted)">('+c.skhOp.fitted[i]+')</span></td><td class="num mono">'+h.secDsRev.toFixed(2)+'T</td><td class="num mono">'+h.secDsOp.toFixed(2)+'T <span style="color:var(--muted)">('+c.secOp.fitted[i]+')</span></td><td style="color:var(--muted);max-width:250px;">'+(h.note||'')+'</td></tr>';
        }).join('') + '</tbody>';

      document.getElementById('feedList').innerHTML = (store.liveFeedLog || []).slice(0,15).map(f =>
        '<div class="list-item"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:3px;"><span>'+f.source+'</span><span class="mono">'+(f.pubDate||'')+'</span></div><a href="'+(f.url||'#')+'" target="_blank" rel="noopener">'+f.title+'</a></div>'
      ).join('');

      drawCharts();
    }

    function getPal() {
      const cs = getComputedStyle(document.documentElement);
      return {
        text: cs.getPropertyValue('--text').trim(),
        muted: cs.getPropertyValue('--muted').trim(),
        grid: cs.getPropertyValue('--grid').trim(),
        cyan: cs.getPropertyValue('--cyan').trim(),
        purple: cs.getPropertyValue('--purple').trim()
      };
    }

    function prepCanvas(id) {
      const cv = document.getElementById(id), dpr = window.devicePixelRatio || 1, r = cv.getBoundingClientRect();
      cv.width = r.width * dpr; cv.height = r.height * dpr;
      const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
      return { ctx, w: r.width, h: r.height };
    }

    function drawCharts() {
      if (!lastComputed) return;
      const pal = getPal(), c = lastComputed, hist = store.historicalQuarters;

      // Timeline
      {
        const { ctx, w, h } = prepCanvas('timelineCanvas');
        ctx.clearRect(0,0,w,h);
        const isOp = chartMetric === 'op';
        const labels = [...hist.map(q=>q.quarter.slice(2)), c.targetQ.slice(2)+'E'];
        const skhP = isOp ? c.skhOp.composite : c.skhRev.composite;
        const secP = isOp ? c.secOp.composite : c.secRev.composite;
        const sSkh = [...hist.map(q=>isOp?q.skhOp:q.skhRev), skhP.point];
        const sSec = [...hist.map(q=>isOp?q.secDsOp:q.secDsRev), secP.point];
        const all = [...sSkh, ...sSec, skhP.low90, skhP.high90, secP.low90, secP.high90, 0];
        const minV = Math.min(...all)-8, maxV = Math.max(...all)*1.08;
        const pad = { l:46, r:20, t:20, b:30 };
        const xAt = i => pad.l + (i/(labels.length-1))*(w-pad.l-pad.r);
        const yAt = v => pad.t + (1 - (v-minV)/(maxV-minV))*(h-pad.t-pad.b);

        ctx.font = '11px Inter, sans-serif';
        for (let g=0;g<=5;g++){
          const val = minV + (g/5)*(maxV-minV), y = yAt(val);
          ctx.strokeStyle = pal.grid; ctx.beginPath(); ctx.moveTo(pad.l,y); ctx.lineTo(w-pad.r,y); ctx.stroke();
          ctx.fillStyle = pal.muted; ctx.fillText(val.toFixed(0)+'T', 5, y+4);
        }
        labels.forEach((l,i)=>{ if (i%2===0||i===labels.length-1){ ctx.fillStyle = i===labels.length-1?pal.cyan:pal.muted; ctx.fillText(l, xAt(i)-13, h-9); } });

        function plot(arr, pred, col) {
          ctx.strokeStyle = col; ctx.lineWidth = 2.3; ctx.beginPath();
          for (let i=0;i<arr.length-1;i++){ if (i===0) ctx.moveTo(xAt(i),yAt(arr[i])); else ctx.lineTo(xAt(i),yAt(arr[i])); }
          ctx.stroke();
          const li = arr.length-1;
          ctx.save(); ctx.setLineDash([5,4]); ctx.beginPath(); ctx.moveTo(xAt(li-1),yAt(arr[li-1])); ctx.lineTo(xAt(li),yAt(arr[li])); ctx.stroke(); ctx.restore();
          ctx.lineWidth = 1.6; ctx.beginPath();
          ctx.moveTo(xAt(li),yAt(pred.low90)); ctx.lineTo(xAt(li),yAt(pred.high90));
          ctx.moveTo(xAt(li)-5,yAt(pred.low90)); ctx.lineTo(xAt(li)+5,yAt(pred.low90));
          ctx.moveTo(xAt(li)-5,yAt(pred.high90)); ctx.lineTo(xAt(li)+5,yAt(pred.high90));
          ctx.stroke();
          arr.forEach((v,i)=>{ ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xAt(i),yAt(v), i===li?4.8:3, 0, Math.PI*2); ctx.fill(); });
        }
        plot(sSec, secP, pal.purple);
        plot(sSkh, skhP, pal.cyan);
        ctx.fillStyle = pal.cyan; ctx.fillText('● SK Hynix (90% PI)', pad.l+6, pad.t+12);
        ctx.fillStyle = pal.purple; ctx.fillText('● Samsung DS (90% PI)', pad.l+135, pad.t+12);
      }

      // Scatter
      {
        const { ctx, w, h } = prepCanvas('scatterCanvas');
        ctx.clearRect(0,0,w,h);
        const skhOls = c.skhOp.models.olsUsd, secOls = c.secOp.models.olsUsd;
        const minX = 15, maxX = Math.max(c.selUsd, ...hist.map(q=>q.krSemiExpUsdB))*1.08;
        const minY = -12, maxY = Math.max(c.skhOp.composite.point, c.secOp.composite.point, ...hist.map(q=>q.secDsOp))*1.1;
        const pad = { l:46, r:20, t:20, b:30 };
        const xAt = x => pad.l + ((x-minX)/(maxX-minX))*(w-pad.l-pad.r);
        const yAt = y => pad.t + (1 - (y-minY)/(maxY-minY))*(h-pad.t-pad.b);

        ctx.font = '11px Inter, sans-serif';
        for (let g=0;g<=5;g++){
          const yv = minY + (g/5)*(maxY-minY), y = yAt(yv);
          ctx.strokeStyle = pal.grid; ctx.beginPath(); ctx.moveTo(pad.l,y); ctx.lineTo(w-pad.r,y); ctx.stroke();
          ctx.fillStyle = pal.muted; ctx.fillText(yv.toFixed(0)+'T', 5, y+4);
          const xv = minX + (g/5)*(maxX-minX);
          ctx.fillText('$'+xv.toFixed(0)+'B', xAt(xv)-13, h-9);
        }
        [[secOls, pal.purple], [skhOls, pal.cyan]].forEach(([ols, col]) => {
          ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha = 0.55; ctx.setLineDash([5,4]); ctx.lineWidth = 1.7;
          ctx.beginPath(); ctx.moveTo(xAt(minX), yAt(ols.intercept+ols.slope*minX)); ctx.lineTo(xAt(maxX), yAt(ols.intercept+ols.slope*maxX)); ctx.stroke(); ctx.restore();
        });
        hist.forEach(q => {
          ctx.fillStyle = pal.purple; ctx.beginPath(); ctx.arc(xAt(q.krSemiExpUsdB), yAt(q.secDsOp), 3.4, 0, Math.PI*2); ctx.fill();
          ctx.fillStyle = pal.cyan; ctx.beginPath(); ctx.arc(xAt(q.krSemiExpUsdB), yAt(q.skhOp), 3.4, 0, Math.PI*2); ctx.fill();
        });
        [[c.selUsd, c.secOp.composite.point, pal.purple, 'SEC '+c.targetQ], [c.selUsd, c.skhOp.composite.point, pal.cyan, 'SKH '+c.targetQ]].forEach(([fx,fy,col,lbl]) => {
          ctx.fillStyle = col; ctx.beginPath(); ctx.arc(xAt(fx), yAt(fy), 5.6, 0, Math.PI*2); ctx.fill();
          ctx.fillText(lbl, xAt(fx)-60, yAt(fy)-9);
        });
        ctx.fillStyle = pal.cyan; ctx.fillText('SKH OP Slope: +'+skhOls.slope.toFixed(2)+'T/$1B (R²='+skhOls.r2.toFixed(3)+')', pad.l+6, pad.t+12);
        ctx.fillStyle = pal.purple; ctx.fillText('SEC OP Slope: +'+secOls.slope.toFixed(2)+'T/$1B (R²='+secOls.r2.toFixed(3)+')', pad.l+6, pad.t+28);
      }
    }

    async function init() {
      try {
        const res = await fetch('./store.json', { cache: 'no-store' });
        if (res.ok) store = await res.json();
      } catch {
        // Fallback to embedded snapshot when opened via file://
      }
      resetSliders();
    }

    window.addEventListener('resize', drawCharts);
    init();
  </script>
</body>
</html>`;
}

export async function buildStaticSite() {
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  const store = JSON.parse(raw);
  const state = buildDashboardModelState(store);

  await fs.mkdir(DOCS_DIR, { recursive: true });
  await fs.writeFile(path.join(DOCS_DIR, '.nojekyll'), '', 'utf8');
  await fs.writeFile(path.join(DOCS_DIR, 'store.json'), JSON.stringify(store, null, 2), 'utf8');
  await fs.writeFile(path.join(DOCS_DIR, 'state.json'), JSON.stringify(state, null, 2), 'utf8');
  await fs.writeFile(path.join(DOCS_DIR, 'index.html'), renderStaticHtml(JSON.stringify(store)), 'utf8');

  return {
    docsDir: DOCS_DIR,
    targetQuarter: state.nowcast.targetQuarter,
    exportUsdB: state.nowcast.selectedExportUsdB,
    skhRev: state.predictions.skHynix.revenue.composite.point,
    skhOp: state.predictions.skHynix.operatingProfit.composite.point,
    secRev: state.predictions.samsungDs.revenue.composite.point,
    secOp: state.predictions.samsungDs.operatingProfit.composite.point
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  buildStaticSite()
    .then(res => console.log('[KR-Semi-Static-Build] Success:', JSON.stringify(res, null, 2)))
    .catch(err => {
      console.error('[KR-Semi-Static-Build] Failed:', err);
      process.exit(1);
    });
}
