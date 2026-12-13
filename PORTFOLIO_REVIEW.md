# Portfolio review

## Acceptance review, December 12

Production at https://ritvikellendula.dev/ was already the pushed card pass (`76459b2`), not an older site. The eight complaints were visible there and in the local tree. This pass changed the local tree only. It is not deployed.

What was wrong on the live site, and what changed locally:

- Cards described the machine, or stopped at 20 words in the middle of a sentence. The card now keeps the whole first sentence. Flagship first sentences name what I did: 50 Hz enable, delivered dispenser, 60.65 dB measured on the breadboard, ESP32 launcher, dead pack then 12 V, first EMG board.
- Homepage experience bullets led with the unmapped fuses, the dead pack, and the melted launcher wire. Those bullets are now the work that landed. The melted-wire account stays on the BrainChild results section and the launcher page. The fuse map stays on the logic page.
- Homepage selected order and the directory order differed by the line sensor, and Vend-A-Shoe sat beside unfinished research. Both lists are now logic, Vend-A-Shoe, ECG, tennis-ball launcher, leader-follower, bionic arm. The printer and the line sensor are a separate "Still on the bench" band.
- "The hardware I'd open first" is now "Delivered and demonstrated hardware." "128 light readings" on the homepage is now "128-pixel line sensor."

Checked on the local homepage: the introduction is unchanged, selected projects render before "What I'm building," the experience bullets do not show the fuse map or the melted wire, and at 390 px `clientWidth` and `scrollWidth` are both 390. Typecheck passed. No production build and no deploy in this pass.

Master-prompt status, against the live site before this pass and the local tree after it:

| Item | Status | Evidence |
|---|---|---|
| Homepage introduction | Completed | Live and local text still matches the written intro. |
| Oscilloscope, life pages, authentic photos | Completed | Still on the homepage. No generated hardware photos. |
| Claim ledger and evidence backlog | Completed | `PORTFOLIO_EVIDENCE.md` and `PORTFOLIO_EVIDENCE_BACKLOG.md`. |
| Reference benchmarking | Completed | `PORTFOLIO_BENCHMARK.md`. Kaitlin Calimbahin's fetch had no body text, so nothing was taken from her layout. |
| Card states a contribution and a real result | Partial, advanced this pass | Logic, Vend-A-Shoe, ECG, launcher, leader, and bionic cards now do. Secondary cards were only fixed where a sentence was cut off. |
| Quantitative results on the recruiter layer | Partial | 50 Hz, 60.65 dB, 12 V, and 6 V are on the homepage. 79.964 BPM stays on the ECG page. |
| Homepage limitations vs. the engineering log | Partial, advanced this pass | Fuse map and melted wire left the homepage bullets. Both remain in the project or experience log. |
| Homepage and directory order | Completed this pass | Same six: logic, Vend-A-Shoe, ECG, launcher, leader, bionic. Printer and line sensor are "Still on the bench." |
| Three reading depths | Partial | Cards are short. Project pages still open into the full log. The logs still repeat the opening. |
| New measurements, annotated boards, powered ECG, EMG trace | Blocked | No new bench evidence. Not invented. |
| Full viewport, Lighthouse, and production build gates | Not completed | Desktop homepage and 390 px overflow were checked. 768, 1024, and a production build were not. |
| Deploy | Not completed | Local only. Live site is still `76459b2`. |

## Card pass, December 12

Flagship cards now lead with one verified outcome. The logic card is the 50 Hz move after the enable pin. The ECG card is 60.65 dB on the breadboard, then 200 Hz over BLE. Vend-A-Shoe says the unit was delivered. The directory order matches the homepage.

Recruiter scanability moves from 7 to 7.5 because the number is on the card and the sentence still says breadboard. The weighted presentation score stays about 6.9. Photographs are still not annotated, and no new measurement was added.

## Benchmark pass, December 12

Rollback is `701e762`. References fetched that day are written in `PORTFOLIO_BENCHMARK.md`. Kaitlin Calimbahin's homepage fetch returned only a Projects heading, so nothing was adapted from her pages.

The logic page now puts the servo bring-up in four steps under the photos: the servo sat still, a register write read back, GPIO 6 is the enable, one channel moved at 50 Hz. Those addresses and that pin were already in the write-up. Homepage selected projects now open with the logic boards, the ECG measurements, and the delivered dispenser.

