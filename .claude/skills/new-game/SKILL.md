---
name: new-game
description: Start a new game in this engine. Asks the student about the game, then writes CLAUDE.md, DEVPLAN.md, DEVLOG.md and a .gitignore and makes the first commit. Run it once, right after cloning the engine.
disable-model-invocation: true
---

# Start a new game

The student has cloned one of the two course engines, the Object-Oriented Game Engine or the Entity Component System Game Engine, and wants to start their game in it. Learn what the game is, then write the files that every later session reads (`CLAUDE.md`, `DEVPLAN.md` and `DEVLOG.md`) and commit them. Do not write any game code in this skill.

In a team, only one person runs `/new-game`. Teammates clone the team's repository after it has been pushed.

## 1. Check the folder

- Run `git --version`. If the `git` command is not found, say so, tell the student to install Git (Git for Windows, or the Xcode command line tools on macOS), and stop.
- Run `git config user.email`. If it prints nothing, git does not know who the student is yet. Ask them to run these two commands with their own name and the email on their GitHub account, and wait until they have:
  `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`.
- Run `git status`. If the folder is not a git repository (the student downloaded a zip, for example), say so and offer to run `git init` and commit the engine as it is before going on.
- If `CLAUDE.md`, `DEVPLAN.md` or `DEVLOG.md` already exists, name it and ask before replacing it. Never overwrite one without a yes.
- Work out which engine this is. If there is a `systems/` folder and `gameengine.js` has an `addSystem` method, it is the Entity Component System engine. Otherwise it is the object-oriented engine, where each entity is an object with `update()` and `draw(ctx, game)`.
- Read `README.md`, `gameengine.js`, `main.js` and `index.html`, so that what you write in `CLAUDE.md` matches the engine as it is in this folder.

## 2. Ask about the game

Ask one question at a time, in plain text, and wait for each answer. Do not offer multiple-choice options; let the student say it in their own words. Stop early if you already have enough.

1. What is the game, in a sentence or two?
2. What does the player do? (the controls, and how you win or lose)
3. What is the first thing you want to see working on the screen?
4. Are you working alone or in a team?
5. Is there anything you already know you want or don't want? (an art style, a game it is inspired by, or a rule for how I should help you, such as "explain each change before you make it")

Then say the game back in two or three sentences, with the first three or four milestones you would put in the plan, and ask whether that is right. Change it until the student says yes. Use the student's name for the game if they gave one; otherwise ask for a working title.

## 3. Write CLAUDE.md

Fill in this outline. Keep it short, since it is read at the start of every session.

```markdown
# <Game title>

## Read first, every session
1. `DEVLOG.md`, the top entry, if there is one yet (what happened last session)
2. `DEVPLAN.md`, the milestone marked [ ACTIVE ]

## The game
<Two to four sentences from the conversation: what the game is, what the player does,
how you win or lose.>

## Engine
<Which engine this is, and three to five lines on how a game is built in it, taken from
the README. Entity Component System engine: entities are plain objects whose properties
are components; components (in components/) hold data only; systems (in systems/) do the
work each frame, in the order main.js adds them, and rendering is the last system.
Object-oriented engine: each entity is an object of a class with update() and
draw(ctx, game), added with gameEngine.addEntity(); the first entity added is drawn on top.>

## Run it
Open `index.html` in a browser (double-click it). There is no build step and nothing to
install. Reload the page after each change, and keep the browser console open to see
errors (in Chrome: F12 or Ctrl+Shift+J on Windows, Cmd+Option+J on macOS). If the keys
stop working, click the canvas.
If the game later loads JSON files with `fetch`, or reads pixels with `getImageData`, the
browser blocks that for a page opened from a file. Serve the folder instead, for example
with the VS Code Live Server extension or `python -m http.server`.

## Rules
- Plain JavaScript in the browser: no build step, no npm packages, no frameworks, no
  modules. Each new `.js` file gets its own `<script>` tag in `index.html`, before
  `main.js` and after any file it extends. <ECS engine only: put it under the matching
  comment in index.html (components, then systems, then entities).>
- Movement and timers multiply by the time since the last frame, in seconds:
  <ECS: `deltaTime` in a system's `update(deltaTime, game)` | OO: `this.game.clockTick`
  in an entity's `update()`>. It is capped at 0.05 seconds, so below 20 frames per second
  the game slows down.
- Images are queued with `ASSET_MANAGER.queueDownload(path)` in `main.js`, before
  `downloadAll`, and fetched with `ASSET_MANAGER.getAsset(path)` using the same path. The
  asset manager loads images only; sound needs support added to `assetmanager.js` first.
- <The engine's own rules, from the Engine section, as one or two bullets.>
- After a change, say which files you changed and what each change does, so the student can
  follow their own code.
- <Any rule the student gave in the conversation.>
- End each session with `/log-session`.
```

