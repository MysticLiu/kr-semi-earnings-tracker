import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STORE_PATH, syncLiveExportData, ymToQuarter } from './sync-data.mjs';
import { buildDashboardModelState } from './model-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const PORT = Number(process.env.PORT || 3847);

async function readStore() {
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  return JSON.parse(raw);
}

async function writeStore(store) {
  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      return res.end();
    }

    const url = new URL(req.url, `http://localhost:${PORT}`);

    // 1. GET /api/state (supports query params for scenario / wedges simulation)
    if (req.method === 'GET' && url.pathname === '/api/state') {
      const store = await readStore();
      const overrides = {};
      for (const [k, v] of url.searchParams.entries()) {
        if (k === 'exportScenario') overrides[k] = v;
        else if (v !== '') overrides[k] = Number(v);
      }
      const state = buildDashboardModelState(store, overrides);
      return sendJson(res, 200, state);
    }

    // 2. POST /api/sync — Triggers live MOTIR + KCS + FX scrape right now
    if (req.method === 'POST' && url.pathname === '/api/sync') {
      const syncResult = await syncLiveExportData();
      const store = await readStore();
      const state = buildDashboardModelState(store);
      return sendJson(res, 200, { syncResult, state });
    }

    // 3. POST /api/wedges — Persist wedge calibration settings
    if (req.method === 'POST' && url.pathname === '/api/wedges') {
      const body = await readJsonBody(req);
      const store = await readStore();
      store.wedgeSettings = { ...store.wedgeSettings, ...body };
      await writeStore(store);
      return sendJson(res, 200, buildDashboardModelState(store));
    }

    // 4. POST /api/monthly-drop — Add or update an official monthly MOTIR semiconductor export print
    if (req.method === 'POST' && url.pathname === '/api/monthly-drop') {
      const body = await readJsonBody(req);
      if (!body.ym || !/^\d{4}-\d{2}$/.test(body.ym) || isNaN(Number(body.semiUsdB))) {
        return sendJson(res, 400, { error: 'Provide valid ym (YYYY-MM) and semiUsdB ($B).' });
      }
      const store = await readStore();
      const entry = {
        ym: body.ym,
        quarter: ymToQuarter(body.ym),
        semiUsdB: Number(body.semiUsdB),
        totalUsdB: body.totalUsdB ? Number(body.totalUsdB) : null,
        yoyPct: body.yoyPct !== undefined && body.yoyPct !== '' ? Number(body.yoyPct) : null,
        status: 'official',
        source: body.source || 'Manual MOTIR / KCS Drop Entry'
      };
      const idx = store.monthlyExports.findIndex(m => m.ym === entry.ym);
      if (idx >= 0) store.monthlyExports[idx] = entry;
      else store.monthlyExports.push(entry);
      store.monthlyExports.sort((a, b) => a.ym.localeCompare(b.ym));
      await writeStore(store);
      return sendJson(res, 200, buildDashboardModelState(store));
    }

    // 5. POST /api/log-earnings — Record completed quarterly earnings & auto-roll forward to next quarter!
    if (req.method === 'POST' && url.pathname === '/api/log-earnings') {
      const b = await readJsonBody(req);
      if (!b.quarter || !/^\d{4}Q[1-4]$/.test(b.quarter)) {
        return sendJson(res, 400, { error: 'Provide valid quarter (e.g. 2026Q4).' });
      }
      const store = await readStore();
      const qRow = {
        quarter: b.quarter,
        krSemiExpUsdB: Number(b.krSemiExpUsdB),
        avgUsdKrw: Number(b.avgUsdKrw || store.meta.liveUsdKrw || 1330),
        skhRev: Number(b.skhRev),
        skhOp: Number(b.skhOp),
        secDsRev: Number(b.secDsRev),
        secDsOp: Number(b.secDsOp),
        note: b.note || 'Logged actual corporate earnings release; models auto-recalibrated'
      };
      const idx = store.historicalQuarters.findIndex(q => q.quarter === qRow.quarter);
      if (idx >= 0) store.historicalQuarters[idx] = qRow;
      else store.historicalQuarters.push(qRow);
      store.historicalQuarters.sort((a, b) => a.quarter.localeCompare(b.quarter));

      // Advance activeTargetQuarter automatically to the next quarter!
      const lastQ = store.historicalQuarters[store.historicalQuarters.length - 1].quarter;
      const yr = parseInt(lastQ.slice(0, 4), 10);
      const qn = parseInt(lastQ.slice(5), 10);
      store.meta.activeTargetQuarter = qn === 4 ? `${yr + 1}Q1` : `${yr}Q${qn + 1}`;

      await writeStore(store);
      return sendJson(res, 200, buildDashboardModelState(store));
    }

    // Static file serving from /public
    let filePath = url.pathname === '/' ? path.join(PUBLIC_DIR, 'index.html') : path.join(PUBLIC_DIR, url.pathname);
    if (!filePath.startsWith(PUBLIC_DIR)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    const content = await fs.readFile(filePath);
    const ext = path.extname(filePath);
    const mime = ext === '.html' ? 'text/html; charset=utf-8'
      : ext === '.js' ? 'application/javascript; charset=utf-8'
      : ext === '.css' ? 'text/css; charset=utf-8'
      : 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': mime });
    res.end(content);
  } catch (err) {
    if (err.code === 'ENOENT') {
      res.writeHead(404);
      res.end('Not found');
    } else {
      sendJson(res, 500, { error: err.message });
    }
  }
});

server.listen(PORT, async () => {
  console.log(`[KR-Semi-Tracker] Live Dashboard Server running at http://localhost:${PORT}`);
  // Perform an automatic live MOTIR/KCS/FX sync on startup
  try {
    const res = await syncLiveExportData();
    console.log(`[KR-Semi-Tracker] Initial live sync complete: latest=${res.latestMonthly?.ym} ($${res.latestMonthly?.semiUsdB}B), FX=${res.liveUsdKrw}`);
  } catch (e) {
    console.warn('[KR-Semi-Tracker] Startup sync warning:', e.message);
  }

  // Evergreen background auto-poller (every 30 minutes)
  setInterval(async () => {
    try {
      await syncLiveExportData();
    } catch {
      // Ignore transient network hiccups
    }
  }, 30 * 60 * 1000);
});