Pixel arrows on the boards were not added. A callout that misses the silkscreen is worse than a sentence.

### Rubric, presentation only

Technical clarity 7/10. A recruiter can read what the servo path did without opening the log. The ECG numbers are still the clearest measured result on the site.

Evidence 7/10. No new measurement was added. The 79 × 89 mm outline and the Stage 3 short remain unverified.

Storytelling 7/10. The enable pin is a story with a result. Several pages still repeat that story in the glance and the log.

Diagrams 6/10. Paths are drawn. Photographs are captioned, not annotated.

Visual design 7/10. The paper look is intact. Flagship pages are still long.

Recruiter read 7/10. The first screen of the logic page is the board, the video, and the four steps.

Concision 6/10. The new block is short. The pages below it were not cut.

Voice 7/10. The homepage introduction was not rewritten.

Weighted, about 6.8/10. The earlier 6.2 was written before the purpose-first openings. This score is still a presentation score.

## Storytelling pass

The homepage introduction was left as he wrote it.

Power paths on project pages are drawn apart from the command path. The printer, line-sensor, and Vend-A-Shoe cards now say what the system does before the part numbers. The ECG page now opens with four labeled results: breadboard gain, the calculated passband, the 200 Hz wireless rate, and the fabricated board that has not been powered. The wireless diagram scrolls on a phone instead of disappearing. A short note says the analog roll-off near 160 Hz sits above the 100 Hz Nyquist frequency of a 200 Hz sample clock, and that this fold has not been measured. Heart rate does not need that bandwidth.

`PORTFOLIO_EVIDENCE.md` maps the flagship claims to the diary, the lab report, and the case studies. The 79 × 89 mm outline and the Stage 3 short are still marked unverified.

### Rubric, presentation only

Technical clarity 6/10. A recruiter can now see what the ECG work demonstrated before the schematic. Several other project pages still open on a component list inside the collapsed log.

Evidence 7/10. Numbers that are on the site have a source. The site does not pretend the PCB was tested.

Storytelling 6/10. The ECG and logic pages explain a decision. The printer and the line sensor still read closer to a bench note.

Diagrams 6/10. The ECG chain and the logic signal path exist. They are not annotated photographs.

Visual design 6/10. The warm paper look is intact. Flagship pages are still long.

Recruiter read 6/10. Cards say what he did. The first screen of a long project is still a lot of text.

Concision 5/10. Depth was kept. Repetition between the glance, the overview, and the log is still there.

Voice 7/10. The homepage is his. Project pages are plainer and more specific than a brochure.

Weighted, about 6.2/10. That is a presentation score. It does not turn the unpowered ECG board into a validated instrument.

## Homepage pass, December 11

## Homepage pass, December 11

The introduction was a tour of every lab, then a second tour in Current work, then the same machines again under Selected projects. Coursework pasted lab numbers onto the homepage. The closing band repeated the endurance point as a slogan and a row of skill chips.

The intro is Ritvik's wording: Electrical and Systems Engineering at Penn, robotics and medical technology, then the rope-climbing robot, the bionic arm, and the ECG PCB. The easy-path sentence stays. BrainChild and Quantum Opus are not in the introduction. They remain on the experience pages. Vend-A-Shoe and the detector work are finished summers, so they are not under "What I'm building."

What I'm building is one large Serpent card and two smaller cards, GRASP and ADAPT. Each card is one link. The Quantum Opus attenuator disclaimer is off the homepage. The fuse map, the missing SNSPD trace, and the unpowered ECG board stay on their own pages.

Coursework cards no longer list the comparator voltages. Those numbers are still on the course pages. The dark chip panel is now Outside engineering: dance, the two half marathons, and gifts.

Card leads that were fragments now say what he is doing. The leader arm follows a physical leader. The logic boards are boards he modified and brought up. The bionic arm line says he is designing the EMG hardware and has built the first sensor board. Eight channels remain the plan, in the next sentence on that project page.

Not pushed.

## Earlier editorial pass

Local editorial pass on branch `editorial-overhaul`. Not pushed. Not deployed.

## What changed

The homepage now opens with the work: electrical engineering at Penn, boards, firmware, robots, and medical hardware. The five places come next, each as the system and then his part in it. The line about an easy path, and endurance sports, stays after that. It is no longer the opening, and it no longer says persistence is a skill.

