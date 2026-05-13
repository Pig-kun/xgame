# Reasonix Working Knowledge

> Generated from filesystem inspection. Project is in early planning phase.

## Stack

- No language, framework, or runtime yet — waiting on scaffold.
- Remote origin: `https://github.com/Pig-kun/xgame.git` ([.git/config](.git/config:7)).

## Layout

- `.git/` — version control metadata; `main` branch tracked against origin.
- `idea.md` — project requirements document in Chinese.

## Project Plan (from [idea.md](idea.md))

- **App type:** WeChat Mini Program (微信小程序).
- **Game:** Flood-fill color puzzle — N×M grid, 3–4 colors, fixed steps per
  level, flood from top-left to fill entire board to a target color.
- **Scope:** 50 levels with increasing difficulty.
- **Feature:** Ad-watch / share-to-chat revive mechanic — grants extra steps.
- **Git workflow:** Commit after each feature with descriptive messages.

## Commands

- No build/test/lint/format/dev scripts defined (no manifest exists).
- `git` operations work from root.

## Conventions

- **Commit message:** Chinese commit messages describing the feature just
  completed ([idea.md](idea.md:1)).

## Watch out for

- The working tree is empty — no scaffold, no manifest, no source code yet.
- No `.gitignore` exists; generated artifacts will be tracked.
- WeChat Mini Program scaffold (`project.config.json`, `app.js`, `app.json`,
  `app.wxss`, pages/) needs to be created first before any game logic.
