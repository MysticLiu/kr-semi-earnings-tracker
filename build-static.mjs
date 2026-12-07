import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { STORE_PATH } from './sync-data.mjs';
import { buildDashboardModelState } from './model-engine.mjs';
import { renderExportsForecastPage, renderCorrelationPage } from './ui-templates.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCS_DIR = path.join(__dirname, 'docs');
const PUBLIC_DIR = path.join(__dirname, 'public');

export async function buildStaticSite() {
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  const store = JSON.parse(raw);
  const state = buildDashboardModelState(store);
  const embeddedStoreJson = JSON.stringify(store);

  // 1. Write Public Static GitHub Pages Site (docs/)
  await fs.mkdir(DOCS_DIR, { recursive: true });
  await fs.writeFile(path.join(DOCS_DIR, '.nojekyll'), '', 'utf8');
  await fs.writeFile(path.join(DOCS_DIR, 'store.json'), JSON.stringify(store, null, 2), 'utf8');
  await fs.writeFile(path.join(DOCS_DIR, 'state.json'), JSON.stringify(state, null, 2), 'utf8');
  await fs.writeFile(path.join(DOCS_DIR, 'index.html'), renderExportsForecastPage(embeddedStoreJson, false), 'utf8');
  await fs.writeFile(path.join(DOCS_DIR, 'correlation.html'), renderCorrelationPage(embeddedStoreJson, false), 'utf8');

  // 2. Sync Exact Same Unslopped Two-Page UI to Local Live Server (public/)
  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  await fs.writeFile(path.join(PUBLIC_DIR, 'index.html'), renderExportsForecastPage(embeddedStoreJson, true), 'utf8');
  await fs.writeFile(path.join(PUBLIC_DIR, 'correlation.html'), renderCorrelationPage(embeddedStoreJson, true), 'utf8');

  return {
    docsDir: DOCS_DIR,
    pages: ['index.html', 'correlation.html'],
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
