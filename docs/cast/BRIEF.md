# Casting brief: six objects with faces

Site: "Big Mouth", portfolio of a social media manager. Look: a cheeky, beautifully made picture book for adults.
Bold cut-paper shapes, sharp edges, big flat colours, wonderful faces. Drawn by someone with opinions.

RULE ONE: a face must come from the object. Its real parts ARE the eyes and mouth. Never stick eyes on a product.
No googly eyes (white circle + black dot stuck on), no smileys, no kawaii, no limbs, no gradients, no filters, no blur, no emoji,
no 3D, no outlines-around-everything clip-art look. Must be instantly recognisable as the object with the face covered.

Palette only: grape #5B2A86, tangerine #FF7A1A, mint #BFE8D2, butter #FFE27A, rose #F7A6B8, lake #1F6F8B, white, ink #1B1420,
plus at most three darker/lighter tints of these for the whole cast. Flat fills. The object must stand out hard from its block.

| id | object | block | temper | where the face is |
|---|---|---|---|---|
| kettle | dented aluminium chai kettle, bail handle, lid with knob | tangerine | gossip, leans in to whisper | the two round lugs that hold the handle are the eyes; the spout is the mouth and points sideways, as if talking behind a hand. The handle can act as brows |
| bank | cast-iron money box shaped like a tiny pompous bank building (pediment, columns, steps) | mint | trying very hard to be cool | two windows with roller shutters are eyes (shutters are eyelids); the wide COIN SLOT is the mouth; pediment is a worried brow |
| sneaker | a sneaker seen from directly above, toe pointing UP | grape | breathless, manic, lovable | the pair of eyelets nearest the toe are eyes, laces are brows/nose; the ankle opening is a huge open mouth and the shoe's TONGUE is its tongue |
| suitcase | battered old hard suitcase, upright, handle on top | lake | very, very tired | two metal latches are eyes, the latch flap is a heavy eyelid; the lid seam is the mouth, a bit of shirt or sock hangs out of it |
| palette | open make-up palette, mirror lid up, scalloped or arched | rose | vain, superb | two eyeshadow pans are eyes (worn to the bare metal = pupil; a fan of darker powder = lid); a lip-colour pan is the mouth; mirror above is her crown |
| peg | wooden clothes peg in PROFILE clipped on a line, one eye | butter | blunt, far too honest, small and stubborn | the coil spring is the single eye; the two jaws are the mouth and really open around the spring |

They must have clearly different silhouettes, sizes, materials, eyes, mouths and tempers. Not all cute.
They will be shown enormous (600-900 px) and tiny (90 px). They must work at both.

SVG structure for each: viewBox "0 0 600 600" (parts may overflow), inline <svg>. Separate groups with data-part names, so they can be animated:
body, eye-l, eye-r (peg: only eye-l), pupil-l, pupil-r, lid-l, lid-r, brow-l, brow-r (where the object has something that serves), mouth.
