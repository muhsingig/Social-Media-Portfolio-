# Big Mouth

Astro static site. All words live in `src/content/site.ts`. Voice guides: `docs/voices/`.

- `npm run dev` / `npm run build` / `npm run check` / `npm test` / `npm run e2e`
- Characters: artwork in `src/cast/art/<id>.ts` (server only), poses in `src/cast/rigs/<id>.ts` (browser, and on the server where a `Face` is `posed`), engine in `src/scripts/actor.ts`.
- Rules that must not break: no emoji, no phone frames, no gradients, no fake app interfaces, no small caps labels
  above headings, no counters. Serious moments are silent: no sound, no jokes, still faces.
- Every invented item has `sample: true`. Never invent work, numbers or quotes for real people.
- Speech is real text. Screen readers get each line once. Reduced motion must stay funny.
- Colours and contrast pairs are in `src/styles/tokens.css`. White text goes only on grape, lake and ink.
