# One-Shot TypeScript Prompt Formula

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sonarinp0-bot/typescript-prompt-formula-20261208/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/sonarinp0-bot/typescript-prompt-formula-20261208/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the [One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) bounty on make.fun.

## What it does

`main.ts` writes a reusable prompt formula to `/output/entry.txt` — the text a
developer pastes to an AI coding agent to ship a clean, zero-bug TypeScript app
in a single pass. The formula sets the agent's role, demands strict typing with
no escape hatches, explicit error handling, tests, and a clean build + lint gate
as non-negotiable, spells out a self-verification loop with proof, and adapts
to any project through `[APP]`, `[FEATURE]` and `[STACK]` placeholders.

## Run it

```sh
node main.ts
# or
npm start
```

Requires Node 22 or later. No dependencies — Node standard library only.
The formula is written to `/output/entry.txt` (987 characters, under the
1000-character gate).
