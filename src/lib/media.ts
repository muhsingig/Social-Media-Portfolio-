/** Finds real pictures and videos in /public. If there are none, the drawn sample is used. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(process.cwd(), 'public');
const has = (p: string) => existsSync(join(root, p));

export interface Media { kind: 'video' | 'image'; src: string; captions?: string; /** The captions say there is nothing to hear. */ silent?: boolean; poster?: string }

export function mediaFor(slug: string, id: string): Media | null {
  const base = `/work/${slug}/${id}`;
  for (const ext of ['mp4', 'webm']) {
    if (has(`${base}.${ext}`)) {
      const m: Media = { kind: 'video', src: `${base}.${ext}` };
      if (has(`${base}.vtt`)) { m.captions = `${base}.vtt`; m.silent = readFileSync(join(root, m.captions), 'utf8').includes('[No sound]'); }
      if (has(`${base}.jpg`)) m.poster = `${base}.jpg`;
      return m;
    }
  }
  for (const ext of ['avif', 'webp', 'jpg', 'jpeg', 'png']) if (has(`${base}.${ext}`)) return { kind: 'image', src: `${base}.${ext}` };
  return null;
}

/** A still picture of a post: the real one, or a video's poster, or one drawn from the sample by scripts/wall-art.mjs. */
export function stillFor(slug: string, id: string): string | null {
  const m = mediaFor(slug, id);
  if (m?.kind === 'image') return m.src;
  if (m?.poster) return m.poster;
  return !m && has(`/work/${slug}/still/${id}.webp`) ? `/work/${slug}/still/${id}.webp` : null;
}

export const portrait = () => ['jpg', 'jpeg', 'png', 'webp'].map((e) => `/portrait.${e}`).find(has) ?? null;
