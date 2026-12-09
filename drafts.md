# Drafts — The One-Sentence Debugging Rule

Judge brief in short: one sentence, one specific real trap, a concrete
same-day move (not "read the error" / "add logs"), crisp enough to recall
mid-debug, high-leverage. Gate: UTF-8, 1–200 characters, not only white
space. Character counts below are Unicode code points.

## Candidates

1. **Reproduce, then shrink (flaky / unreproducible state)** — 190 chars
   "Make the bug fail on command before fixing it: capture the input, seed, and state that trigger it, then delete pieces of it while it still fails — the piece you can't remove is your culprit."
   Trap: a bug you cannot trigger on demand, so every "fix" is unverifiable.
   Move: capture the exact triggering input/seed/state, then delta-shrink
   the capture — delete pieces while it still fails. The irreducible piece
   localizes the cause. Two concrete steps, both usable today, and the
   closing clause is the memorable hook.

2. **Silent failure (success that changed nothing)** — 194 chars
   "Distrust a green result that changed nothing: assert the side effect the code owed you — the row, file, or counter it should have moved — because silent no-ops are failures in a success costume."
   Strong trap and move, but "assert the side effect" is already the title
   of an entry in this field, so this angle is crowded; the phrasing also
   spends characters on the costume metaphor instead of mechanism.

3. **Race under load** — 179 chars
   "If it only fails under load, stop reading logic and log the order: stamp every shared-state write with who, when, and sequence number, then replay the interleaving that breaks it."
   Concrete and specific, but narrower: it only helps on the subset of bugs
   that are races, so its expected time saved on "the next real bug" is
   lower than candidate 1.

4. **Environment drift** — 163 chars
   "When it works on your machine, diff the machines before the code: print versions, env vars, and config hashes on both sides, and chase the first line that differs."
   Clean move, real trap, but it reads as a checklist most engineers
   already half-know; less of a reframe than candidate 1.

5. **Unchecked assumption** — 138 chars
   "Name the one assumption your fix depends on, then break it on purpose in a test: if the bug survives, that assumption was never the cause."
   Sharp falsification move, but it presumes you already have a fix
   hypothesis; candidate 1 helps earlier, when you cannot even trigger
   the bug.

6. **Stale state / old build** — 191 chars
   "When the code looks right but the behavior is old, suspect stale state first: print the version, cache key, and timestamp of what actually ran, because you may be debugging yesterday's build."
   Memorable closer, concrete checks, but again a narrower trap than
   candidate 1 and partly overlaps candidate 4.

7. **Shotgun fixing** — 189 chars
   "Treat every fix as an experiment: state the one variable you are changing and the result that would prove you wrong before you run it, or you will fix the bug by accident and learn nothing."
   High-leverage discipline, especially for coding agents, but it targets
   process rather than one named trap, so it risks reading as general
   advice under criterion 2.

8. **Fail louder first** — 178 chars
   "Make it fail louder before you make it pass: write the assertion that should have caught it, watch it go red for the right reason, then fix until only that assertion turns green."
   Battle-tested (regression test first) and crisp, but it assumes the
   bug is already reproducible; candidate 1 covers the harder, earlier
   problem of making it reproduce at all, and includes the shrink step
   that finds the cause.

## Pick

Candidate 1. It names the brief's first-listed trap (flaky state you
cannot reproduce), hands over a two-step mechanism a developer or agent
can run the same day (capture input/seed/state, then delete pieces while
it still fails — delta debugging in plain words), and ends on a clause
that is easy to recall mid-debug: the piece you can't remove is your
culprit. At 190 characters it fits comfortably in one sentence under the
200-character gate, and it changes the very next action on almost any
real bug, which is the brief's highest-leverage test.
