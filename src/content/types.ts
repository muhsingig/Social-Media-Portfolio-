/** Shapes used by site.ts. You should not need to edit this file. */
import type { WallShape } from '../work/wall-shapes.ts';

export type VoiceId = 'kettle' | 'bank' | 'sneaker' | 'suitcase' | 'palette' | 'peg';
export type Expression = 'listening' | 'talking' | 'smug' | 'shocked' | 'sulking' | 'quiet';
export type Purpose = 'useful' | 'funny' | 'sell' | 'talk';
export type Traffic = 'organic' | 'paid' | 'organic and paid';

export interface Line { text: string; face?: Expression }

export interface Result {
  what: string;
  before: string;
  after: string;
  /** Used instead of before/after when the brand is confidential. */
  range?: string;
  platform: string;
  period: string;
  formula: string;
  traffic: Traffic;
}

export interface Post {
  /** File name without extension. A file in /public/work/<slug>/<id>.jpg|png|webp|mp4 replaces the sample artwork. */
  id: string;
  format: 'Post' | 'Carousel' | 'Reel' | 'Story' | 'YouTube Short';
  title: string;
  /** Describes the picture for people who cannot see it. */
  alt: string;
  /** Carousels only: a description of each slide after the first. Files are named <id>-2, <id>-3 and so on. */
  slides?: string[];
  caption: string;
  /** Why it was made. */
  why: string;
  /** Optional: a public Instagram or YouTube link. Loads only after a click. */
  embed?: string;
}

export interface Thread { note: string; turns: { who: 'them' | 'brand'; text: string }[] }

export interface Brand {
  slug: string;
  /** Leave out for a real brand without a character. */
  character?: VoiceId;
  name: string;
  /** Hides the name and shows ranges instead of exact results. */
  confidential?: boolean;
  sample: boolean;
  trade: string;
  /** Block colour and the ink that is readable on it. */
  colour: string;
  ink: string;
  platforms: string;
  year: string;
  role: string;
  headline: string;
  /** In the brand's own words. */
  hello: string;
  usedTo: string;
  /** Short reactions in the corner of the case study. */
  asides: { before: string; people: string; sheet: string; flop: string; result: string };
  before: { problem: string; numbers: string[] };
  people: { who: string; cared: string };
  sheet: { always: string[]; never: string[]; bad: string; good: string };
  posts: Post[];
  threads: Thread[];
  flop: { title: string; what: string; number: string; lesson: string; next: string };
  results: Result[];
  leftOut?: string;
  part: { mine: string[]; others: string };
}

export interface Message { id: string; plain: string; says: Record<VoiceId, string> }

export interface Situation {
  id: string;
  serious: boolean;
  brand: VoiceId;
  setting: string;
  comment: string;
  choices: { reply: string; then: string }[];
  mine: { reply: string | null; why: string; next: string[] };
}

export interface WallPiece {
  day: number;
  purpose: Purpose;
  planned: boolean;
  format: 'Reel' | 'Post' | 'Carousel' | 'Story' | 'Comment';
  /** For a reply that was turned into something: what it was turned into. */
  as?: 'Reel' | 'Story';
  /** The id of a post in the case study. Its picture goes on the wall. */
  post?: string;
  /** Or a small drawing. */
  shape?: WallShape;
  hook: string;
  caption: string;
}

export interface Testimonial { quote: string; name: string; role: string; permission: boolean }
