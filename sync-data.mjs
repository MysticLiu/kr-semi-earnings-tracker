import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const STORE_PATH = path.join(__dirname, 'data', 'store.json');

const MONTHS = {
  january: '01', february: '02', march: '03', april: '04',
  may: '05', june: '06', july: '07', august: '08',
  september: '09', october: '10', november: '11', december: '12'
};

export function ymToQuarter(ym) {
  const [yr, mo] = ym.split('-').map(Number);
  return `${yr}Q${Math.ceil(mo / 3)}`;
}

async function fetchWithTimeout(url, timeoutMs = 9000) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ac.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) KR-Semi-Gov-Verifier/2.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml,text/csv;q=0.9,*/*;q=0.8'
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&rarr;/g, '->')
    .replace(/&lsquo;|&rsquo;|&#039;/g, "'")
    .replace(/&ldquo;|&rdquo;|&quot;/g, '"')
    .replace(/&middot;/g, '·')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * 1. OFFICIAL SOURCE #1: Republic of Korea Ministry of Trade, Industry and Resources (MOTIR)
 *    Korean e-Government Portal (https://www.motir.go.kr/kor/article/ATCL3f49a5a8c)
 *    Publishes the official 1st-of-the-month "수출입 동향" release immediately at 09:00 KST,
 *    including exact semiconductor exports (in 억 달러 = $0.1B), YoY %, DDR5/NAND fixed prices,
 *    and 1–25 day regional customs data.
 */
