# BIG MOUTH: plan and decisions

A portfolio for a social media manager. Six brands are six everyday objects that can talk.
One person gave them all a voice, and none of them sound the same.

## The cast

| Character | Object | Trade | Temper | Block | Speaks in |
|---|---|---|---|---|---|
| Chugli Chai | Kettle; spout is the mouth, handle lugs are the eyes | Food | Gossip | tangerine | Caprasimo |
| Fairly National Bank | Cast-iron money box shaped like a bank; coin slot mouth, shuttered windows | Finance | Trying very hard to be cool | mint | Unbounded |
| Jaldi | Sneaker seen from above; the tongue talks, eyelets are eyes | Fashion | Cannot stop | grape | Barlow Condensed italic |
| Late Checkout | Old suitcase; latches are eyelids, the lid is the jaw | Travel | Tired | lake | Special Elite |
| Dekho Mujhe | Make-up palette; pans are eyes, worn to the metal; lip pan mouth | Beauty | Vain | rose | Bodoni Moda italic |
| Do Din Laundry | Wooden clothes peg in profile; spring is the eye, jaws are the mouth | Small local business | Far too honest | butter | Kalam |
| (seventh) | Blank string-tie envelope; washers become eyes, flap becomes mouth | The visitor's brand | Visitor chooses | white | Schibsted Grotesk |

## Stack

Astro 7 static output, strict TypeScript, layered inline SVG, GSAP core. No framework runtime.
SVG artwork is rendered on the server only; the browser gets small pose tables, not drawings.

## Decisions

1. Faces change by swapping cut-paper mouth pieces, like replacement animation, plus a few moving parts.
   It suits picture-book art, costs almost nothing per frame and still works with motion turned off.
2. Speech timing comes from the text: words are split into beats, and each beat picks a mouth shape.
3. The hero's name, title and pitch are normal text from the first paint. The giant name is decoration.
4. All sample brands are fictional and carry `sample: true`.
5. No portrait is invented. Until `public/portrait.jpg` exists the frame is empty and the cast says so.
6. The gossip uses "they" for Kiran. Change it in `site.ts`.
7. The design-taste skill's page inspector is used as an extra check. Its dealt art direction is not used,
   because the brief already sets one.

## Order

Voices and blind test -> three casts compared -> hero and one full brand -> the rest -> look -> review twice -> release checks.
