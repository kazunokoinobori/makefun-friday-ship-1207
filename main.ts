// One line: the most convincing lie a developer tells themselves
// right before shipping on a Friday.
//
// One idea only: the paradox of the empty road. If nobody ships on
// Friday, Friday must be the safest day to ship — self-deception that
// sounds like logic, which is exactly why the button gets pushed.
// Writes the line to /output/entry.txt (the gate wants 1-140 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Nobody ships on Friday, which is exactly why Friday is the safest day to ship.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
