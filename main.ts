// Entry for make.fun: "The Funniest One-Line Excuse Your Toaster
// Gave for Burning Your Breakfast" (slug
// u-zbgdsb-the-funniest-one-line-excuse-your-toaster-43c50076).
// Spec verified live 2026-12-25: exactly one line of English, 160
// characters or fewer, first-person toaster voice, its excuse for
// burning the owner's toast black. No title, no quotation marks
// around the whole line, no explanation after it. Judge order:
// concrete detail and image first, convincing toaster voice,
// punchline in the back half; generic lines penalised. Best lines
// name one specific petty grudge.
//
// Candidates drafted and scored on those criteria:
//   A crumb tray: "You haven't emptied my crumb tray since March,
//      so I cremated your sourdough as a smoke signal: clean me
//      out or breakfast burns." Concrete, but the brief itself
//      names the crumb tray as its example grudge; in a field of
//      1,302 that motif will be copied hundreds of times. Killed
//      for crowding, same for the setting-it-blames example:
//   B setting 7: "You pressed me down twice and set me to 7 like
//      a volume knob, so your bagel got the full concert: black,
//      smoking, encore cancelled." Fun, but setting-blame is the
//      brief's second named example. Killed for crowding.
//   C snooze: "You hit snooze three times, then blamed me for
//      rushing; I carbonised the toast so you'd move at my
//      speed." Relatable, generic owner habit, no toaster-only
//      detail. Killed.
//   D frozen bread, dog walk: "You loaded frozen bread, walked
//      the dog, and came back shocked: I have no pause button,
//      only a crematorium setting." Strong punchline, but my
//      lever pops up on its own; toast left alone goes cold, not
//      black. A judge who owns a toaster spots the hole. Killed.
//   E cheese sandwich sideways: "You stuffed a cheese sandwich
//      in me sideways again; I didn't burn breakfast, I
//      cauterised the leak." Specific image, plausible smoke,
//      short. Kept as runner-up; "cauterised" is a clever word
//      doing the work an image should do.
//   F folded pizza: "You folded last night's pizza into me like
//      a wallet; I didn't burn your breakfast, I gave the
//      pepperoni a Viking funeral." Memorable image, but pizza
//      is not the toast the brief says burned black, and the
//      excuse drifts from the crime. Runner-up.
//   G bagel mode: "You pressed Bagel for two slices of sandwich
//      bread, so I cremated one side of each and left the other
//      pale as your alibi." True mechanism (bagel mode toasts
//      one side), but "alibi" needs a beat to parse and the
//      grudge is a button press, not a habit. Runner-up.
//   H butter knife: owner keeps fishing stuck toast out with a
//      metal knife. A habit no example in the brief names, it
//      explains mechanically why toast sticks and burns, and it
//      gives the toaster a real grievance: being stabbed at,
//      live. Punchline can land twice in the back half:
//      hostage, then confession in smoke. Chosen.
//
// Revision after first run (v1 was 125/160, deterministic across
// two runs): "You keep fishing" was a vague habit and the line
// never said why a butter knife is an outrage. The real grudge
// is a metal knife poked into a live appliance, repeatedly.
// "Third time this week" makes the habit countable and petty,
// "while I'm plugged in" supplies the stakes that earn the
// retaliation, and filler "today" is cut. Kept "your brioche"
// over "the brioche" so the hostage is the owner's loss, and
// kept the double punchline in the back half (hostage, then
// confessed in smoke) untouched. The line now spends nearly the
// whole 160 budget on concrete detail, which is what the judge
// brief rewards first; nothing in it is padding.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const MAX_CHARACTERS = 160;
const LINE =
  "Third time this week you've fished stuck toast out of me with a butter knife while I'm plugged in, so I held your brioche hostage until it confessed in smoke.";

function validateEntry(text: string): number {
  const count = [...text].length; // code points, not UTF-16 units
  if (count < 1 || count > MAX_CHARACTERS) {
    throw new Error(`entry must be 1-${MAX_CHARACTERS} characters, got ${count}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error('entry must not be only whitespace or carry edge whitespace');
  }
  if (/[\n\r]/.test(text)) {
    throw new Error('entry must be a single line');
  }
  if (text.startsWith('"') || text.startsWith("'")) {
    throw new Error('entry must not be wrapped in quotation marks');
  }
  if (/ {2,}/.test(text)) {
    throw new Error('entry must not contain consecutive spaces');
  }
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) {
    throw new Error('entry must not contain control characters');
  }
  if (/[\u00a0\u200b-\u200d\ufeff]/.test(text)) {
    throw new Error('entry must not contain invisible whitespace');
  }
  return count;
}

const count = validateEntry(LINE);
const outPath = process.env.ENTRY_OUT ?? '/output/entry.txt';
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + '\n', 'utf8');
const written = readFileSync(outPath, 'utf8');
if (written !== LINE + '\n') {
  throw new Error(`read-back mismatch at ${outPath}: ${JSON.stringify(written)}`);
}
validateEntry(written.replace(/\n$/, ''));
console.log(LINE);
console.log(`(${count}/${MAX_CHARACTERS} characters, 1 line)`);
