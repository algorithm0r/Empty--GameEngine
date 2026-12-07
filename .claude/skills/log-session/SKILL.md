---
name: log-session
description: Close out a work session on the game. Adds a DEVLOG entry, updates DEVPLAN and CLAUDE.md, commits, and pushes if the repository has its own remote. Run it at the end of every session.
disable-model-invocation: true
---

# Close out the session

This session is ending. Record what happened so that the student and the next session can pick up where this one stopped. Work in the game's folder. If `DEVLOG.md` or `DEVPLAN.md` is missing, say so and offer to run `/new-game` first.

## 1. See what changed

Run `git status --short` and `git diff --stat`, and `git log --oneline -20`, reading back to the most recent commit whose message starts with `session:` or `docs: start`. Together with this conversation, that is what the session did.

## 2. Add a DEVLOG entry

Put the new entry at the top of `DEVLOG.md`, under the header lines and above the newest existing entry. Never edit old entries. Use today's date and these four fields:

```markdown
## YYYY-MM-DD - <one-line topic>

**Done:** what was built or decided this session
**Changed:** files, controls or design that changed
**State:** does the game run? Say what was checked in the browser and who checked it. If nobody ran the game after the last change, write that. Name any errors in the console and any known bugs.
**Next:** what to work on next session
```

Keep it short. The next session should be able to read it in under a minute.

## 3. Update DEVPLAN.md

- Tick each step that is done (`- [x]`). Check the code, not your memory of the session.
- An abandoned step is struck through with a reason, not deleted: `~~step~~ (dropped: reason)`, or `~~step~~ -> Milestone 3` if it moved.
- Read the **Done when** line of the milestone marked `[ ACTIVE ]`. If the student has seen it working in the browser, change its token to `[ DONE YYYY-MM-DD ]` and change the next milestone's `[ PLANNED ]` to `[ ACTIVE ]`. Steps left over move to a later milestone or to the Backlog; they do not keep the milestone open. If you are not sure whether it works, ask the student.
- Add one line to the Backlog for each thing the session noticed but did not do (a bug, a small feature, an idea), in the form `- [ ] fix: ...`, `- [ ] feat: ...` or `- [ ] idea: ...`. Check that it is not already there. Tick Backlog lines the session finished.
- If the plan is running out (one milestone left, or none), ask the student what should come next and add a milestone.

## 4. Check CLAUDE.md

If the session changed something that `CLAUDE.md` states (the game idea, the controls, how to run it, the folder layout, a rule), update `CLAUDE.md` now. If the student gave a new rule for how you should work, add it under Rules. In your summary, write one line: `CLAUDE.md: updated <what>` or `CLAUDE.md: checked, no change needed`.

## 5. Commit

- Show the student `git status --short`.
- Never commit passwords, API keys, `.env` files, `.claude/settings.local.json`, `.DS_Store`, `Thumbs.db` or `.vscode/`. If one of them shows up, add it to `.gitignore`. Warn the student about any file over 50 MB, since GitHub refuses files over 100 MB.
- If nothing else looks wrong, run `git add -A`; otherwise add the files by name. Commit with a message that matches the Done line: `git commit -m "session: <short description>"`.

## 6. Push

- If `git remote` prints nothing, the commit stays on this computer. Say so, and tell the student that `/new-game` explains how to connect the game to its own GitHub repository (`git remote add origin <its URL>`).
- Look at the owner/name of `origin`, whatever the URL form (https or `git@github.com:`, with or without `.git`). If it is one of the course engine repositories (`algorithm0r/Object-Oriented-Game-Engine`, `algorithm0r/Entity-Component-System-Game-Engine` or `algorithm0r/Empty--GameEngine`), do not push. Tell the student their game needs its own GitHub repository: create an empty one, then `git remote rename origin engine` and `git remote add origin <its URL>`.
- Otherwise find the branch with `git branch --show-current`. If `git rev-parse --abbrev-ref '@{u}'` fails (no upstream) or `git ls-remote --exit-code origin <branch>` fails (the branch is not on GitHub yet), run `git push -u origin <branch>` and skip the pull. If not, run `git pull --no-rebase --no-edit` and then `git push`.
- If the pull reports a merge conflict, stop and help the student resolve it. When the conflict is in `DEVLOG.md` or `DEVPLAN.md`, keep both sides (both DEVLOG entries, newest on top), then commit the merge and push. Never force-push.
- If the push fails on authentication, stop. Ask the student to run `gh auth login`, or to run the push themselves by typing `! git push` in Claude Code. Never put a token in the remote URL.

## 7. Report

In a few lines: the DEVLOG topic, what was ticked in DEVPLAN, the `CLAUDE.md` line, the commit, and whether it was pushed.