Write only the lines for this folder's engine where the outline gives both. If the student is in a team, add a rule under Rules: run `git pull` before starting work, and run `/log-session` at the end of each session so teammates have the latest code.

## 4. Write DEVPLAN.md

Turn the conversation into three or four milestones. The first one is usually the first thing the student wants to see on screen. Each milestone should take a session or two, and its "Done when" line names something the student can see in the browser.

```markdown
# <Game title> - DEVPLAN

## Milestones

### Milestone 1 - <name>  [ ACTIVE ]
- [ ] <step>
- [ ] <step>
**Done when:** <what you can see in the browser>

### Milestone 2 - <name>  [ PLANNED ]
- [ ] <step>
**Done when:** <...>

## Backlog
Small things noticed along the way, one line each, starting with fix:, feat: or idea:.
- [ ] idea: <an idea from the conversation that is not in a milestone, if there was one>
```

## 5. Write DEVLOG.md and .gitignore

Write only the header of `DEVLOG.md`. `/log-session` adds the first entry at the end of the first work session.

```markdown
# <Game title> - DEVLOG

Newest entry on top. `/log-session` adds an entry at the end of each session; old entries are not edited.
```

If the folder has no `.gitignore`, write one so that personal and system files stay out of the repository:

```
.claude/settings.local.json
.DS_Store
Thumbs.db
.vscode/
node_modules/
.env
```

## 6. Commit and push

- Commit only the new files: `git add CLAUDE.md DEVPLAN.md DEVLOG.md .gitignore`, then `git commit -m "docs: start <game title> with CLAUDE.md, DEVPLAN and DEVLOG"`.
- Run `git remote -v` and look at the owner/name of `origin`, whatever the URL form (https or `git@github.com:`, with or without `.git`).
  - If `origin` is one of the course engine repositories (`algorithm0r/Object-Oriented-Game-Engine`, `algorithm0r/Entity-Component-System-Game-Engine` or `algorithm0r/Empty--GameEngine`), do not push to it. The game needs its own GitHub repository. Ask the student to create an empty one on GitHub (no README) and give you its URL, then run `git remote rename origin engine`, `git remote add origin <its URL>` and `git push -u origin <branch>`, where `<branch>` is what `git branch --show-current` prints. The `engine` remote stays, so the student can still fetch engine updates.
  - If there is no remote, do the same without the rename.
  - If `origin` is already the student's own repository, offer to push with `git push -u origin <branch>`.
- If the push is rejected because the new repository is not empty, never force-push. Run `git pull origin <branch> --allow-unrelated-histories --no-rebase --no-edit`, then push again.
- If the push fails on authentication, stop. Ask the student to run `gh auth login`, or to run the push themselves by typing `! git push -u origin <branch>` in Claude Code. Never put a token in the remote URL.

## 7. Tell the student what happened

In a few lines: the files you wrote, whether the commit was pushed, the first milestone, and how to go on. They can start the next session by asking you to work on Milestone 1, and end each session with `/log-session`, which writes the log, commits and pushes.