The selected-project line and the projects directory name the machines. The experiences index now includes Quantum Opus in the same sentence as the labs. The logic-board card says what the two boards do before the GPIO 6 fault.

The long project pages were already written as case studies: what the system is, what he did, what failed, and what is still open. I read the openings for the logic boards, the leader arm, Vend-A-Shoe, the bionic arm, the printer, and the UAV imager. They already start from the machine. Rewriting them again would mostly have rephrased facts that are already careful. The ECG page was updated in the commit under this branch and was left as its own page.

Life pages were left alone. They already sound like a person, and tying dance or running to engineering would have made them worse.

## References

All three loaded.

- https://build-its.blogspot.com/ Ben Katz. Open on the object, keep the failures, name the collaborators.
- https://www.clay-p-mcpherson.com/ Clay McPherson. One sentence of what it does, plus a result. A project can be for fun.
- https://fwachter.github.io/ Felix Wachter. A role-and-platform catalog. Used as the thing not to sound like.

No sentences were copied.

## Files

- `PORTFOLIO_VOICE.md` (new)
- `PORTFOLIO_REVIEW.md` (new)
- `src/components/HomeHeroIntro.tsx`
- `src/app/page.tsx`
- `src/app/experiences/page.tsx`
- `src/data/projects.ts` (logic board lead, and the selected-projects subtitle)

The ECG work is the earlier commit on this branch, `1afe6aa`. It is separate from the editorial commit.

## Before and after

Homepage, first sentence.

Before: "I'm an electrical engineering student at Penn, driven by curiosity."

After: "I'm an electrical engineering student at Penn. I build boards, the firmware on them, and the machines they move."

Logic board card.

Before: "The PWM chip was fine and the servo still didn't move."

After: "The power board feeds a climbing robot, and the logic board tells the servos what to do. One servo sat still until GPIO 6 went low."

## Claims that still need you

- The ECG board size, about 79 × 89 mm, is still written as your statement. It is not in the diary or the lab report.
- The Stage 3 short is your account after fabrication. It is not in the November 24 diary export.
- Whether Detkin fabricated the export that was missing C5 is still unconfirmed.
- The schematic isolator is an ISO1540. The Si8600 is a part you looked at, not a part the page calls installed.
- You modified the Serpent boards. The pages do not say you designed them.
- One ADAPT sensor board is built. Eight channels are the plan.
- Class year and the internship line are still blank on purpose.

## Missing

- No photo of the fabricated ECG board.
- No saved SNSPD waveform from the saturation check.
- No saved EMG trace.
- The logic-board fuse map is still unmapped.

## This optimization pass

`OPTIMIZATION_LOG.md` is the running record. `REFERENCE_MATRIX.md` is the sites. `MEDIA_INVENTORY.md` is the public files.

The short project pages now show the signal path, the enable path, and the power path that used to live only in the collapsed log. The homepage current-work section pairs each lab with a photograph that was already public. Project pages have on-page links and previous/next in directory order. The glance no longer repeats the page title.

## This optimization pass

`OPTIMIZATION_LOG.md` is the running record. `REFERENCE_MATRIX.md` is the sites. `MEDIA_INVENTORY.md` is the public files.

The short project pages now show the signal path, the enable path, and the power path that used to live only in the collapsed log. The homepage current-work section pairs each lab with a photograph that was already public. Project pages have on-page links and previous/next in directory order. The glance no longer repeats the page title.

## Build and checks

`npm run build` completed. 62 static pages. `./node_modules/.bin/tsc --noEmit` passed. ESLint on the four edited source files passed with no warnings.

Served at http://127.0.0.1:3053. Home, projects, the logic board, the ECG page, experiences, life, and research all returned 200. The new homepage sentences, the logic-board lead, the ECG directory line, and the Quantum Opus sentence are in the rendered HTML.

Desktop width was 1920 with no horizontal overflow. At 375 px the homepage also had no horizontal overflow. The nav wraps to two lines, which it already did. The hero photo sits under the intro.

## How to review or drop this

```
git log --oneline main..editorial-overhaul
git diff recruiter-pass...editorial-overhaul
```

To leave the branch and go back, `git checkout recruiter-pass`. The editorial commits stay on `editorial-overhaul` until you delete that branch. `content/private/` is still untracked and was not committed.

Do not push this branch until you have read the homepage and the logic and ECG pages.
