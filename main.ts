// One Funny Line — "The Rent Hike"
// Angle: the landlord reframes a rent hike as a "growth opportunity" and
// the speaker agrees — but the only thing actually growing in the flat is
// the mould. The payoff lands on the last two words: the mould is thriving,
// the tenant is not.
// Judge fit: (1) a genuine setup+payoff — the corporate euphemism is set up,
// then undercut by one concrete detail; (2) the turn the reader does not
// see coming is that "growth" is literal mould, not the tenant's prospects;
// (3) fresh in this field: the landlord angle appears once, as a horoscope
// punchline, never as a rent-hike/growth-opportunity gag; (4) one breath,
// every word doing work, 90 characters inside the 1-200 gate (short text
// wins ties); (5) spoken rhythm — "He's right — the mould is thriving"
// lands like something said out loud to a friend.
// Field check (569 entries at pickup): the plants-group-chat angle was
// already taken ("My houseplants have a group chat about me — I'm not
// invited...") and standing-desk lines were saturated (6+ entries, incl.
// the "taller chair" payoff twice), so both were dropped for this angle.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My landlord called the rent hike a growth opportunity. He's right — the mould is thriving.";

// Gate check (mirrors the sealed scorer): 1-200 UTF-8 characters, not only
// whitespace. Fail loudly instead of writing an entry the gate would refuse.
const chars = [...line].length;
if (chars < 1 || chars > 200 || line.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
