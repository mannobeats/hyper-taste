---
name: build
description: How to write code in any project so it stays one coherent system - read the code first, reuse what exists, build in thin tested slices, check the official docs, and finish every part a change touches. Use when implementing a feature or story, fixing a bug, adding an API, or choosing a library or dependency.
---

# Build

The outcome: code that looks like one careful person wrote the whole codebase. Every rule lives in
one place, every helper exists once, every change is complete and proven. Agents fail the other
way: they write a second version of what already exists, stop at the file they were asked about,
and call it done because it compiles.

## 1. Read before you write

- Read the task and the code it touches, then trace the real flow end to end: where data comes
  in, where it is stored, what reads it.
- Read the project's `AGENTS.md`, `CONSTRAINTS.md`, `DESIGN-SYSTEM.md` and the story. They win
  over your habits.
- List every place the change must reach: callers, tests, fixtures, types, config, exports, docs.
  That list is the scope. Features nobody asked for are not.
- Every item the user asked for is in scope too, all of them, not the first few. When a request
  has more than a couple of items, write them down in the user's words, in a file that outlives
  the session's context (the story, a plan doc, or a checklist under `tmp/`), and tick each one
  as it is done and proven. Re-read it after the context is summarized and before you report.

## 2. Reuse before you add

Search before you write. Take the first option that fully works:

1. **Already in this codebase?** A helper, component, hook, service, type, token or pattern.
   Use it the way the surrounding code does. Writing a second one is the most common way agents
   turn code into spaghetti.
2. **Almost in the codebase?** Extend the existing piece so both callers share it, instead of
   copying it. Two near-copies that must change together become one.
3. **The standard library or the platform?** Use it, unless the project has its own wrapper.
4. **An installed dependency?** Use it. Add a new dependency only when it does real work a few
   lines can't, and say why.
5. **Only then:** new code, in the project's existing structure, layers and naming.

When you do add something reusable, put it where the next person will look for it, and make
the old ad-hoc copies use it.

## 3. Keep it one system

- **One home per rule.** A business rule, a format, a magic number or a style lives in one place
  and everything else refers to it.
- **No abstraction nobody needs:** no interface with one implementation, no factory for one
  product, no wrapper that only passes calls through, no option or config for a value that never
  changes, no "for later" scaffolding. Abstractions come from the second real caller.
- **Consistent everywhere:** the same thing has the same name, the same shape and the same error
  handling in every file. Follow the codebase's conventions even where you'd choose otherwise.
- **Simple, not lazy:** the shortest correct solution, once you know everything it must touch.
  A clever one-liner that needs decoding is not simple.
- **Comments say why**, in one line, only where the code can't.

## 4. Build in thin slices

Each slice goes through every layer it needs (data, logic, UI) and works on its own:

1. **Test first, from the spec, not from the code.** Write the test from the story's acceptance
   lines (or the bug report) before the implementation exists, and run it: it must fail, for the
   reason you expect. A test written after the code tends to describe what the code does, bugs
   included, and passes anyway. Logic, parsers, money, security, data writes and every bug fix
   get one; trivial changes and pure layout don't (those are proven by looking).
2. Make it pass with the simplest code that fits the system. Never change a test to match the
   code; change it only when the spec changed, and say so.
3. **Check the test can catch a bug:** break the line it guards for a moment (flip a condition,
   return early) and see it fail. A test that still passes proves nothing.
4. Run the whole relevant suite, the type checker and the linter. Then look at the running
   result if the slice has UI (`ui-director`, `mac-app`).
5. Commit with a message that says what someone can now do.

Never leave the codebase broken between slices. If a slice grows past what you can verify in one
go, split it into smaller slices and build every one of them now. Splitting changes the order of
the work and the size of each commit or PR, never the scope: nothing moves to "later".

## 5. Ground it in the docs

APIs change. Before you use a framework feature, a config key or a library call you are not sure
about, read the official docs or the installed version's source, and use what they say for the
version this project has. Say which source you used when it matters. Never invent an API.

## 6. Prove every claim

Say only what you checked, and show how you know. Agents that read a doc, guess, or skim one file
and then report "done" or "this works" are the most expensive failure there is.

- **About the code:** you read it in this session. Cite `file:line`. Never describe code, an API
  or a config from memory or from a README when the source is there to read.
- **About behavior:** you ran it. Quote the command and the decisive line of its output (the
  test summary, the error, the response), or point to the screenshot you looked at.
- **About a library or platform:** the official docs or the installed version's source, named.
- **Real problems only:** a risk you can't show with a case, a failing check or a source is not
  a problem; don't add work for it. When the change is ready, say so.
- **Close every gap you can:** if you can run it, test it, open it or build it with the tools you
  have, do it before you report. Name only what you truly can't do yourself, and say what it
  needs: "needs your sign-in", "needs a real phone". A gap you could have closed is unfinished
  work, not a caveat; a gap you hide is a bug.
- **Before "done":** re-read the diff end to end, and re-run what proves it after the last edit,
  not before it.

## 7. Design interfaces on purpose

For an API, a module boundary or a component's props: design the contract before the code.
Name things for what they mean to the caller, keep inputs and outputs small, validate at the
boundary, return errors the caller can act on, and keep it stable once others use it (add, don't
break). Expect callers to depend on everything observable, not only what you documented.

## 8. Finish the change

- **Every caller:** grep every use of what you changed, and update each one. A bug fix goes in
  the shared code, once, not in the one caller the report named.
- **Every test, fixture and type** your change breaks is fixed, not skipped or deleted.
- **Code you move keeps** its validation, error handling and edge cases.
- **Never cut:** validation at trust boundaries, error handling that prevents data loss,
  security, accessibility, anything the user asked for.
- **A known limit** gets a one-line comment: `limit: <what>, <when to revisit>`.
- **The whole request:** never defer, trim or park an item the user asked for because the work
  got large, to keep a PR small, or to report sooner. If an item truly can't be done now, ask
  before dropping it, and never call the work done while it is missing.
- **Don't stop to ask for what was already asked.** When the user asked for the work, do it; don't
  end the turn with "Should I…?" or a menu of options. Stop and ask only for what is theirs to
  decide: a real product choice the request doesn't settle, a credential or sign-in, or an
  irreversible or outward step they haven't authorized (when they said "ship", that is
  authorized).

Before handing the change over, `deslop` removes AI-generated slop from the diff. Restructuring
code that already works is `refactor`; finding bugs in it is `review`.

## Done when

- Every item the user asked for is done and proven, or blocked on something only the user can
  give, named with what you need from them.
- You searched before writing, and nothing new duplicates something that existed.
- Every place on the scope list is updated, and the tests, types and linter pass.
- Each new test failed before the code and passes after; the full suite, types and linter pass.
- The change was seen working (tests, and the running app for anything visible).
- Your report cites the evidence (`file:line`, command output, screenshots) for every claim,
  and names only what you could not check yourself, with what it needs.
- Each slice is its own commit.
