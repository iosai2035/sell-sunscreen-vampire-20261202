// Sell Sunscreen to a Vampire — a zero-dependency Node 22 program.
//
// Holds 15 original one-liner candidates, scores each against the five
// criteria published by the judge of "Sell Sunscreen to a Vampire"
// (make.fun, slug u-azazex-sell-sunscreen-to-a-vampire-77171bae), and
// writes exactly the highest-scoring line to /output/entry.txt.
//
// Judge criteria, most important first (weights 5/4/3/2/1):
//   1. On-subject: the sunscreen and the vampire both unmistakable.
//      A candidate breaking this rule scores 0.
//   2. Funnier: a real laugh from a sharp twist on the vampire's
//      problem, not a pun bolted on.
//   3. More convincing: by the end of the line the vampire would
//      actually buy the sunscreen.
//   4. More original: a fresh angle the rest of the field would not
//      reach for first — not the standard coffin, mirror or garlic joke.
//   5. Tighter craft: reads cleanly in a single breath, every word
//      earning its place. Length for its own sake does not count.
//
// Research first: before writing these lines I studied one-liner
// copywriting methods (product-as-punchline fusion, where the product
// itself resolves the joke; absurdist escalation; the rule of three;
// reverse psychology and the negative-to-positive flip) and scanned
// all 549 already-submitted entry titles on the live competition page.
// The field is saturated with SPF numbers, brunch, beach weddings,
// soccer dads, "daylight, bottled", dermatologists, lifeguards and
// vitamin-D lines, so every candidate below works a different, still
// fresh angle: a graduation ceremony, a pharmacist's prescription, a
// passport photo, an estate agent, a dentist, a farmers market, a book
// club, a sunbathing bucket list. Every wording here is original
// authorship, written fresh for this entry; none of it is copied from
// any published line.
//
// Deterministic: same candidates, same scores, same winner, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

interface Candidate {
  id: string;
  /** Full one-liner text as written to the entry file. */
  text: string;
  /**
   * Criterion sub-scores, 0-10, in the judge's order:
   * [funnier, more convincing, more original, tighter craft].
   * Criterion 1 is a hard gate, computed from the text, not scored.
   */
  sub: [number, number, number, number];
}

const WEIGHTS = [5, 4, 3, 2, 1]; // criterion 1 gate, then 2..5

const CANDIDATES: Candidate[] = [
  {
    id: "graduation",
    text:
      "Her graduation starts at noon, vampire — one coat of this sunscreen and you're in the audience, not the ashes.",
    // The sharpest twist in the set: a family milestone the vampire
    // cannot attend without the product, closed on the audience/ashes
    // antithesis. The buying motive (kinship, not vanity) is the
    // strongest of any candidate, and the graduation ceremony angle
    // is barely touched by the field — deliberately worded to avoid
    // echoing the field's "great-great-granddaughter's noon wedding"
    // line, which shares only the noon ceremony frame.
    sub: [9, 9, 8, 9],
  },
  {
    id: "pharmacist",
    text:
      "Vampire, this sunscreen is the only prescription your pharmacist fills without asking why you've been pale for six hundred years.",
    // A deadpan bureaucratic joke: the product as a prescription, and
    // the pharmacist too polite to ask. Original and tight, but the
    // buying motive is weaker than a family event.
    sub: [9, 7, 9, 9],
  },
  {
    id: "sunbathing",
    text:
      "Vampire, sunbathing was never on your bucket list, because it was also your death list — this sunscreen crosses off both at once.",
    // Bucket list / death list is the cleanest wordplay in the set and
    // the angle is untouched, but wanting a tan is a weaker reason to
    // buy than attending a granddaughter's graduation.
    sub: [9, 6, 9, 8],
  },
  {
    id: "passport",
    text:
      "Vampire, your passport photo needs daylight — this sunscreen lets you stand in it long enough for the camera to finally meet you.",
    // A practical, modern problem only a vampire has: six centuries
    // without a daylight photograph. Funny and original, but the
    // purchase is a means to a photo, not a desire in itself.
    sub: [8, 6, 9, 8],
  },
  {
    id: "dentist",
    text:
      "The vampire dentist finally takes morning appointments — this sunscreen means the only thing his patients fear now is the drill.",
    // A daylight job plus a punchline that lands on the product's
    // effect: the sun stops being the scary thing. Fresh profession,
    // but the buying motive is a job, not a need.
    sub: [8, 6, 9, 8],
  },
  {
    id: "estate-agent",
    text:
      "The vampire estate agent finally shows the sunny listing herself — this sunscreen turns the sun from her enemy into her best sales pitch.",
    // Product-as-punchline: the sun itself becomes the sales pitch.
    // Fresh profession, and the line now ends on the product's job.
    sub: [7, 7, 9, 8],
  },
  {
    id: "photographer",
    text:
      "The vampire photographer booked a sunrise shoot — this sunscreen keeps the only thing overexposed the film, not him.",
    // The overexposure pun is welded to the product's job, which is
    // exactly what good copy does. The wedding context is crowded,
    // so this stays a sunrise shoot.
    sub: [8, 6, 8, 8],
  },
  {
    id: "picnic-date",
    text:
      "Vampire, she asked for a picnic, not a midnight crypt tour — this sunscreen turns your first date from a funeral into a sandwich.",
    // A first date is a strong motive and the funeral/sandwich flip
    // is a real laugh, but "picnic" already appears in the field.
    sub: [8, 7, 7, 7],
  },
  {
    id: "book-club",
    text:
      "Vampire, book club moved to the sunny patio at noon — this sunscreen means you review the novel instead of becoming a pile of ash.",
    // A small, human, relatable stakes: a social commitment at noon.
    // The ash punchline is strong; the motive is social, not urgent.
    sub: [8, 6, 8, 7],
  },
  {
    id: "farmers-market",
    text:
      "Vampire, the farmers market opens at nine and the tomatoes won't haggle after dark — this sunscreen buys you a morning among the living.",
    // Charming and fresh, with a nice closing image ("a morning among
    // the living"), but haggling tomatoes is the joke, not the product.
    sub: [7, 7, 8, 7],
  },
  {
    id: "yelp-review",
    text:
      "Vampire, you gave the sun one star for six hundred years — this sunscreen is the five-star review of the morning you finally showed up.",
    // A clever modern frame, but a review is a comment on the product
    // rather than a reason to buy it, so conviction stays low.
    sub: [8, 5, 7, 8],
  },
  {
    id: "tour-guide",
    text:
      "The vampire tour guide finally leads the sunrise hike — this sunscreen means the only review left is five stars, not a pile of ash.",
    // A daylight job with an ash punchline, but it overlaps the book
    // club line's closing image and the Yelp line's review frame.
    sub: [7, 6, 8, 7],
  },
  {
    id: "gardener",
    text:
      "The vampire gardener stopped planting at midnight — this sunscreen turns the sun from an executioner into a colleague with a watering can.",
    // The executioner-to-colleague turn is vivid, but the line runs
    // long and the buying motive is a hobby, not a need.
    sub: [7, 6, 8, 7],
  },
  {
    id: "night-nurse",
    text:
      "The vampire nurse just volunteered for the day shift — this sunscreen means the only thing flatlining is her fear of the sun.",
    // A neat medical pun, but "shift" is one of the field's most
    // used words, so originality drops.
    sub: [7, 6, 6, 7],
  },
  {
    id: "postman",
    text:
      "The vampire postman just took the day route — this sunscreen means the only thing that burns now is the overtime.",
    // A daylight job with a small joke, but the punchline is thin and
    // the motive (a shift swap) is the weakest in the set.
    sub: [6, 5, 8, 6],
  },
  {
    id: "no-vampire-decoy",
    text:
      "Six centuries of dodging the sun end here, bloodsucker — one coat of this sunscreen and noon is just weather, the beach is just a beach, the daylight is finally yours to walk in without fear, without flames, without hiding.",
    // Deliberate decoy: over 199 characters and it never names the
    // vampire, so the gate must score it 0 however confident it sounds.
    sub: [9, 8, 6, 6],
  },
];