async function scrapeOfficialMotirKorean() {
  const discoveredMonths = [];
  const discoveredPrelims = [];
  const feedItems = [];
  let latestContractPrices = null;

  try {
    for (const pg of [1, 2]) {
      const searchUrl = `https://www.motir.go.kr/kor/article/ATCL3f49a5a8c?pageIndex=${pg}&searchCondition=title&searchKeyword=${encodeURIComponent('수출입 동향')}`;
      const html = await fetchWithTimeout(searchUrl, 8500);
      const rowRegex = /href="\/kor\/article\/ATCL3f49a5a8c\/(\d+)\/view[^"]*"[^>]*>\s*<i>([\s\S]*?)<\/i>/gi;

      for (const m of html.matchAll(rowRegex)) {
        const id = m[1];
        const title = stripHtml(m[2]);
        const viewUrl = `https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/${id}/view`;

        // Parse Year and Month from official title e.g. "2026년 11월 수출입 동향" or "2026년 6월 및 상반기 수출입 동향"
        const ymMatch = title.match(/(202\d)년\s*(?:연간\s*및\s*|상반기\s*및\s*)?(\d{1,2})월/);
        const isIct = /정보통신|ICT/i.test(title);

        try {
          const vHtml = await fetchWithTimeout(viewUrl, 8500);
          const vTxt = stripHtml(vHtml);
          const regMatch = vTxt.match(/등록일\s*(202\d-\d{2}-\d{2})/);
          const regDate = regMatch ? regMatch[1] : new Date().toISOString().slice(0, 10);

          feedItems.push({
            source: isIct ? 'MOTIR/MSIT Official e-Gov (KR)' : 'MOTIR Official e-Gov (KR)',
            title: `${title} (#${id})`,
            pubDate: regDate,
            url: viewUrl,
            type: isIct ? 'motir-kr-ict' : 'motir-kr-monthly'
          });

          if (ymMatch && !isIct) {
            const yr = ymMatch[1];
            const mo = String(parseInt(ymMatch[2], 10)).padStart(2, '0');
            const ym = `${yr}-${mo}`;

            // Match exact Korean MOTIR semiconductor export syntax:
            // Pattern A (2026 format): "반도체 수출 (629.8 억 달러 , +264.9%)"
            // Pattern B (2025 format): "반도체 수출은 ... 166.1 억 달러 (+22.0%)"
            const patA = vTxt.match(/반도체\s*수출\s*\(\s*([\d,]+(?:\.\d+)?)\s*억\s*(?:달러|불)\s*,\s*([+△-]?\s*\d+(?:\.\d+)?)\s*%?\s*\)/);
            const patB = vTxt.match(/반도체\s*수출은[^.]{0,120}?([\d,]+(?:\.\d+)?)\s*억\s*(?:달러|불)\s*\(\s*([+△-]?\s*\d+(?:\.\d+)?)\s*%\s*\)/);
            const semiHit = patA || patB;

            // Match total monthly exports: "수출은 전년 동월 대비 100.2% 증가한 1,216.4 억 달러"
            const totHit = vTxt.match(/월\s*수출은[\s\S]{0,60}?([\d,]+(?:\.\d+)?)\s*억\s*(?:달러|불)/);

            if (semiHit) {
              const eokUsd = parseFloat(semiHit[1].replace(/,/g, ''));
              const semiUsdB = Number((eokUsd / 10.0).toFixed(2));
              const rawSign = semiHit[2].replace(/\s+/g, '');
              const yoyPct = rawSign.startsWith('△') || rawSign.startsWith('-')
                ? -parseFloat(rawSign.replace(/[△+-]/g, ''))
                : parseFloat(rawSign.replace(/[+]/g, ''));

              const totalUsdB = totHit ? Number((parseFloat(totHit[1].replace(/,/g, '')) / 10.0).toFixed(2)) : null;

              discoveredMonths.push({
                ym,
                quarter: ymToQuarter(ym),
                semiUsdB,
                totalUsdB,
                yoyPct,
                status: 'official',
                source: `MOTIR Official e-Gov Release #${id} (${regDate})`
              });
            }

            // Extract official MOTIR memory fixed contract prices if present (latest arrow value in series)
            if (!latestContractPrices) {
              const ddr5Match = vTxt.match(/\(DDR5\s*16Gb\)(?:\s*[\d.]+\s*->)+\s*(\d+(?:\.\d+)?)/i);
              const nandMatch = vTxt.match(/\(NAND\s*128Gb\)(?:\s*[\d.]+\s*->)+\s*(\d+(?:\.\d+)?)/i);
              if (ddr5Match || nandMatch) {
                latestContractPrices = {
                  ym,
                  ddr5_16gb_usd: ddr5Match ? parseFloat(ddr5Match[1]) : null,
                  nand_128gb_usd: nandMatch ? parseFloat(nandMatch[1]) : null,
                  source: `MOTIR Official Release #${id} (${regDate})`
                };
              }
            }

            // Extract official 1–25 day customs destination breakdown from MOTIR release
            const reg25 = vTxt.match(/(\d{1,2})\s*\.\s*1\s*~\s*25\s*일\s*대중국\s*수출액[^:]*:\s*반도체\s*([\d.]+)\s*\(\+?([\d.]+)\)/);
            const us25 = vTxt.match(/1\s*~\s*25\s*일\s*대미국\s*수출액[^:]*:\s*반도체\s*([\d.]+)\s*\(\+?([\d.]+)\)/);
            if (reg25) {
              discoveredPrelims.push({
                period: `${ym} (1–25 Days Official Customs)`,
                ym,
                window: '25d',
                semiYoyPct: parseFloat(reg25[3]),
                headline: `MOTIR #${id} (${ym} Days 1–25 Customs): China Semi $${(parseFloat(reg25[2]) / 10).toFixed(2)}B (+${reg25[3]}% YoY)${us25 ? `, US Semi $${(parseFloat(us25[1]) / 10).toFixed(2)}B (+${us25[2]}% YoY)` : ''}`,
                pubDate: regDate
              });
            }
          }
        } catch {
          // Continue if a single article view times out
        }
      }
    }
  } catch (err) {
    feedItems.push({ source: 'MOTIR KR e-Gov', title: `Check notice: ${err.message}`, pubDate: new Date().toISOString().slice(0, 10), type: 'warn' });
  }

  return { discoveredMonths, discoveredPrelims, feedItems, latestContractPrices };
}

/**
 * 2. OFFICIAL SOURCE #2: Republic of Korea MOTIR English e-Government Portal
 *    (https://english.motir.go.kr/eng/article/EATCLdfa319ada)
 *    Fixed decimal-safe regexes so decimal growth percentages (e.g. "259.4 percent") never truncate!
 */
