# Evaluation log

Purpose: record how each AI tool and model actually performed so you can compare them. Fill one row per prompt session (usually one per phase attempt).

Score: 1 = unusable, 3 = needed several fixes, 5 = worked first time.

| Date | Phase | Tool and model | What I asked (short) | Score | Limit hit? (what, when) | Bugs the AI introduced | Time spent | Notes |
| ---- | ----- | -------------- | -------------------- | ----- | ----------------------- | ---------------------- | ---------- | ----- |
|      |       |                |                      |       |                         |                        |            |       |

## Per-OS results

| Check                                    | Windows                   | macOS   | Notes                                                   |
| ---------------------------------------- | ------------------------- | ------- | ------------------------------------------------------- |
| App launches from dev and from installer | Packaged EXE smoke-tested | Pending | Windows NSIS built; interactive installer QA is pending |
| Always on top works                      | Pending                   | Pending | Run the Phase 6 manual QA checklist on each OS          |
| Resize 120x72 to fullscreen              | Pending                   | Pending | Run the Phase 6 manual QA checklist on each OS          |
| 10-min accuracy drift (seconds)          | Pending                   | Pending | Requires a timed manual run on each OS                  |
| Accuracy after sleep/wake                | Pending                   | Pending | Requires a manual sleep/wake run on each OS             |
| Alerts (sound, notification, attention)  | Pending                   | Pending | Requires interactive OS checks                          |
| Float above full-screen apps             | N/A                       | Pending | macOS-only optional setting                             |

### Phase 6 verification (2026-12-02)

- Automated checks passed: typecheck, 78 tests, and lint (three existing
  Prettier warnings remain in the keypad UI).
- `npm run build:win` produced an unsigned
  `countdown-timer-1.0.0-setup.exe` installer.
- The packaged Windows executable launched and remained running during a
  five-second smoke test.
- The macOS installer and the interactive TESTING.md section 3 checklist could
  not be run on this Windows host; both remain pending on real Windows and macOS
  systems.

## Final questions (fill in at the end)

1. Which tool and model gave the best results per unit of free quota? Why?
2. Where did the AI most often go wrong (APIs invented, platform differences, over-engineering, tests skipped)?
3. Which parts of AGENTS.md did the AI follow, and which did it ignore? What would you change?
4. Did the phase-by-phase prompts help, or did you need smaller steps?
5. How long did it take compared with your estimate? Would you do it differently next time?
6. Would you try Tauri 2 as a second build using the same PRD and engine? What would you compare?
