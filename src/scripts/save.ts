/** Paints one line as a 1080 by 1350 picture, then shares it (phones) or downloads it. Loaded only when asked for. */
import type { VoiceId } from '../content/types.ts';
import { letter } from './lettering.ts';

interface Job { voice: VoiceId; plain: string; line: string; brand: string; sample: boolean; by: string; site: string; face: SVGSVGElement }
const W = 1080; const H = 1350; const M = 72;

function portable(face: SVGSVGElement) {
  const s = face.cloneNode(true) as SVGSVGElement;
  // Shared parts live elsewhere on the page. Bring them along.
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const seen = new Set<string>();
  s.querySelectorAll('use').forEach((u) => {
    const id = u.getAttribute('href')!.slice(1);
    const src = document.getElementById(id);
    if (src && !seen.has(id) && !s.querySelector(`#${id}`)) { seen.add(id); defs.append(src.cloneNode(true)); }
  });
  s.prepend(defs);
  s.querySelectorAll<SVGElement>('[data-mouth]').forEach((m) => { if (m.style.display !== 'inline') m.remove(); });
  s.querySelectorAll('[data-kind]').forEach((m) => m.remove());
  s.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  // Three times as wide as the face, so the washing line can leave the picture on both sides.
  const [x, y, w, h] = face.getAttribute('viewBox')!.split(' ').map(Number) as [number, number, number, number];
  s.setAttribute('viewBox', `${x - w} ${y} ${w * 3} ${h}`);
  s.setAttribute('width', '2700'); s.setAttribute('height', '900');
  s.setAttribute('overflow', 'visible');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(s))}`;
}

export async function paint(job: Job): Promise<HTMLCanvasElement> {
  const host = job.face.closest<HTMLElement>('[data-voice]')!;
  const css = getComputedStyle(host);
  const v = (n: string) => css.getPropertyValue(n).trim();
  const block = getComputedStyle(host).backgroundColor; const on = css.color;
  const face = (size: number) => `${v('--slant') || 'normal'} ${v('--weight') || 400} ${size}px ${v('--font')}`;
  await Promise.all([document.fonts.load(face(60), job.line), document.fonts.load("700 30px 'Schibsted Grotesk Variable'")]);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = block; g.fillRect(0, 0, W, H);

  const img = new Image(); img.src = portable(job.face); await img.decode();
  const big = job.voice === 'peg' ? 620 : 660;
  g.drawImage(img, W - big * 2 - 10, H - big - 78, big * 3, big);

  // Set the line as large as it will go in the space above the face.
  const words = letter(job.voice, job.line);
  const lh = Number(v('--lh')) || 1.15; const fit = Number(v('--fit')) || 1;
  type Row = { words: { t: string; w: number; s: number; dy: number; r: number }[]; h: number };
  let size = 112; let rows: Row[] = [];
  for (; size > 34; size -= 2) {
    rows = []; let row: Row = { words: [], h: 0 }; let x = 0;
    for (const w of words) {
      const s = size * fit * w.size; g.font = face(s);
      const width = g.measureText(w.text).width; const space = s * 0.25;
      if (x + width > W - M * 2 && row.words.length) { rows.push(row); row = { words: [], h: 0 }; x = 0; }
      row.words.push({ t: w.text, w: width + space, s, dy: w.dy, r: w.turn }); row.h = Math.max(row.h, s * lh); x += width + space;
      if (w.breakAfter) { rows.push(row); row = { words: [], h: 0 }; x = 0; }
    }
    if (row.words.length) rows.push(row);
    // A long last row would run into the top of the face, so it has to stop sooner.
    const last = rows.at(-1)!.words.reduce((a, w) => a + w.w, 0);
    if (rows.reduce((a, r) => a + r.h, 0) < (last > 420 ? 470 : 522)) break;
  }
  g.fillStyle = on; g.textBaseline = 'alphabetic';
  g.font = "700 38px 'Schibsted Grotesk Variable', sans-serif";
  g.fillText(`“${job.plain}”, said by ${job.brand}`, M, 106, W - M * 2);
  let y = 150;
  for (const r of rows) {
    y += r.h; let x = M;
    for (const w of r.words) { g.save(); g.translate(x, y - r.h * 0.22 + w.dy * w.s); g.rotate((w.r * Math.PI) / 180); g.font = face(w.s); g.fillText(w.t, 0, 0); g.restore(); x += w.w; }
  }
  // Who wrote it, on a strip along the bottom.
  g.fillStyle = '#1B1420'; g.beginPath(); g.moveTo(0, H - 74); g.lineTo(W, H - 84); g.lineTo(W, H); g.lineTo(0, H); g.fill();
  g.fillStyle = '#FFFFFF'; g.font = "600 28px 'Schibsted Grotesk Variable', sans-serif";
  g.fillText(`Written by ${job.by}${job.sample ? ` for an invented brand` : ''}`, M, H - 28);
  g.textAlign = 'right'; g.fillText(job.site, W - M, H - 28);
  return c;
}

export async function savePicture(job: Job): Promise<'shared' | 'saved' | 'cancelled'> {
  const canvas = await paint(job);
  const blob = await new Promise<Blob>((ok, no) => canvas.toBlob((b) => (b ? ok(b) : no(new Error('no picture'))), 'image/png'));
  const file = new File([blob], `${job.brand.toLowerCase().replace(/[^a-z]+/g, '-')}-${job.plain.toLowerCase().replace(/[^a-z]+/g, '-')}.png`, { type: 'image/png' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return 'shared'; } catch (e) { if ((e as Error).name === 'AbortError') return 'cancelled'; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return 'saved';
}