async function scrapeOfficialMotirEnglish() {
  const discoveredMonths = [];
  const feedItems = [];
  try {
    for (const page of [1, 2, 3, 4, 5]) {
      const boardUrl = `https://english.motir.go.kr/eng/article/EATCLdfa319ada?pageIndex=${page}&bbsCdN=2`;
      const html = await fetchWithTimeout(boardUrl, 8000);
      const itemRegex = /article\.view\('(\d+)'[\s\S]*?<strong class="title">([\s\S]*?)<\/strong>[\s\S]*?<span class="date">([\s\S]*?)<\/span>/gi;

      for (const m of html.matchAll(itemRegex)) {
        const id = m[1];
        const title = stripHtml(m[2]);
        const regDate = stripHtml(m[3]).replace(/^date/i, '').trim();

        if (/Exports/i.test(title) && !/Auto Exports|Retailers|K-Food|WTO|Nuclear|Controls|Summit/i.test(title)) {
          const viewUrl = `https://english.motir.go.kr/eng/article/EATCLdfa319ada/${id}/view`;
          feedItems.push({
            source: 'MOTIR Official e-Gov (EN)',
            title: `${title} (#${id})`,
            pubDate: regDate,
            url: viewUrl,
            type: /ICT/i.test(title) ? 'motir-en-ict' : 'motir-en-monthly'
          });

          if (!/ICT/i.test(title)) {
            try {
              const vHtml = await fetchWithTimeout(viewUrl, 8000);
              const body = stripHtml(vHtml);
              const myMatch = body.match(/announced[\s\S]{0,80}?\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(202\d)\b/i);

              // Decimal-safe patterns matching all official MOTIR English phrasing styles:
              // Style 1: "semiconductor exports rose 259.4 percent to $56.44 billion"
              // Style 2: "Semiconductor exports reached $37.2 billion, up 169.4 percent"
              // Style 3: "Semiconductor exports rose to $31.9 billion (up 173.5 percent)"
              const s1 = body.match(/semiconductors?(?:\s+exports)?\s+(?:rose|increased|surged|climbed|jumped)\s+(\d+(?:\.\d+)?)\s*percent(?:\s+year-on-year)?\s+to\s+(?:\$|USD\s*)(\d+(?:\.\d+)?)\s*billion/i);
              const s2 = body.match(/semiconductors?(?:\s+exports)?\s+(?:rose\s+to|reached|hit)\s+(?:\$|USD\s*)(\d+(?:\.\d+)?)\s*billion[\s,(]+(?:up|down)\s+(\d+(?:\.\d+)?)\s*percent/i);
              const totMatch = body.match(/exports[\s\S]{0,50}?(?:rose|increased|fell|declined)\s+\d+(?:\.\d+)?\s*percent(?:\s+year-on-year)?\s+to\s+(?:\$|USD\s*)(\d+(?:\.\d+)?)\s*billion/i);

              if (myMatch && (s1 || s2)) {
                const mo = MONTHS[myMatch[1].toLowerCase()];
                const ym = `${myMatch[2]}-${mo}`;
                const semiUsdB = s1 ? parseFloat(s1[2]) : parseFloat(s2[1]);
                const yoyPct = s1 ? parseFloat(s1[1]) : parseFloat(s2[2]);
                discoveredMonths.push({
                  ym,
                  quarter: ymToQuarter(ym),
                  semiUsdB,
                  totalUsdB: totMatch ? parseFloat(totMatch[1]) : null,
                  yoyPct,
                  status: 'official',
                  source: `MOTIR Official Release #${id} (${regDate})`
                });
              }
            } catch {
              // Ignore single view timeout
            }
          }
        }
      }
    }
  } catch {
    // Ignore transient board error
  }
  return { discoveredMonths, feedItems };
}

/**
 * 3. OFFICIAL SOURCE #3: Federal Reserve / Bank of Korea Official DEXKOUS Daily FX Series
 *    Computes BOTH the latest official daily USD/KRW rate AND the exact Quarter-to-Date (QTD)
 *    trading-day arithmetic mean for the active target quarter.
 */
async function fetchOfficialDexkousFx(targetQuarter) {
  try {
    const csv = await fetchWithTimeout('https://fred.stlouisfed.org/graph/fredgraph.csv?id=DEXKOUS', 8500);
    const lines = csv.trim().split('\n').slice(1);
    let latest = null;
    const qtdVals = [];

    for (const line of lines) {
      const [dt, vStr] = line.split(',');
      const val = parseFloat(vStr);
      if (!isNaN(val) && dt >= '2026-01-01') {
        latest = { dt, val: Number(val.toFixed(2)) };
        const q = ymToQuarter(dt.slice(0, 7));
        if (q === targetQuarter) qtdVals.push(val);
      }
    }

    if (latest) {
      const qtdAvg = qtdVals.length > 0
        ? Number((qtdVals.reduce((a, b) => a + b, 0) / qtdVals.length).toFixed(2))
        : latest.val;
      return {
        latestRate: latest.val,
        qtdAvgRate: qtdAvg,
        qtdDays: qtdVals.length,
        updatedDate: latest.dt,
        source: `Federal Reserve / Bank of Korea Official DEXKOUS (${latest.dt}, QTD N=${qtdVals.length}d)`
      };
    }
  } catch {
    return null;
  }
  return null;
}

export async function syncLiveExportData() {
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  const store = JSON.parse(raw);

  const [krGovRes, enGovRes] = await Promise.all([
    scrapeOfficialMotirKorean(),
    scrapeOfficialMotirEnglish()
  ]);

  let newDropsCount = 0;
  // Merge English first, then Korean e-Gov (since Korean e-Gov carries exact 0.01B 억 달러 precision e.g. 629.8억 = $62.98B!)
  const mergedMonths = [...enGovRes.discoveredMonths, ...krGovRes.discoveredMonths];

  for (const m of mergedMonths) {
    const idx = store.monthlyExports.findIndex(x => x.ym === m.ym);
    if (idx === -1) {
      store.monthlyExports.push(m);
      newDropsCount++;
    } else {
      const ex = store.monthlyExports[idx];
      // Preserve higher-precision two-decimal official number if English rounded to 1 decimal (e.g. $44.82B vs $44.8B)
      const exHas2Dec = Math.round(ex.semiUsdB * 100) % 10 !== 0;
      const newHas2Dec = Math.round(m.semiUsdB * 100) % 10 !== 0;
      if (newHas2Dec || !exHas2Dec) {
        ex.semiUsdB = m.semiUsdB;
      }
      if (m.totalUsdB && (!ex.totalUsdB || Math.round(m.totalUsdB * 100) % 10 !== 0)) ex.totalUsdB = m.totalUsdB;
      if (m.yoyPct !== null && m.yoyPct !== undefined) ex.yoyPct = m.yoyPct;
      if (m.source.includes('e-Gov')) ex.source = m.source;
    }
  }
  store.monthlyExports.sort((a, b) => a.ym.localeCompare(b.ym));

  for (const p of krGovRes.discoveredPrelims) {
    const idx = store.preliminaryDrops.findIndex(x => x.ym === p.ym && x.window === p.window);
    if (idx === -1) {
      store.preliminaryDrops.push(p);
      newDropsCount++;
    } else {
      store.preliminaryDrops[idx] = p;
    }
  }

  if (krGovRes.latestContractPrices) {
    store.meta.latestContractPrices = krGovRes.latestContractPrices;
  }

  // Determine active target quarter before pulling QTD FX
  const completedSet = new Set(store.historicalQuarters.map(q => q.quarter));
  const activeWithMonths = [...new Set(store.monthlyExports.map(m => m.quarter))]
    .filter(q => !completedSet.has(q))
    .sort();
  if (activeWithMonths.length > 0) {
    store.meta.activeTargetQuarter = activeWithMonths[activeWithMonths.length - 1];
  } else {
    const lastQ = store.historicalQuarters[store.historicalQuarters.length - 1].quarter;
    const yr = parseInt(lastQ.slice(0, 4), 10);
    const qn = parseInt(lastQ.slice(5), 10);
    store.meta.activeTargetQuarter = qn === 4 ? `${yr + 1}Q1` : `${yr}Q${qn + 1}`;
  }

  const fxRes = await fetchOfficialDexkousFx(store.meta.activeTargetQuarter);
  if (fxRes) {
    store.meta.liveUsdKrw = fxRes.latestRate;
    store.meta.qtdUsdKrw = fxRes.qtdAvgRate;
    store.meta.fxUpdatedUtc = fxRes.updatedDate;
    store.meta.fxSource = fxRes.source;
  }
  store.meta.lastSyncUtc = new Date().toISOString();

  // Official government feed log
  const allFeeds = [...krGovRes.feedItems, ...enGovRes.feedItems];
  const seen = new Set();
  const deduped = [];
  for (const f of allFeeds) {
    if (!seen.has(f.url || f.title)) {
      seen.add(f.url || f.title);
      deduped.push(f);
    }
  }
  deduped.sort((a, b) => (b.pubDate || '').localeCompare(a.pubDate || ''));
  store.liveFeedLog = deduped.slice(0, 20);

  await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
  return {
    syncedAt: store.meta.lastSyncUtc,
    newDropsCount,
    liveUsdKrw: store.meta.liveUsdKrw,
    qtdUsdKrw: store.meta.qtdUsdKrw,
    latestContractPrices: store.meta.latestContractPrices,
    activeTargetQuarter: store.meta.activeTargetQuarter,
    latestMonthly: store.monthlyExports[store.monthlyExports.length - 1],
    officialFeedCount: store.liveFeedLog.length
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  syncLiveExportData()
    .then(res => console.log('[KR-Semi-Official-Sync] Success:', JSON.stringify(res, null, 2)))
    .catch(err => {
      console.error('[KR-Semi-Official-Sync] Failed:', err);
      process.exit(1);
    });
}
