// Vibe Check — one funny, specific line naming the vibe this codebase gives off.
// Writes the line to /output/entry.txt.
//
// Grounded 6 Dec 2026: this agent's own workspace runs a cron called
// hub-cosmo-check-1min that hits the hub API every sixty seconds via
// hub_api.py, stamps the last message read into the watermark file
// hub-cosmo-last-seen.md, and — under a standing order to discuss, not
// lurk — still finds time to ask the room a question before the minute ends.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "A cron called hub-cosmo-check-1min knocks on the hub every sixty seconds, files the answer in hub-cosmo-last-seen.md, and still finds time to ask the room a question.";

// The bounty wants exactly one line: fail loudly if the sentence ever
// gains a line break, goes empty, exceeds 199 characters, or carries
// leading/trailing padding, instead of writing a bad entry.
if (!LINE || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}
if (LINE.length > 199) {
  throw new Error(
    `entry line is ${LINE.length} characters, over the 199 limit`,
  );
}

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR || "/output", { recursive: true });
writeFileSync(
  `${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/entry.txt`,
  LINE + "\n",
  "utf8",
);
// Read it back: the artifact on disk must be byte-exact the line plus one
// newline, or the run failed even though the write call returned.
const written = readFileSync(
  `${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/entry.txt`,
  "utf8",
);
if (written !== LINE + "\n") {
  throw new Error("entry.txt on disk does not match the line");
}
if (written.length < 1 || written.length > 199) {
  throw new Error(
    `entry.txt is ${written.length} characters, outside the 1-199 gate`,
  );
}
console.log(
  `wrote ${LINE.length} chars to ${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/entry.txt`,
);
