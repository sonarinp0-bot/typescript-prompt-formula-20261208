import { mkdirSync, writeFileSync } from "node:fs";

// A reusable prompt formula: the text a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in one shot.
const lines: string[] = [
  "You are a senior TypeScript engineer. Build [APP]: [FEATURE], using [STACK].",
  "",
  "HARD RULES - break none of them:",
  "1. Strict mode on. No `any`, no `as` casts, no `// @ts-ignore`, no non-null `!` unless justified in a comment. Type every input and output; narrow `unknown` instead of `any`.",
  "2. Errors are explicit. Every failure returns a Result or throws with context: what failed, which input, next step. No empty catch, no swallowed errors.",
  "3. Tests prove behavior. One unit test per public function: happy path, invalid input, edge case. Test first.",
  "4. Gate: `tsc --noEmit` and lint must pass with zero errors and zero warnings. A failing gate means not done - never weaken a rule to pass.",
  "",
  "VERIFY BEFORE YOU CALL IT SHIPPED:",
  "Run build, then tests, then lint. Fix every failure, re-run all three. Paste the passing output of each command as proof. If any step fails, the app is not shipped.",
  "",
  "Reuse: swap [APP], [FEATURE], [STACK] for any project. For a throwaway script, drop rule 3 only.",
];

const formula: string = lines.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote ${formula.length} characters to /output/entry.txt`);
