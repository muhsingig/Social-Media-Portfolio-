# Big Mouth

A portfolio site for a social media manager. Six brands that can talk, one person who writes them all.

**Everything about the six brands is invented.** Anything marked `sample: true` shows a small "Sample" tag. Replace it before you show the site as real work.

## See it on your computer

You need [Node.js](https://nodejs.org) 22 or newer. In this folder:

1. `npm install` (once)
2. `npm run dev`, then open the address it prints

## Change the words

All the words are in one file: `src/content/site.ts`. The notes at the top explain how to edit it safely. Start with **1. PERSON**: name, email, city, links and the public web address (`url`).

- WhatsApp appears only when you add a number. Instagram and LinkedIn stay hidden until you replace the `'#'` with a real address.
- `quick` chooses the three brands on the one-page version.
- Run `npm run check` afterwards. It tells you if something is missing.

## Add pictures and videos

- Your photo: `public/portrait.jpg`. It replaces the kettle.
- A post: `public/work/<brand slug>/<post id>.jpg` (or png, webp, mp4). It replaces the drawn sample.
- A video also needs captions, `<post id>.vtt`, and a still, `<post id>.jpg`. Videos start muted, and the captions are printed under the picture.
- For a carousel, add the other slides as `<post id>-2`, `<post id>-3` and so on. Describe each one in `slides`.
- On the wall, `post` shows a post's own picture and `shape` shows a small drawing. If you change a sample drawing, run `node scripts/wall-art.mjs`. The small drawings are in `src/work/wall-shapes.ts`. For a reply that became something else, `as: 'Reel'` or `as: 'Story'` says what.
- After changing a name or headline, run `npm run og` to remake the link previews.

## Add a real brand

1. Fill in `CONTENT-CHECKLIST.md` with the client.
2. In section 5 of `site.ts`, copy one brand block and change it.
3. **Delete the `character` line.** Never turn a real client's logo or product into a talking character without their written permission. The page is designed to work without one.
4. Set `sample: false` only when every word and number in the block is real.
5. Can't name the client? Set `confidential: true`. The name is hidden and results show as ranges, so fill in `range` on each result.
6. Don't know a number? Leave it out and say so in `leftOut`.

Hide usernames, photos and private messages unless that person agreed. Testimonials stay hidden until one has `permission: true`.

## Check it

| Command | What it does |
| --- | --- |
| `npm run check` | Finds mistakes in the content and code |
| `npm test` | Checks voices, evidence, contrast and the wall |
| `npm run build` | Makes the finished site in `dist` |
| `npm run e2e` | Uses the finished site on a phone and a desktop size |
| `npm run pdf` | Prints the quick version to `dist/quick.pdf` |
| `node scripts/lighthouse.mjs mobile` | Speed and accessibility scores |

The tests expect the six samples. When you replace them, update `tests/content.test.ts` too.

## Put it online

Set `person.url` first, then `npm run og` and `npm run build`. Upload the `dist` folder to any static host (Netlify, Cloudflare Pages, Vercel, or ordinary web hosting). Nothing needs a server. Send yourself the link on WhatsApp and check the preview.

## For developers

`CLAUDE.md` lists the rules and where things live. `docs/voices/` has a guide for each voice. `docs/cast/DECISION.md` explains the drawing style.
