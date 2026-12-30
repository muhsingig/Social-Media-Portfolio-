import { C, ar, clip, comb, cut, kit, lidSheet, ln, lowSheet, o, p, part, seed, spk, t, tube, bz } from '../draw.ts';
const { K, W, A, D, B, R, L, G, M } = C;

/* The seventh. A blank envelope with a string tie. Nobody has written on it yet.
   Paper washers are eyes, the string is a brow, the flap is the upper lip and the letter inside is the tongue. */
seed(73);
const k = kit('envelope');
const eye = (s: 'l' | 'r', x: number, y: number) => part(`eye-${s}`,
  k.once(o(x + 3, y + 4, 60, 60, K) + o(x, y, 54, 54, D) + comb(ar(x, y, 53, 53, 0, 345), ar(x, y, 44, 44, 0, 345), 18, 5, B) + o(x, y, 42, 42, B)) +
  clip(`e${s}`, `<circle cx="${x}" cy="${y}" r="43"/>`, part(`pupil-${s}`, o(x, y + 2, 19, 19, K)) + part(`low-${s}`, lowSheet(x, y, 43, D, 8)) + part(`lid-${s}`, lidSheet(x, y, 43, D, 8))));

export const envelope = {
  viewBox: '0 0 600 600', defs: k.defs,
  svg: part('all',
    p('M40 210L566 204L574 410L38 414Z', K) +
    part('letter', k.once(p('M146 250L456 244L462 470L146 474Z', R) + comb(ln(180, 330, 180, 372), ln(420, 326, 420, 370), 2, 12, K))) +
    part('jaw', k.once(p('M46 326L300 430L574 318L586 560L36 568Z', K) + p('M36 314L300 420L564 306L574 546L26 554Z', W) + p('M26 554L254 402L300 420L350 398L574 546L560 550L346 416L300 436L256 420L44 553Z', K) + spk(ln(574, 320, 574, 540), ln(540, 330, 542, 536), 14, K)) +
      `<g data-kind="product">${p('M428 446L514 440L522 548L432 552Z', K) + p('M422 440L508 434L516 542L426 546Z', G) + p('M422 440L508 434L510 456L423 462Z', W) + p('M440 484L496 480L499 522L443 526Z', B)}</g>` +
      `<g data-kind="cafe">${tube(ar(452, 482, 50, 48, 10, 350), [4, 13, 9, 14, 6], D)}${cut([[392, 532, 380, 546, 9]], D)}</g>` +
      `<g data-kind="app">${p('M424 440h92v88h-92z', K) + p('M418 434h92v88h-92z', L) + p('M438 478L456 498L492 454L500 464L456 516L430 488Z', M)}</g>` +
      `<g data-kind="label">${t('rotate(12 460 470)', p('M424 440L466 412L508 440L508 540L424 540Z', K) + p('M418 434L460 406L502 434L502 534L418 534Z', G) + o(460, 432, 8, 8, W) + comb(ln(434, 468, 434, 510), ln(486, 468, 486, 510), 3, 9, B))}</g>` +
      `<g data-kind="person">${p('M300 432L176 470L232 566L300 486L370 562L424 464Z', K) + p('M300 424L182 464L234 552L300 474Z', L) + p('M300 424L416 458L368 550L300 474Z', L) + o(300, 520, 8, 8, K)}</g>` +
      `<g data-kind="other">${p('M422 430h92v106h-92z', K) + p('M416 424h92v106h-92z', B) + p('M438 462Q440 438 464 438Q490 440 488 464Q486 480 471 486L470 500L455 500L454 478Q471 474 472 464Q470 454 463 454Q454 455 453 464Z', K) + o(463, 514, 9, 9, K)}</g>`) +
    part('flap', k.once(p('M44 216L574 206L530 320Q306 410 84 328Z', K) + p('M34 206L566 196L522 306Q300 394 80 316Z', W) + p('M34 206L566 196L562 208L38 218Z', K) + comb(ln(120, 330, 480, 322), ln(120, 306, 480, 298), 16, 8, A)) +
      eye('l', 190, 262) + eye('r', 412, 256) +
      part('string', k.once(tube(bz(186, 262, 230, 170, 376, 166, 414, 256), [9, 12, 12, 9], K) + tube(bz(414, 256, 470, 300, 520, 240, 548, 300), [9, 10, 8, 4], K))) )),
};
