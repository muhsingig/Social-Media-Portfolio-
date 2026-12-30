// Picks 40 unlabelled lines for the blind voice test.
// Usage: node scripts/blind-test.mjs <output folder> [seed]
import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { chatter, messages } from '../src/content/site.ts';
const [out, seedArg = '7'] = process.argv.slice(2);
let s = Number(seedArg);
const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ids = Object.keys(chatter);
const pool = Object.fromEntries(ids.map((id) => [id, shuffle([...chatter[id].map((l) => l.text), ...messages.map((m) => m.says[id])])]));
// Uneven counts, so nobody can answer by elimination.
const counts = shuffle([5, 6, 6, 7, 8, 8]);
const picked = shuffle(ids.flatMap((id, i) => pool[id].slice(0, counts[i]).map((text) => ({ id, text }))));
writeFileSync(`${out}/lines.txt`, picked.map((p, i) => `${i + 1}. ${p.text}`).join('\n'));
writeFileSync(`${out}/key.json`, JSON.stringify(picked.map((p) => p.id)));
const guides = readdirSync('docs/voices').filter((f) => ids.includes(f.replace('.md', ''))).sort();
writeFileSync(`${out}/guides.md`, guides.map((f) => `<!-- id: ${f.replace('.md', '')} -->\n` + readFileSync(`docs/voices/${f}`, 'utf8')).join('\n\n'));
console.log(picked.length, counts);
