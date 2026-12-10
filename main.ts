// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction to /output/entry.txt.
// Deterministic: no network, no randomness, no clock reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I expect AI agents to move at least 1% of Bitcoin's on-chain volume by the end of 2027, paying for compute and data themselves — likely, if agent custody tools mature.";

// No trailing newline: the gate counts every character, so the file
// holds exactly the line above, nothing more.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
