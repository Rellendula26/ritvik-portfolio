# Overnight portfolio review

Branch `editorial-overhaul`. Nothing was pushed or deployed. `content/private/` stayed untracked.

## Baseline

At `5221360` the site already had the ECG-style project hero, the homepage introduction, and cards that show the first sentence of `pageLead`. The two GRASP projects were the problem.

- Homepage band title: "What I'm building." Subtitle: "The work that is still on the bench." Two small thumbnail links, and both sentences led with what was unfinished.
- Projects directory band: "Still on the bench" / "Nozzle control and line-sensor acquisition. Both are still open."
- Selected band subtitle: "Delivered and demonstrated hardware." That band also includes the bionic arm and the leader-follower arm, which are not delivered systems.
- Research index listed the EEG, redlining, muscular dystrophy, and wage write-ups. It did not list the printer or the line sensor.
- Vend-A-Shoe's card sentence was "I delivered a shoe dispenser for a client."
- The leader-follower card sentence described what the arm is for, and the contribution was the second sentence, so the card never showed it.
- GRASP experience already named the labs. The printer work is AddLab. The line imager is ModLab. Both sit under GRASP. That mapping is in `src/data/experiences.ts`, not a guess.

## Final assessment

The printer and the line sensor now read as ongoing GRASP research. The pages still say the LCD does not show an angle, and the readout has not been run on this board. The homepage introduction was not rewritten. Dance, endurance, and the bench drawing are still there.

A recruiter who stops at the homepage sees rope-climbing electronics, the EMG board, the ECG front end, and the leader-follower arm, then client machines, then two research cards with photographs. A five-minute read still has the case-study log under each project.

## Research restructuring

- Homepage section, after selected projects and before Experience: **Research at Penn.** "Nozzle motion in AddLab, and a line sensor in ModLab. Both are GRASP." Full project cards, not the small thumbnails.
- Directory: same title, second band, large cards. "Still on the bench" and "Both are still open" are gone from those sections. The footer line about emailing if something is still on the bench was left alone. It is a contact line, not a label for the research.
- Research index leads with both projects, then the earlier write-ups. Corner labels are `01` and `02`. The first draft used the slugs as labels, and those looked like debug text on the photos.
- Experience entries already linked `multimodal-3d-printer` and `3d-imaging-uav`. The project heroes link back to the GRASP experience. The two project pages link to each other under related work.

## Project introduction changes

Printer card and hero:

> I'm working on motion control for AddLab's rotating nozzle: a geared stepper and a magnetic encoder. The sketch is split into stepper, encoder, and PID files. The screen still does not show the shaft angle.

The card shows only the first sentence. The hero shows all three. Highlights still name the 5:1 NEMA 17, the A4988, 24 V, and the AS5600, and they still say the carousel moves while the LCD does not show the angle. PID is a file in the sketch, not a tuned loop. There is no tracking plot.

Line sensor:

> I'm integrating a 128-pixel TSL1401 on an nRF54L15 so one scan can become a row of an image. On the ModLab bench, that readout is written and has not been run on this board.

No panorama, no flight, and no claim that the readout or Bluetooth has run on this board. The title stays "360° UAV Imaging" because that is the project name. The outcome line on the page still says it is not a 360° reconstruction and not a flight.

Vend-A-Shoe card:

> I built the enclosure, the harness, and the Pi worker for a client's shoe dispenser.

Leader-follower card:

> I changed the sender on a leader-follower arm so it finds the follower by name, and I traced a still arm to a dead motor pack.

## Homepage order

Selected projects, in this order: rope-climbing power and logic, bionic arm, ECG front end, leader-follower arm, Vend-A-Shoe, tennis-ball launcher.

Reason: the first four are the electrical, sensing, and robotics work. Vend-A-Shoe and the launcher are real client machines, and they follow that group. The GRASP projects are the research section rather than items 5 and 6 in the same grid, so ongoing research is not mixed into "things I can walk through" and is not buried under it.

The selected subtitle is now "Electronics, sensing, and robots I can walk through."

## Technical claims

Nothing new was measured. Qualifications that would mislead if deleted stay on the project pages: one servo channel, ECG board not powered, breadboard gain is not a PCB measurement, leader motion still jitters, one EMG board, LCD has no angle, readout not run, J-Link is the 3.3 V supply.

Homepage hover captions no longer repeat "branch current is not logged," "motion still jitters," or "eight channels are still the plan." Those facts remain on the project pages. The logic hover still says the original board was not his layout, because that is an ownership line, not a defect note.

## Evidence for the research claims

| Claim | Where it already lived |
| --- | --- |
| Printer is AddLab, on an Aerotech | GRASP experience work section and cover caption |
| 5:1 geared NEMA 17, A4988, 24 V, AS5600, STEP D3, DIR D2, pot on A0 | Printer project architecture and the GRASP deep dive |
| Sketch split into stepper, encoder, and PID files | Printer contribution and week-3 note on the page |
| LCD does not show degrees | Breadboard photo caption and highlights |
| Imager is ModLab | GRASP experience, "The imager" |
| TSL1401, 128 pixels, nRF54L15 | UAV architecture and technical notes |
| Readout and Bluetooth not run on this board | UAV highlights, challenges, and final outcome |
| Blue housing marks 5, 3, 1 are not identified as the NEMA 17 | Printer technical note. Left as written. |

