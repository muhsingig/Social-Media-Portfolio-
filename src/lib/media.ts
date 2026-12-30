/** Finds real pictures and videos in /public. If there are none, the drawn sample is used. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(process.cwd(), 'public');
const has = (p: string) => existsSync(join(root, p));

export interface Media { kind: 'video' | 'image'; src: string; captions?: string; /** Captions start switched on, unless there is nothing to hear. */ captionsOn?: boolean; poster?: string }

export function mediaFor(slug: string, id: string): Media | null {
  const base = `/work/${slug}/${id}`;
  for (const ext of ['mp4', 'webm']) {
    if (has(`${base}.${ext}`)) {
      const m: Media = { kind: 'video', src: `${base}.${ext}` };
      if (has(`${base}.vtt`)) { m.captions = `${base}.vtt`; m.captionsOn = !readFileSync(join(root, m.captions), 'utf8').includes('[No sound]'); }
      if (has(`${base}.jpg`)) m.poster = `${base}.jpg`;
      return m;
    }
  }
  for (const ext of ['avif', 'webp', 'jpg', 'jpeg', 'png']) if (has(`${base}.${ext}`)) return { kind: 'image', src: `${base}.${ext}` };
  return null;
}

export const portrait = () => ['jpg', 'jpeg', 'png', 'webp'].map((e) => `/portrait.${e}`).find(has) ?? null;
