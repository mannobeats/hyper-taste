# ui-director evals

One case per before/after pair in [`docs/ui-director/pairs`](../../docs/ui-director/pairs). Each
case copies the pair's `before.html` into an empty workspace as `page.html`, asks for the fix the
way a user would (without naming the skill), and grades the edited file:

- `result.md`: a judge model checks the rubric taken from the pair's "after".
- `slop-gone.md` (some cases): a regex that fails if a specific tell is still in the file.
- `skill-fired.md`: whether the agent opened ui-director. Reported, not scored.

The `NN-brief-*` cases have no starting page: the agent builds one from a short brief. They are
about different products on purpose, to see whether the skill gives each one its own look.

Each run also has a baseline arm without the skill, so `Δ` is what the skill adds.

## Run

From the repo root, with [Claude Code](https://code.claude.com/docs/en/plugin-evals):

```bash
claude plugin eval . --eval-dir evals/ui-director --scaffold --allow-tools Write Edit --runs 1 -j 4 --judge-model opus
```

Add `--case 05-landing-product` for one case. `--scaffold` is needed because the pair cases copy their
starting page with `scaffold.sh`. A full run costs model usage on your account (roughly $0.30 to
$1.50 per case and arm), so it isn't part of CI.

## See the results

Add `--keep-temp --json <file>` to the run, then turn it into a viewer (it copies each arm's page
from the kept run folders):

```bash
node evals/ui-director/collect.mjs <file>
python3 -m http.server 4321 --bind 127.0.0.1
```

Open http://localhost:4321/evals/ui-director/viewer.html. For every case it shows the scores
with and without the skill, each grader's verdict and reason, and the pages: where the agent
started, what it made without the skill, what it made with it, and the reference "after". Switch
between them with the toggle (keys 1–5), compare the two arms side by side, and step through
cases with J and K. "No gain" lists the cases where the skill added nothing, the first ones to
read.

## Do different products look different?

A score per page can't see that ten products share one look. After `collect.mjs`, this lists each
from-scratch page's typefaces and ground, with and without the skill, and what repeats:

```bash
node evals/ui-director/distinct.mjs
```

Look at the pages side by side too: a shared layout or a shared idea doesn't show in the list.

## Add a case

Add the pair to `docs/ui-director/pairs.json` and its folder first, then copy a case folder here,
change the pair id in `scaffold.sh`, and write the prompt and rubric. Write the rubric as concrete
PASS and FAIL conditions about the file, so a judge reading the HTML can decide.
