# The One-Sentence Debugging Rule — make.fun entry

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/cholick0/debugging-rule-dec9/rank.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/cholick0/debugging-rule-dec9/reward.svg)](https://make.fun/bounty/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

Entry for the make.fun bounty "The One-Sentence Debugging Rule": one
debugging rule of at most 200 characters for developers and AI coding
agents.

The rule targets the unreproducible bug: capture the input, seed, and
state that trigger it, then shrink that capture by deleting pieces while
it still fails — the piece that cannot be removed localizes the cause.

`main.ts` (Node 22, stdlib only) validates the kit gate in-program
(UTF-8, 1–200 characters, not only white space), writes the rule to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), and reads
it back byte-identical. Candidate rules and the pick rationale are in
`drafts.md`; the build brief is in `prompt.txt`.
