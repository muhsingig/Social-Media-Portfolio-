/** Joins screenshots into one picture. Usage: node scripts/strip.mjs <out> <columns> <width> <file> ... */
import { execFileSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
const [out, cols, width, ...files] = process.argv.slice(2);
const c = Number(cols); const rows = [];
for (let i = 0; i < files.length; i += c) rows.push(files.slice(i, i + c).map((_, k) => i + k));
while (rows.at(-1).length < c) rows.at(-1).push(files.length - 1);
const h = rows.map((r, i) => (c > 1 ? `${r.map((k) => `[${k}]`).join('')}hstack=inputs=${c}[r${i}]` : `[${r[0]}]null[r${i}]`)).join(';');
execFileSync(ffmpeg, ['-y', '-loglevel', 'error', ...files.flatMap((f) => ['-i', f]), '-filter_complex', `${h};${rows.map((_, i) => `[r${i}]`).join('')}${rows.length > 1 ? `vstack=inputs=${rows.length}` : 'null'},scale=${width}:-1`, '-frames:v', '1', out]);