## Visual changes

- Research cards use the same featured project card as the selected work, with the toolhead photo and the bench photo.
- Card descriptions use three lines instead of two, so the first sentence can finish on a phone. At 390 px both research sentences were fully visible (`scrollHeight` did not exceed the clamp).
- Printer hero is the existing two-column layout: title, the three-sentence lead, three highlights, date, focus, stack, and the carousel still.
- UAV hero photo is marked portrait so the bench shot is not letterboxed inside a 16:9 frame. The caption still says it is not the rotating mount.
- Research page images loaded through the image optimizer (`toolhead.jpg` and `setup.jpg` both had non-zero natural width).

Screenshots from this pass, after the research section existed, are in `overnight-screenshots/`. There is no before screenshot from tonight. The baseline is the copy at `5221360`, described above. `uav-hero-desktop.png` is the portrait frame from the production build. At 390 px the printer page had no horizontal overflow (`clientWidth` and `scrollWidth` both 390).

## Verification

- `./node_modules/.bin/tsc --noEmit` passed before the research commit.
- `npx eslint --max-warnings 0` passed on `src/app/page.tsx`, `src/app/research/page.tsx`, `src/data/projects.ts`, `src/data/experiences.ts`, and `src/data/page-summaries.ts` before that commit.
- Dev server at `127.0.0.1:3000`. These routes returned 200: `/`, `/projects`, both research project pages, logic, bionic, ECG, leader-follower, Vend-A-Shoe, tennis launcher, `/research`, `/research/dreamdiffusion`, `/experiences/grasp-laboratory`, `/life`, `/life/dance`, `/life/endurance`.
- Desktop homepage research section: two cards, then Experience. No horizontal overflow at 1920 px (`clientWidth` and `scrollWidth` both 1920).
- Phone homepage: `clientWidth` and `scrollWidth` both 390. Research cards stack. Nav wraps to two lines.
- Printer page at desktop: hero text matches the new lead, GRASP link is present, no horizontal overflow. The wiring drawing loaded (1024×680). Some lower images were still lazy and had not decoded when checked.
- UAV page at desktop: hero text includes the not-run sentence. No horizontal overflow at 1920.
- There is no test script in `package.json`. Tests were not run because none are defined.
- Full-project eslint was not run. `HomeHero.tsx` already fails `react-hooks/set-state-in-effect` in a `useLayoutEffect`, and that file was not part of this pass.
- 768 px, 1024 px, and Lighthouse were not run.
- Production build result is recorded at the bottom of this file after `npm run build`.

The file watcher on the dev server went stale more than once. A fetch that still showed "Delivered and demonstrated hardware" was a stale server, not a failed edit. The server was restarted, and the new strings were checked after that.

## Remaining factual ambiguities

- ECG board outline "about 79 × 89 mm" is still unverified.
- The Stage 3 short is his account after fabrication. It is not in the Nov 24 diary.
- ADAPT and SPARK start months, and employment type, are still open.
- The blue housing marks 5, 3, and 1 are not matched to the NEMA 17 or the gray motor.
- Encoder wire colors (blue A4, yellow A5) still need a pinout check.
- Whether Detkin built the Nov 24 ECG export, including the missing C5, is unknown.

## Changes intentionally rejected

- Rewriting the homepage introduction.
- Calling the printer or the imager finished, published, or flight-tested.
- A PID tracking plot, a panorama, a powered-ECG result, an EMG trace, or a fuse map.
- Generated photos, scope traces, or PCB renders.
- New dependencies.
- Pushing or deploying.
- Deleting the earlier research write-ups so the page would only show hardware.

## Recommended physical work

These are already the next steps on the project pages. The site cannot invent them.

- Printer: get a degree reading on the LCD, then log one move whose distance came from the potentiometer voltage. Write down a stall, or a current-limit and microstepping trial, if either happens. Check the encoder wire colors against the pinout.
- Imager: flash once with the J-Link and see whether it advertises. Do not power the board a second way while the J-Link is the 3.3 V supply. A live line plot comes before any angle is paired with a scan.
- ECG: power the fabricated board only after the Stage 3 short is checked. Breadboard numbers stay labeled as breadboard numbers.
- Logic: one more servo channel, or a written fuse-to-branch map, would be new evidence. Do not infer it from the silkscreen.
- Bionic arm: a saved trace from the one ADS1291 channel that is already built.

## Local commits

- `5221360` was the starting point, already pushed.
- `0df89ad` Give the GRASP printer and line sensor their own research section.
- The follow-up commit is the card line clamp, the shorter first sentences, the research-card labels, the UAV portrait frame, this file, and the screenshots.

## Production build

`npm run build` completed after the follow-up edits. Next.js 16.1.0 compiled successfully, TypeScript passed during the build, and 62 static pages were generated, including `/`, `/projects`, `/research`, `/projects/multimodal-3d-printer`, and `/projects/3d-imaging-uav`.
