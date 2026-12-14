# Portfolio progress

Overnight pass, December 13. Details are in `OVERNIGHT_PORTFOLIO_REVIEW.md`. Local only. Do not push unless asked.

The printer (AddLab) and the line sensor (ModLab) are a "Research at Penn" section on the homepage, the second band in the projects directory, and the first two cards on `/research`. They are not under "Still on the bench." The homepage introduction was not rewritten.

## Earlier notes

Branch `editorial-overhaul`. Rollback before the card pass that led to `5221360`: `ec1cc68` (pushed).

## Already on the branch

- Homepage introduction left as written.
- ECG page opens on breadboard gain, the analog band, 200 Hz wireless sampling, and 79.964 BPM. The fabricated board is a later stage.
- Logic page has the four-step servo bring-up under the photos.
- Power and command paths are separate diagrams.
- `PORTFOLIO_BENCHMARK.md`, `PORTFOLIO_EVIDENCE.md`, `PORTFOLIO_REVIEW.md`, and `PORTFOLIO_EVIDENCE_BACKLOG.md` exist.

## Production

https://ritvikellendula.dev/ already has the introduction, the bench, and the current-work section. It does not yet have the servo bring-up block or the card sentences from this session, because those commits are on `editorial-overhaul` and have not been merged.

## This session

- Directory order matches the homepage: logic boards, ECG, Vend-A-Shoe, bionic arm, leader-follower, printer, then the line sensor.
- Cards lead with one verified outcome in a single sentence, because the card keeps only the first sentence and cuts at 20 words. Logic: 50 Hz after the enable pin. ECG: 60.65 dB on the breadboard, then 200 Hz over BLE. Vend-A-Shoe: delivered. Printer: the screen still doesn't show the encoder. Leader: a dead pack had left the follower still.
- Two more references were read and added to the benchmark: Niko Weaver and Dhruv Bhilare. Niko's revision numbers are the useful pattern. Dhruv's pitch language and stock image are the pattern to avoid.

## Checked

Local `/projects` returned the new sentences after a dev-server restart. The file watcher was not picking up later edits, so the server was restarted again. Typecheck passed. At 390 px the projects page has no horizontal overflow (`clientWidth` and `scrollWidth` both 390). Desktop cards show the logic, ECG, Vend-A-Shoe, and bionic sentences with their status chips.

Not run this session: production build, 768 and 1024, or Lighthouse. Nothing was pushed.

## Stopped here

Further public copy would repeat the same results or invent a measurement. The backlog is the remaining work: powered ECG board, fuse map, EMG trace, printer angle on the screen, live 128-pixel scan, annotated board photo with marks he confirms.

## Acceptance pass, later December 12

Production was already `76459b2`. The complaints were in that deploy. Local changes after it are uncommitted: contribution-first cards, no mid-sentence card cut, homepage experience bullets without the fuse map or melted wire, and one order on the homepage and the directory (logic, Vend-A-Shoe, ECG, launcher, leader, bionic). Printer and line sensor are "Still on the bench." Not deployed.

## Next concrete action

When new evidence exists, add it to the matching project page and to `PORTFOLIO_EVIDENCE.md`. Do not rewrite the homepage introduction.
