# Portfolio benchmark

Rollback point before this pass: `701e762` on `editorial-overhaul` (pushed). Working tree was clean except untracked `content/private/`, which stays out of git. This pass does not push.

The homepage introduction is unchanged.

## What is already strong

- The intro is his, including the endurance line.
- Flagship pages say what the machine does before the part numbers.
- ECG opens on breadboard gain, the analog band, the 200 Hz wireless rate, and 79.964 BPM against an 80 BPM simulator. The fabricated board is a later stage.
- Power and command paths are drawn apart.
- The long engineering log stays, collapsed.
- The oscilloscope on the homepage is a real interaction, and its captions say which waveforms are illustrative.

## What is still weaker than the references

- No photograph has arrows on verified parts. Callouts are sentences next to the photo, because pixel labels would be guesses.
- The same result is still told in the glance, the bring-up, and the log.
- There is no measured comparison between board revisions. V1 and V2 are identified. Their size, current, or noise is not.
- Research pages do not have a publication list, because there is not one to show.

## References inspected

Fetched as markdown on December 12, 2026. I did not copy layout, sentences, or branding.

### Ethan Suttor — https://ethansuttor.com/

Homepage and the flight-controller block. The build log is linked from that page. I did not open every log entry.

1. The board is the homepage, with named parts and a status: v1 flies, v2 runs on the bench and has not flown. A size comparison (80 mm vs 55 mm) is a real revision result.
2. He puts a working board and a quantitative revision next to the portrait. Ritvik's homepage leads with a paragraph, then the bench.
3. Ritvik already separates a measured breadboard from an unpowered PCB, and he keeps a collapsed log. Ethan does not have that medical-instrument distinction to protect.
4. Worth adapting: one bring-up sequence next to the hardware, and an explicit working-versus-next-revision status.
5. Do not imitate the part-callout overlay unless the silkscreen location is known. Do not invent a board-area percentage.
6. Implemented: a four-step servo bring-up on the logic page, using the register readback, GPIO 6, and the 50 Hz move that were already in the write-up.
7. Still needs a photo he marks, and a real V1/V2 measurement if one exists.

### Evan Zhang — https://evanrzhang.github.io/

Homepage, featured projects, and the publications list. Project subpages were not opened one by one.

1. Each robot is an application first (pipeline leak, cardiac assist, depth-rated limbs), then the paper or patent that exists.
2. The publication block is the credibility. Ritvik cannot copy that structure without papers.
3. Ritvik is more careful about what a measurement is. Evan's page states field accuracy and awards he actually has. Ritvik's pages refuse numbers he does not have.
4. Worth adapting: say what the machine is for in the first clause. GRASP and ADAPT already do this more than they did.
5. Do not add a patents or awards section.
6. No new research claims. The research index already labels preprint, review, and SSRN.
7. A real EMG recording, or a printer angle on the LCD, would be the artifact that plays the role a paper plays on his site.

### Lucas Krippendorff — https://lucaskrippendorff.com/

Homepage project list. Individual project pages were not fetched separately. The tradeoffs are in the cards: 9 V versus AA, an adder that is faster and leaks more, an arm shelved when friction beat the motors.

1. A limitation is the result of a decision, stated once.
2. His cards carry the tradeoff. Ritvik's cards are shorter and the tradeoff often waits for the project page.
3. Ritvik's hardware is further along on a client machine and a measured ECG than a shelved arm. The voice is already closer to a person than to a résumé.
4. Worth adapting: one decision and what happened, not a list of open tests.
5. Do not copy his biography or the music project.
6. The servo card is that shape: the chip answered, the enable was still off, then one channel moved.
7. A current number from the grip-test fault would let the fuse decision read the way his leakage number does. That number is not in the notes.

### Kaitlin Calimbahin — https://kaitlin-calimbahin.com/

The fetch returned a page whose readable text was only a Projects heading. I did not inspect a project page, so I am not adapting a layout from this site.

### Marcelo Deras — https://www.marceloderas.net/

Homepage. Projects are named like schematic files, and the chrome mimics a PCB tool, including a DRC line.

1. The interface says "I live in the board file" without a paragraph of tools.
2. It is more distinctive than a paper editorial page.
3. Ritvik's photographs and the oscilloscope already do that job in his own palette. A fake DRC badge would fight the ECG page, where a real DRC miss matters.
4. Nothing from the chrome.
5. Do not restyle the site as an EDA window.
6. No visual copy.
7. None.

### Jamie Kang — https://jamiekang.dev/

Homepage and the expanded project blocks, including the buck converter, the piano robot, and the haptic knob.

