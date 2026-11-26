// One line, one laugh: a framed essay, relabeled as courtroom evidence.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE = "My English teacher graded 4,000 essays in thirty years, and mine was the only one she framed, labeled Exhibit A.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
