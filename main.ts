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

// Optional CLI overrides, e.g.:
//   node main.ts --app "Todo App" --feature "task CRUD" --stack "Next.js + tRPC"
// Any placeholder left unset keeps its [APP] / [FEATURE] / [STACK] text so the
// formula stays reusable as-is.
function readArg(name: string): string | undefined {
  const args: string[] = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg: string = args[i] as string;
    let raw: string | undefined;
    if (arg === `--${name}` && i + 1 < args.length) {
      raw = args[i + 1] as string;
    } else if (arg.startsWith(`--${name}=`)) {
      raw = arg.slice(name.length + 3);
    }
    if (raw !== undefined) {
      const value: string = raw.trim();
      if (value.length === 0) {
        console.error(`Error: --${name} must not be empty.`);
        process.exit(1);
      }
      return value;
    }
  }
  return undefined;
}

const app: string | undefined = readArg("app");
const feature: string | undefined = readArg("feature");
const stack: string | undefined = readArg("stack");

let formula: string = lines.join("\n");
// Substitute only the first occurrence of each placeholder (the prompt's
// opening line). The "Reuse:" line keeps the placeholder names so the
// formula still documents how to reuse it.
if (app !== undefined) formula = formula.replace("[APP]", app);
if (feature !== undefined) formula = formula.replace("[FEATURE]", feature);
if (stack !== undefined) formula = formula.replace("[STACK]", stack);

// The competition entry must be 1-1000 characters; fail loudly otherwise.
if (formula.length < 1 || formula.length > 1000) {
  console.error(
    `Error: generated formula is ${formula.length} characters, but the entry must be 1-1000 characters. Shorten --app / --feature / --stack and try again.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(`Wrote ${formula.length} characters to /output/entry.txt`);