1. Domain, contribution, and a photo of the board sit in one scan. Debugging is a revision of the board, with the before and after renders.
2. The project directory is easier to scan than a long case study.
3. Ritvik's pages go deeper on one fault, and they label calculated versus measured. Jamie's efficiency claim is a sentence. Ritvik's 60.65 dB has the input and output voltages next to it.
4. Worth adapting: keep the card to one contribution sentence. Board revisions only when both photos exist.
5. Do not add a skills matrix or a miss-rate he did not measure.
6. Homepage selected order now follows evidence: logic bring-up, ECG measurements, the delivered dispenser, then the arm, the leader, and the printer.
7. A before/after of the ECG rework needs the rework to be done.

### Thomas Tran — https://tommytt427.github.io/index.html

Homepage only.

1. One sentence holds the board, the hard part, and a number from a test (a landing under 5 m, a 9.6 dB link fix).
2. The result is in the card, not only on the project page.
3. Ritvik's cards now say the machine. They still omit the 60.65 dB and the 50 Hz move, on purpose, so a card is not a spec sheet.
4. A single verified number can live in a card when it is the result. The ECG card can stay a sentence. The page already leads with the number.
5. Do not compress the ECG into a landing-style boast. The board is not powered.
6. No new numbers on cards.
7. A powered-board gain would be the sentence this format wants.

### Isaiah Ramirez — https://isaiahpatrick2003.github.io/

Homepage only.

1. Featured work is separated from projects that are still CAD, and one older project says the artifacts are gone.
2. The status labels are blunt.
3. Ritvik already refuses to show a panorama he has not captured, which is stricter than a "planned" badge.
4. Status belongs in one line, not in every paragraph.
5. Do not adopt the headline style.
6. Limits stay in the results section. The openings lead with what worked.
7. None beyond photos he can take.

### Rea Ahuja — https://reaahuja.github.io/WebPortfolio/

Homepage and the battery-stack capstone block.

1. An in-progress capstone says what success would look like and states that no prototype result exists yet.
2. The proposed-versus-measured split is explicit.
3. Ritvik's ECG page already makes that split. Rea's page is more software-heavy than the portfolios this site is aiming at.
4. Worth adapting: a short "what the next test would show" list, already present as next steps, without calling those tests done.
5. Do not add a GPA, a cycle-count badge, or a competition medal.
6. The evidence backlog is that list, off the public page.
7. The tests themselves.

## Hiring-manager simulations

These are structured reads of the current pages, not interviews with those people.

Recruiter, 20 seconds. The intro says electrical engineering, robotics, medical technology, and three projects. The next click is the rope-climbing boards, the ECG, or the bionic arm. What can stay unclear is which of those is finished. The ECG metrics answer that if they click.

Senior electrical engineer. The ECG gain, the split between breadboard and PCB, and the DRC miss are the questions they can ask. The servo enable pin is the other one. Skepticism lands on any sentence that sounds like the fabricated board was measured. The page says it was not.

Robotics engineer. The leader arm, the dispenser, and the servo path show integration. Jitter and the unmapped fuses are the honest openings for a question. The site does not claim the robot climbed.

Medical device engineer. EMG is explained as a small skin voltage before the converter. One board is built. There is no clinical claim and no saved trace. That is the right size of the claim.

Research engineer. Quantum Opus is a hypothesis test with attenuation. GRASP is a nozzle angle and a 128-pixel line. Neither is dressed up as a paper.

### Niko Weaver — https://nikoweaver.github.io/

Homepage and the project list. Individual project pages were not opened.

1. A revision has a number: predicted thrust goes from 1.3 kg to 2.5 kg, and a rocket flight is described as a rapid unscheduled disassembly after half the engines lit.
2. The card is the result. Ritvik's cards were still the setup.
3. Ritvik does not put a phone number on the homepage, and he does not treat a simulation as a flight.
4. A measured before-and-after belongs on a card when both numbers exist.
5. Do not publish a personal phone number. Do not turn a simulated drag cut into a flight result.
6. Flagship cards now lead with a verified outcome: 50 Hz servo motion, 60.65 dB breadboard gain, a delivered dispenser.
7. A V1 versus V2 electrical measurement is still missing, so there is no thrust-style comparison to print.

### Dhruv Bhilare — https://dhruvbhilare.github.io/

Homepage project list. The hero image in the page metadata is an Unsplash URL, not a photo of his hardware.

1. Each project names what he built. AirMo says he designed the PCB.
2. Little. The descriptions read like product copy.
3. Ritvik's pages already separate measured, fabricated, and planned, and they use his own photographs.
4. Nothing from the wording.
5. Do not use stock photos, "patent-pending" as a credential, or phrases like "redefines" and "push the boundaries."
6. No copy.
7. None.

## This pass

- Servo bring-up is a four-step block under the photos on the logic page.
- Homepage selected order follows measured and delivered work, not the lab name.
- Benchmark, evidence backlog, and the review note are in the repo.
- Pixel annotations, a V1/V2 size comparison, and a powered ECG measurement were not invented.
