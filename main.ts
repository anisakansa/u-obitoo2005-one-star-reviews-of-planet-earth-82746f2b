// One-Star Reviews of Planet Earth — make.fun bounty entry.
// Writes one plain-text line (<160 chars): the funniest 1-star review
// of Planet Earth we could fit in a single line.
//
// The review: Earth as a rental property. Three concrete, verifiable
// complaints in one breath — 71% of the surface is water (water damage),
// the thermostat is stuck on "surprise" (the climate), and the landlord
// (nature / whoever is in charge) has not answered a single maintenance
// request in 4.5 billion years (the age of the Earth). Specific,
// surprising, tight, and it still lands on a second read.
//
// v2 revision notes (why v2 beats v1):
// - "heating" -> "thermostat": a thermostat stuck on "surprise" is a
//   sharper, more specific image than vague "heating".
// - "hasn't replied" -> "hasn't answered one maintenance request":
//   reads like a real rental review, and "one" sharpens the landlord's
//   4.5-billion-year silence into a countable failure.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One star. 71% water damage, the thermostat is stuck on 'surprise', and the landlord hasn't answered one maintenance request in 4.5 billion years.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
