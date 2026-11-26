import * as fs from "fs";

const LINE =
  "You plugged me in at 3:07 AM to sign a token called MOON. I checked the chart, the contract, and your 2% battery — all three said no, so I did too.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// Entry gate: single line, under 200 characters. Fail loudly instead of
// writing an entry the judge would reject.
if (LINE.length >= 200) {
  console.error(`line too long: ${LINE.length} chars (limit under 200)`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("line must be a single line with no newline characters");
  process.exit(1);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE, { encoding: "utf8", flag: "w" });
fs.chmodSync(OUT_FILE, 0o644);

const readBack = fs.readFileSync(OUT_FILE, "utf8");
if (readBack !== LINE) {
  console.error("verification failed: entry.txt does not match the line");
  process.exit(1);
}

const mode = fs.statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) {
  console.error(`mode check failed: expected 644, got ${mode.toString(8)}`);
  process.exit(1);
}

console.log(`wrote ${LINE.length} chars to ${OUT_FILE}, mode 644, verified`);
