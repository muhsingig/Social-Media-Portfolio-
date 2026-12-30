/** Lighthouse on the finished site, one page after another so the timings are fair. node scripts/lighthouse.mjs [desktop|mobile] [paths…] */
import { launch } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import lighthouse, { desktopConfig } from 'lighthouse';
import { serve } from './serve.mjs';
const [mode = 'desktop', ...paths] = process.argv.slice(2);
const s = await serve(4700); const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--disable-gpu'], logLevel: 'silent' });
for (const p of paths.length ? paths : ['', 'quick', 'voice/chugli-chai']) {
  const r = await lighthouse(`http://127.0.0.1:4700/${p}`, { port: chrome.port, logLevel: 'silent' }, mode === 'desktop' ? desktopConfig : undefined);
  const { categories: c, audits: a } = r.lhr; const js = a['network-requests'].details.items.filter((i) => i.resourceType === 'Script').reduce((t, i) => t + i.transferSize, 0);
  console.log(`${mode} /${p}`, Object.values(c).map((x) => `${x.title} ${Math.round(x.score * 100)}`).join(', '), '| LCP', a['largest-contentful-paint'].displayValue, '| CLS', a['cumulative-layout-shift'].displayValue, '| TBT', a['total-blocking-time'].displayValue, '| JS', `${Math.round(js / 1024)} KB`, '| total', `${Math.round(a['total-byte-weight'].numericValue / 1024)} KB`);
  const bad = Object.values(c).filter((x) => x.id !== 'performance').flatMap((x) => x.auditRefs.filter((q) => q.weight && a[q.id].score !== null && a[q.id].score < 1).map((q) => `${q.id}: ${(a[q.id].details?.items ?? []).slice(0, 3).map((i) => i.node?.snippet ?? i.source ?? i.url ?? JSON.stringify(i).slice(0, 140)).join(' ; ')}`));
  if (bad.length) console.log('  to fix:', bad.join('\n          '));
}
try { await chrome.kill(); } catch { /* Windows sometimes keeps its temporary folder open. */ } s.close(); s.closeAllConnections(); process.exit(0);
