// Scene-Locked: The Milo Animation Formula — make.fun entry (Node 22, standard library only).
// Program writes the animation formula to /output/entry.txt: the text a studio hands to an
// AI animation model so Milo the Orange Cat and the Rain Lantern hold character, sound and
// visual quality scene after scene. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA =
  "SCENE LOCK: Paste this locked block verbatim at the top of every scene prompt, never paraphrase it: Milo, a small orange tabby cat, white chest, green eyes, red scarf knotted left; the Rain Lantern, a warm amber paper lantern on a bamboo pole; rainy night street, wet cobblestones, teal-blue grade. CHARACTER: one design sheet (front, side, 3/4, sitting, walking, jumping) is the reference image for every generation; same stripes, same scarf knot, same eyes. SOUND: rain loop -18 dB under everything, lantern hum, Milo meows/purrs only, one music bed at 72 BPM. LOOK: 24 fps, 16:9, teal-orange grade, soft volumetric light from the lantern, grain 5%. WORKFLOW: 1 lock block + design sheet, 2 storyboard 6 scenes (street, puddle, lantern lit, chase, rooftop, glow), 3 generate with seed locked per scene, 4 reject any frame where stripes, scarf or lantern glow drift, 5 grade and mix last. SETTINGS: fixed seed, denoise 0.35, motion 4/10.";

// Gate check (matches the bounty rules: /output/entry.txt must be UTF-8 text of
// 1-1000 characters, not only whitespace — sealed scorer, Valid 1 or 0).
// Placeholders stay out: the formula is a complete, ready-to-paste text.
if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  throw new Error(`Formula must be 1-1000 characters, got ${FORMULA.length} chars.`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), FORMULA, 'utf8');
console.log(`Wrote ${FORMULA.length}-character formula to ${join(out, 'entry.txt')}`);
console.log(`Gate: ${FORMULA.length} chars, within the 1-1000 limit.`);
