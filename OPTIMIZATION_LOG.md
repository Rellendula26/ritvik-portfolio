# Optimization log

Branch `editorial-overhaul`. Not pushed. Not deployed.

## Pass 1. References

Read the eight named sites plus Ken Shirriff's blog. mitxela and the old Blondihacks host did not return a project page. The matrix is `REFERENCE_MATRIX.md`.

Principle that changed the site: the mechanism and the photograph belong on the first page a reader sees, not only in a collapsed log.

## Pass 2. Visual audit

The production server from the previous commit was still on port 3053. I opened the logic-board page at 1440×900.

What was wrong: the first viewport was a large white card. The title appeared twice, once in the header and once in "Project at a glance." Key outcomes in the header repeated the glance. The servo video and the two board photos started below that. The signal path (Teensy, multiplexer, PWM chip, GPIO 6) existed only inside the collapsed log.

Earlier in the same session the homepage had been checked at 1920 and at 375. The intro was readable and did not overflow. Current work was a text list.

I have not screenshot every one of the 62 generated routes at all five sizes. The routes are the home page, projects, experiences, coursework, research, life and its four subpages, the research articles, the course and lab pages, and one page per project. Utility routes are `/sitemap.xml` and the not-found page. The screenshots after this pass are the check on the pages I changed.

## Pass 3. Media inventory

`MEDIA_INVENTORY.md`. 390 files under `public/`. 313 are referenced from `src/`. The unused Quantum Opus phone videos stay off the site. `content/private/` was not scanned.

No RoboRacer assets are in the repo. I did not create that project.

## Pass 4. Homepage

Current work is now a row for each lab: a photograph that was already on that project, then the sentence. Quantum Opus uses the attenuator frame already captioned on the experience page, and the sentence says the photo is not the waveform.

The endurance-sports sentence in the introduction is unchanged.

## Pass 5. Flagship diagrams

The short project page now draws the signal path, the output-enable path, and the power path when the case study already had them. That covers the logic boards, the leader arm, the bionic arm, the printer, the line-sensor imager, and Vend-A-Shoe. Vend-A-Shoe's path was added from the paragraph that was already on the page: dashboard, queue, Pi, protoboard. No new measurement.

The ECG page already had its signal-chain drawing and the Bode chart. I removed the embedded diary PDF, which was a second copy of the ten page images above it.

## Pass 6. Page composition

On-page links: Glance, Overview, Architecture, Decisions, Debugging, Results. Previous and next follow the projects index. The glance no longer repeats the project title when the page title is already on screen. Header "key outcomes" are omitted when the glance is present, because they were the same facts a second time.

## Pass 7. Visual system

Project headers and the glance card dropped the heavy drop shadow and the largest corner radius. Focus rings on links and buttons are a 2 px amber outline. The warm paper background and the serif titles stay.

## Pass 8. Storytelling

I did not restyle paragraphs that were already specific. The change is that the path sits next to the architecture section instead of under "Full engineering log."

## Pass 9. Navigation

Related-project chips were already there. Previous and next are new, including on the ECG page. The on-page links are the table of contents for the short case study.

## Pass 10. Mobile

The logic page at 390×844 had no horizontal overflow. The on-page links wrap onto a second line. The signal path stacks vertically with a down arrow, which is the phone layout of the same diagram. The nav wraps to two lines, which it already did.

## Pass 11. Performance and accessibility

The diary iframe was loading a PDF the page images already show. It is gone. Focus outlines are on links and buttons. Image alts on the new homepage row name the object in the frame.

Lighthouse is recorded below if the tool ran.

Huge videos are still the main weight. Vend-A-Shoe alone has several files over 10 MB. I did not recompress them. A schematic or a scope shot should not be crushed to chase a score, and a blind ffmpeg pass could do that.

## Pass 12. Consistency

One neighbor component, one flow component, one focus rule. The ECG page uses the same neighbor block as the other projects.

## Review cycle 1

Looked at the homepage and the logic page at 1440×900, and the logic page at 390×844.

The signal path reads. Teensy, TCA9548A, PCA9685, servos, then GPIO 6 into OE, then the power path. The board photo sits beside that text.

The homepage current-work photos were cropped. The ADAPT frame is a block diagram, and `object-cover` cut it. I switched those thumbnails to `object-contain` and made the frame a little wider. That change is in the source after the preview I screenshotted.

## Review cycle 2

Five things still weak, in order:

1. Several project pages that never had a signal path are still prose. I did not invent a diagram for them.
2. The Quantum Opus folder has unused videos. I left them off.
3. Vend-A-Shoe and a few life videos are over 10 MB. I did not recompress them.
4. The logic-board photos are still a tall stack on a phone. They are the evidence, so I left the height.
5. Lighthouse did not run. It is not part of the project scripts, and I did not want a score chase.

I fixed item 1's cousin, the cropped homepage frames. The other four stay as limits.

## Validation

`npm run build` exited 0. 62 static pages, same route set as the previous build. ESLint on the edited source files passed with no warnings. Typecheck passed before that.

Preview: http://127.0.0.1:3054 while that process is up. Home, logic, leader arm, Vend-A-Shoe, ECG, projects, and experiences returned the new markup. Logic and the leader arm and Vend-A-Shoe include "Signal path." The logic page at 390 px measured clientWidth 390 and scrollWidth 390.

Screenshots from this pass, on the machine that ran the browser: `home-current-work-1440.png`, `logic-architecture-1440.png`, `logic-mobile-390.png`, under the browser screenshot folder. They are not committed.
