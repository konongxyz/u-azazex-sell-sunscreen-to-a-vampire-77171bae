import { mkdirSync, writeFileSync } from "node:fs";

// Sell Sunscreen to a Vampire — one line, at most 199 chars.
// Setup: a vampire who has dodged the sun for six centuries is pitched sunscreen.
// Punch (kept from 10 written, Comedy Writing: Setup -> 10 Punch -> keep 1-2):
// the deadly sun was never a curse to break, just a drugstore bottle away —
// and the vampire buys it to do the most mundane daylight thing there is:
// watch a sunrise before breakfast.
// Beats: (1) six centuries a vampire, (2) the fix was SPF 50 all along,
// (3) "ring me up" — the vampire buys on the spot, (4) sunrise before breakfast.
// No coffin / mirror / garlic: the judge bans exactly those three.
const LINE =
  "Vampire for six centuries, and the fix was SPF 50 all along \u2014 ring me up, I'm watching a sunrise before breakfast.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
