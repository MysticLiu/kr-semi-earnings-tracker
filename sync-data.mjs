import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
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
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) KR-Semi-Gov-Verifier/2.1',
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
 *    - Scrapes official 1st-of-month "수출입 동향" AND 15th-of-month "정보통신산업(ICT) 수출입 동향" releases.
 *    - Includes annual-vs-monthly safeguard so combined "연간 및 12월" releases never assign a full-year
 *      semiconductor total to December alone.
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

        const ymMatch = title.match(/(202\d)년\s*(?:연간\s*및\s*|상반기\s*및\s*)?(\d{1,2})월/);
        const isAnnualCombined = /연간/.test(title);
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

          if (ymMatch) {
            const yr = ymMatch[1];
            const moInt = parseInt(ymMatch[2], 10);
            const mo = String(moInt).padStart(2, '0');
            const ym = `${yr}-${mo}`;

            // If title is combined "연간 및 12월", restrict extraction to the explicit monthly ("12월") section
            // so we never accidentally parse the full-year total into a single month.
            let targetSlice = vTxt;
            if (isAnnualCombined) {
              const decHeaderIdx = vTxt.search(new RegExp(`<\\s*${moInt}\\s*월|\\[\\s*${moInt}\\s*월|《\\s*${yr}\\s*년\\s*${moInt}\\s*월|${moInt}\\s*월\\s*수출입\\s*동향`));
              targetSlice = decHeaderIdx > 0 ? vTxt.slice(decHeaderIdx) : '';
            }

            if (targetSlice) {
              const patA = targetSlice.match(/반도체(?:\s*수출)?\s*\(\s*([\d,]+(?:\.\d+)?)\s*억\s*(?:달러|불)\s*,\s*([+△-]?\s*\d+(?:\.\d+)?)\s*%?\s*\)/);
              const patB = targetSlice.match(/반도체\s*수출은[\s\S]{0,120}?([\d,]+(?:\.\d+)?)\s*억\s*(?:달러|불)\s*\(\s*([+△-]?\s*\d+(?:\.\d+)?)\s*%\s*\)/);
              const semiHit = patA || patB;

              const totHit = !isIct
                ? targetSlice.match(new RegExp(`${moInt}\\s*월\\s*수출은[\\s\\S]{0,65}?([\\d,]+(?:\\.\\d+)?)\\s*억\\s*(?:달러|불)`))
                : null;

              if (semiHit) {
                const eokUsd = parseFloat(semiHit[1].replace(/,/g, ''));
                const semiUsdB = Number((eokUsd / 10.0).toFixed(2));
                const rawSign = semiHit[2].replace(/\s+/g, '');
                const yoyPct = rawSign.startsWith('△') || rawSign.startsWith('-')
                  ? -parseFloat(rawSign.replace(/[△+-]/g, ''))
                  : parseFloat(rawSign.replace(/[+]/g, ''));
                const totalUsdB = totHit ? Number((parseFloat(totHit[1].replace(/,/g, '')) / 10.0).toFixed(2)) : null;

                // Single-month sanity check (prevents annual totals > $130B from ever entering a monthly slot)
                if (semiUsdB >= 4.0 && semiUsdB <= 130.0) {
                  discoveredMonths.push({
                    ym,
                    quarter: ymToQuarter(ym),
                    semiUsdB,
                    totalUsdB,
                    yoyPct,
                    isIctSource: isIct,
                    status: 'official',
                    source: `MOTIR Official e-Gov Release #${id} (${regDate})`
                  });
                }
              }
            }

            if (!latestContractPrices) {
              const ddr5Line = vTxt.match(/(?:\(DDR5\s*16Gb\)|D\s*램\s*\(\s*16Gb\s*\)\s*단가\s*추이[^:]*:)([\s\S]{0,120}?)(?=\(NAND|낸드|\*\*|$)/i);
              const nandLine = vTxt.match(/(?:\(NAND\s*128Gb\)|낸드\s*\(\s*128Gb\s*\)\s*단가\s*추이[^:]*:)([\s\S]{0,120}?)(?=\*\*|※|○|$)/i);
              const lastArrowNum = seg => {
                if (!seg) return null;
                const hits = [...seg.matchAll(/(?:->|&rarr;)\s*(?:\([^)]*\)\s*)?(\d+(?:\.\d+)?)/g)];
                return hits.length > 0 ? parseFloat(hits[hits.length - 1][1]) : null;
              };
              const ddr5Val = lastArrowNum(ddr5Line?.[1]);
              const nandVal = lastArrowNum(nandLine?.[1]);
              if (ddr5Val || nandVal) {
                latestContractPrices = {
                  ym,
                  ddr5_16gb_usd: ddr5Val,
                  nand_128gb_usd: nandVal,
                  source: `${isIct ? 'MOTIR/MSIT ICT' : 'MOTIR Official'} e-Gov Release #${id} (${regDate})`
                };
              }
            }

            if (!isIct) {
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
          }
        } catch {
          // Continue if single view times out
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
 *    - Widened announcement window to 180 chars (handles "surged 100.2 percent year-on-year to $121.64 billion in November 2026", #2816!)
 *    - Supports all MOTIR verbs (rose, increased, surged, soared, climbed, jumped, grew, edged, fell, declined)
 *    - Explicitly skips Annual / Q1 / H1 aggregate articles when populating single-month slots.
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

        if (/Exports/i.test(title) && !/Auto Exports|Retailers|K-Food|WTO|Nuclear|Controls|Summit|Mongolia|Buy America/i.test(title)) {
          const viewUrl = `https://english.motir.go.kr/eng/article/EATCLdfa319ada/${id}/view`;
          feedItems.push({
            source: 'MOTIR Official e-Gov (EN)',
            title: `${title} (#${id})`,
            pubDate: regDate,
            url: viewUrl,
            type: /ICT/i.test(title) ? 'motir-en-ict' : 'motir-en-monthly'
          });

          // Only parse single-month releases (exclude Annual, First-Half, Q1 aggregate summaries)
          if (!/ICT|Annual|First Half|H1\s+202|Q[1-4]\s+202/i.test(title)) {
            try {
              const vHtml = await fetchWithTimeout(viewUrl, 8000);
              const body = stripHtml(vHtml);
              const leadWindow = body.match(/announced[\s\S]{0,220}/i)?.[0] || '';
              const myMatch = leadWindow.match(/\b(?:in|for(?:\s+the\s+month\s+of)?)\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(202\d)\b/i)
                || leadWindow.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(202\d)\b/i);

              const verbGroup = '(?:rose|increased|surged|soared|climbed|jumped|grew|advanced|fell|dropped|declined|edged\\s+up|edged\\s+down)';
              const s1 = body.match(new RegExp(`semiconductors?(?:\\s+exports)?\\s+${verbGroup}\\s+(\\d+(?:\\.\\d+)?)\\s*percent(?:\\s+year-on-year)?\\s+to\\s+(?:\\$|USD\\s*)(\\d+(?:\\.\\d+)?)\\s*billion`, 'i'));
              const s2 = body.match(/semiconductors?(?:\s+exports)?\s+(?:rose\s+to|reached|hit|amounted\s+to|totaled)\s+(?:\$|USD\s*)(\d+(?:\.\d+)?)\s*billion[\s,(]+(?:up|down)\s+(\d+(?:\.\d+)?)\s*percent/i);
              const s3 = body.match(/semiconductors?\s*\(\s*(?:up|down)\s+(\d+(?:\.\d+)?)\s*percent\s+to\s+\$(\d+(?:\.\d+)?)\s*billion\s*\)/i);

              const totMatch = leadWindow.match(new RegExp(`exports[\\s\\S]{0,65}?${verbGroup}\\s+\\d+(?:\\.\\d+)?\\s*percent(?:\\s+year-on-year)?\\s+to\\s+(?:\\$|USD\\s*)(\\d+(?:\\.\\d+)?)\\s*billion`, 'i'));

              const hit = s1 || s3;
              if (myMatch && (hit || s2)) {
                const mo = MONTHS[myMatch[1].toLowerCase()];
                const ym = `${myMatch[2]}-${mo}`;
                const semiUsdB = hit ? parseFloat(hit[2]) : parseFloat(s2[1]);
                const rawPct = hit ? parseFloat(hit[1]) : parseFloat(s2[2]);
                const isDown = /\b(down|fell|dropped|declined)\b/i.test((hit || s2)[0]);
                const yoyPct = isDown ? -rawPct : rawPct;

                if (semiUsdB >= 4.0 && semiUsdB <= 130.0) {
                  discoveredMonths.push({
                    ym,
                    quarter: ymToQuarter(ym),
                    semiUsdB,
                    totalUsdB: totMatch ? parseFloat(totMatch[1]) : null,
                    yoyPct,
                    isIctSource: false,
                    status: 'official',
                    source: `MOTIR Official Release #${id} (${regDate})`
                  });
                }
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
 * Zero-dependency ZIP/HWPX XML text extractor for official Korean government press attachments (.hwpx)
 */
function extractHwpxText(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) return '';
  const cdCount = buf.readUInt16LE(eocd + 10);
  let pos = buf.readUInt32LE(eocd + 16);
  let out = '';

  for (let i = 0; i < cdCount; i++) {
    if (pos + 46 > buf.length || buf.readUInt32LE(pos) !== 0x02014b50) break;
    const method = buf.readUInt16LE(pos + 10);
    const compSize = buf.readUInt32LE(pos + 20);
    const nameLen = buf.readUInt16LE(pos + 28);
    const extraLen = buf.readUInt16LE(pos + 30);
    const commentLen = buf.readUInt16LE(pos + 32);
    const localOffset = buf.readUInt32LE(pos + 42);
    const name = buf.toString('utf8', pos + 46, pos + 46 + nameLen);
    pos += 46 + nameLen + extraLen + commentLen;

    if (/^Contents\/section\d+\.xml$/i.test(name)) {
      const lNameLen = buf.readUInt16LE(localOffset + 26);
      const lExtraLen = buf.readUInt16LE(localOffset + 28);
      const dataStart = localOffset + 30 + lNameLen + lExtraLen;
      const slice = buf.subarray(dataStart, dataStart + compSize);
      const rawXml = method === 8 ? zlib.inflateRawSync(slice).toString('utf8') : slice.toString('utf8');
      out += ' ' + rawXml.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    }
  }
  return out.trim();
}

/**
 * 3. OFFICIAL SOURCE #3: Korea Customs Service (관세청) 1–10d & 1–20d Preliminary Drops
 *    via Republic of Korea Official Policy Briefing Portal (https://www.korea.kr)
 *    - Scrapes official KCS "1일 ~ 10일" (11th) & "1일 ~ 20일" (21st) HWPX releases directly.
 *    - Also logs KCS "월간 수출입 현황 [확정치]" (15th) into the official release archive.
 */
async function scrapeOfficialKcsViaKoreaKr() {
  const discoveredPrelims = [];
  const feedItems = [];

  try {
    const listUrl = 'https://www.korea.kr/briefing/pressReleaseList.do?pageIndex=1&srchWord=' + encodeURIComponent('수출입 현황');
    const html = await fetchWithTimeout(listUrl, 9000);
    const links = [...html.matchAll(/href="(\/briefing\/pressReleaseView\.do\?newsId=(\d+)[^"]*)"[\s\S]{0,260}?<strong[^>]*>([\s\S]*?)<\/strong>/gi)];

    for (const l of links) {
      const newsId = l[2];
      const title = stripHtml(l[3]);
      const viewUrl = `https://www.korea.kr/briefing/pressReleaseView.do?newsId=${newsId}`;

      const prelimMatch = title.match(/(202\d)년\s*(\d{1,2})월\s*1일?\s*[~∼-]\s*(?:\d{1,2}월\s*)?(10|20)일\s*수출입\s*현황/);
      const isFinalMonthly = /202\d년\s*\d{1,2}월\s*월간\s*수출입\s*현황\s*\[확정치\]/.test(title);

      if (!prelimMatch && !isFinalMonthly) continue;

      try {
        const vHtml = await fetchWithTimeout(viewUrl, 8500);
        const dtHit = vHtml.match(/(202\d)\.(\d{2})\.(\d{2})/);
        const pubDate = dtHit ? `${dtHit[1]}-${dtHit[2]}-${dtHit[3]}` : new Date().toISOString().slice(0, 10);

        feedItems.push({
          source: 'Korea Customs Service via korea.kr (KR)',
          title: `${title} (#${newsId})`,
          pubDate,
          url: viewUrl,
          type: prelimMatch ? `kcs-${prelimMatch[3]}d` : 'kcs-final-monthly'
        });

        if (prelimMatch) {
          const yr = prelimMatch[1];
          const mo = String(parseInt(prelimMatch[2], 10)).padStart(2, '0');
          const dayEnd = prelimMatch[3];
          const ym = `${yr}-${mo}`;

          const hwpxHit = vHtml.match(/href="(\/common\/download\.do\?fileId=(\d+)&amp;tblKey=GMN)"[^>]*>[\s\S]{0,200}?\.hwpx/i);
          if (hwpxHit) {
            const dlUrl = 'https://www.korea.kr' + hwpxHit[1].replace(/&amp;/g, '&');
            const ac = new AbortController();
            const timer = setTimeout(() => ac.abort(), 9000);
            try {
              const res = await fetch(dlUrl, { signal: ac.signal, headers: { 'User-Agent': 'Mozilla/5.0' } });
              if (res.ok) {
                const txt = extractHwpxText(Buffer.from(await res.arrayBuffer()));
                // Extract exact million-USD semiconductor figure from attached KCS table: "주요품목 금액 증감률 반도체 18,123 243.8"
                const tblHit = txt.match(/주요품목\s*금액\s*증감률[\s\S]{0,120}?반도체\s+([\d,]+)\s+([△+-]?\d+(?:\.\d+)?)/);
                const sumSemiHit = txt.match(/반도체\s*\(\s*([\d,]+(?:\.\d+)?)\s*억\s*달러\s*\)/);
                const sumYoyHit = txt.match(/전년동기대비\s*반도체\s*\(\s*([△+-]?\d+(?:\.\d+)?)\s*%\s*\)/);
                const shareHit = txt.match(/반도체\s*수출\s*비중은\s*(\d+(?:\.\d+)?)\s*%/);
                const totHit = txt.match(/동기간\s*수출은\s*([\d,]+(?:\.\d+)?)\s*억\s*달러\s*로\s*전년동기대비\s*([△+-]?\d+(?:\.\d+)?)\s*%/);
                const wdHit = txt.match(/조업일수\s*\[\s*\([^)]+\)\s*([\d.]+)\s*일\s*,\s*\([^)]+\)\s*([\d.]+)\s*일\s*\]/);

                let semiUsdB = null;
                let semiYoyPct = null;
                if (tblHit) {
                  semiUsdB = Number((parseFloat(tblHit[1].replace(/,/g, '')) / 1000.0).toFixed(2));
                  const rSign = tblHit[2];
                  semiYoyPct = rSign.startsWith('△') || rSign.startsWith('-')
                    ? -parseFloat(rSign.replace(/[△+-]/g, ''))
                    : parseFloat(rSign.replace(/[+]/g, ''));
                } else if (sumSemiHit && sumYoyHit) {
                  semiUsdB = Number((parseFloat(sumSemiHit[1].replace(/,/g, '')) / 10.0).toFixed(2));
                  const rSign = sumYoyHit[1];
                  semiYoyPct = rSign.startsWith('△') || rSign.startsWith('-')
                    ? -parseFloat(rSign.replace(/[△+-]/g, ''))
                    : parseFloat(rSign.replace(/[+]/g, ''));
                }

                if (semiUsdB !== null && semiYoyPct !== null) {
                  const semiSharePct = shareHit ? parseFloat(shareHit[1]) : null;
                  const totalUsdB = totHit ? Number((parseFloat(totHit[1].replace(/,/g, '')) / 10.0).toFixed(2)) : null;
                  const workDaysCurr = wdHit ? parseFloat(wdHit[2]) : null;
                  const workDaysPrev = wdHit ? parseFloat(wdHit[1]) : null;

                  discoveredPrelims.push({
                    period: `${ym} (1–${dayEnd} Days Official KCS)`,
                    ym,
                    window: `${dayEnd}d`,
                    semiUsdB,
                    semiYoyPct,
                    semiSharePct,
                    totalUsdB,
                    workDaysCurr,
                    workDaysPrev,
                    url: viewUrl,
                    headline: `KCS #${newsId} (${ym} Days 1–${dayEnd}): Semi $${semiUsdB.toFixed(2)}B (${semiYoyPct >= 0 ? '+' : ''}${semiYoyPct.toFixed(1)}% YoY${semiSharePct ? `, ${semiSharePct.toFixed(1)}% share` : ''})`,
                    pubDate
                  });
                }
              }
            } finally {
              clearTimeout(timer);
            }
          }
        }
      } catch {
        // Ignore single KCS article timeout
      }
    }
  } catch {
    // Ignore transient korea.kr outage
  }

  return { discoveredPrelims, feedItems };
}

/**
 * 4. OFFICIAL SOURCE #4: Federal Reserve / Bank of Korea Official DEXKOUS Daily FX Series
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
        source: `Federal Reserve / Bank of Korea Official DEXKOUS (obs through ${latest.dt}, QTD N=${qtdVals.length}d)`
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

  const [krGovRes, enGovRes, kcsGovRes] = await Promise.all([
    scrapeOfficialMotirKorean(),
    scrapeOfficialMotirEnglish(),
    scrapeOfficialKcsViaKoreaKr()
  ]);

  let newDropsCount = 0;
  // Order: ICT fallback first, then English monthly, then Korean primary monthly (highest 0.01B precision & earliest release!)
  const krIct = krGovRes.discoveredMonths.filter(m => m.isIctSource);
  const krPrimary = krGovRes.discoveredMonths.filter(m => !m.isIctSource);
  const mergedMonths = [...krIct, ...enGovRes.discoveredMonths, ...krPrimary];

  for (const m of mergedMonths) {
    const cleanM = {
      ym: m.ym,
      quarter: m.quarter,
      semiUsdB: m.semiUsdB,
      totalUsdB: m.totalUsdB,
      yoyPct: m.yoyPct,
      status: 'official',
      source: m.source
    };
    const idx = store.monthlyExports.findIndex(x => x.ym === cleanM.ym);
    if (idx === -1) {
      store.monthlyExports.push(cleanM);
      newDropsCount++;
    } else {
      const ex = store.monthlyExports[idx];
      const exHas2Dec = Math.round(ex.semiUsdB * 100) % 10 !== 0;
      const newHas2Dec = Math.round(cleanM.semiUsdB * 100) % 10 !== 0;
      if (!m.isIctSource && (newHas2Dec || !exHas2Dec)) {
        ex.semiUsdB = cleanM.semiUsdB;
      }
      if (cleanM.totalUsdB && (!ex.totalUsdB || Math.round(cleanM.totalUsdB * 100) % 10 !== 0)) {
        ex.totalUsdB = cleanM.totalUsdB;
      }
      if (cleanM.yoyPct !== null && cleanM.yoyPct !== undefined) ex.yoyPct = cleanM.yoyPct;
      if (!m.isIctSource && cleanM.source.includes('e-Gov')) ex.source = cleanM.source;
    }
  }
  store.monthlyExports.sort((a, b) => a.ym.localeCompare(b.ym));

  for (const p of [...kcsGovRes.discoveredPrelims, ...krGovRes.discoveredPrelims]) {
    const idx = store.preliminaryDrops.findIndex(x => x.ym === p.ym && x.window === p.window);
    if (idx === -1) {
      store.preliminaryDrops.push(p);
      newDropsCount++;
    } else {
      store.preliminaryDrops[idx] = p;
    }
  }
  store.preliminaryDrops.sort((a, b) => (b.ym + b.window).localeCompare(a.ym + a.window));

  if (krGovRes.latestContractPrices) {
    store.meta.latestContractPrices = krGovRes.latestContractPrices;
  }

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

  const allFeeds = [...krGovRes.feedItems, ...enGovRes.feedItems, ...kcsGovRes.feedItems];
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
    enMonthsParsed: enGovRes.discoveredMonths.map(m => `${m.ym}:$${m.semiUsdB}B`),
    krMonthsParsed: krPrimary.map(m => `${m.ym}:$${m.semiUsdB}B`),
    kcsPrelimsParsed: kcsGovRes.discoveredPrelims.map(p => `${p.ym} (${p.window}): $${p.semiUsdB}B (${p.semiYoyPct >= 0 ? '+' : ''}${p.semiYoyPct}% YoY)`),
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