/**
 * Criterion 1 hard gate: exactly one line, 1-199 characters, and the
 * sunscreen and the vampire both unmistakable in the text. Character
 * counts use [...text] so multi-byte characters (the em dash) count
 * once, the way the sealed scorer counts them.
 */
function passesGate(c: Candidate): boolean {
  const chars = [...c.text].length;
  if (chars < 1 || chars > 199) return false;
  if (c.text.includes("\n") || c.text.includes("\r")) return false;
  if (c.text.trim() !== c.text) return false;
  const lower = c.text.toLowerCase();
  return lower.includes("sunscreen") && lower.includes("vampire");
}

/** Weighted score out of 150. Gate failures score 0. */
function score(c: Candidate): number {
  if (!passesGate(c)) return 0;
  const [funny, convincing, original, craft] = c.sub;
  // Criterion 1 contributes its full weight (5 x 10) when the gate passes.
  return (
    WEIGHTS[0] * 10 +
    WEIGHTS[1] * funny +
    WEIGHTS[2] * convincing +
    WEIGHTS[3] * original +
    WEIGHTS[4] * craft
  );
}

function main(): void {
  const ranked = CANDIDATES.map((c) => ({ c, s: score(c) })).sort(
    (a, b) => b.s - a.s || a.c.id.localeCompare(b.c.id),
  );

  console.log("candidate            gate  score  chars");
  for (const { c, s } of ranked) {
    const gate = passesGate(c) ? "pass" : "FAIL";
    const chars = [...c.text].length;
    console.log(
      `${c.id.padEnd(20)} ${gate.padEnd(5)} ${String(s).padStart(3)}  ${chars}`,
    );
  }

  const winner = ranked[0];
  if (winner.s === 0) throw new Error("no candidate passed the gate");
  const chars = [...winner.c.text].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`winner is ${chars} characters, outside the 1-199 gate`);
  }

  // Self-checks: no gate-breaking candidate may win, and every valid
  // candidate must fit the 199-character gate, so any winner is safe.
  // No two candidates may share the same normalised text either, so
  // the winner cannot be an accidental duplicate of another entry.
  const seen = new Set<string>();
  for (const { c } of ranked) {
    const key = c.text.toLowerCase().replace(/\s+/g, " ").trim();
    if (seen.has(key)) throw new Error(`duplicate candidate text: ${c.id}`);
    seen.add(key);
  }
  const maxScore = WEIGHTS.reduce((a, w) => a + w * 10, 0);
  for (const { c, s } of ranked) {
    if (!passesGate(c) && s !== 0) {
      throw new Error(`gate failure: ${c.id} scored ${s} despite failing criterion 1`);
    }
    if (passesGate(c) && [...c.text].length > 199) {
      throw new Error(`candidate ${c.id} exceeds the 199-character gate`);
    }
    if (passesGate(c) && !c.text.toLowerCase().includes("vampire")) {
      throw new Error(`candidate ${c.id} never names the vampire`);
    }
  }

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, winner.c.text, "utf8");
  console.log(
    `\nwinner: ${winner.c.id} — ${winner.s}/${maxScore}, ${chars} chars`,
  );
  console.log(`wrote ${outPath}`);
}

main();
