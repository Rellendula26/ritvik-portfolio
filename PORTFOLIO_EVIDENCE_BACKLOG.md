# Evidence backlog

Private list of tests and photos that would make the public pages stronger. None of these are results. Do not write them onto the site until the measurement exists.

## Logic and power boards

- A photo with the Teensy, the DC-DC module, the XT60, and the fuses marked by hand or in an editor, so arrows match the silkscreen. Establishes that a reader can see the two paths. Improves the logic page.
- A table that maps each fuse marking to a branch on the power sheet, checked against the board. Establishes the protection story. Until then the markings stay unmapped.
- Servo current and rail voltage over a long run, with the meter or a log and the setup in the frame. Establishes that the 50 Hz move survives a load. One moving channel does not.
- The grip-test current, if it was ever written down. Establishes why the fuse change was sized the way it was. Do not reconstruct it from memory as a number.

## ECG

- A photo of the fabricated board, front and back, before and after soldering. Establishes that the PCB exists as an object, separate from the breadboard.
- Power-up notes: each rail, then a known input, then gain and a few frequencies on the assembled board. Establishes whether the PCB matches the 60.65 dB breadboard. It does not, until that measurement exists.
- The Stage 3 short, confirmed on the physical board and either reworked or left as a known fault with a photo. The account is already on the page and still needs his confirmation against the diary export.
- One scope capture aimed at aliasing, or a decision to lower the analog cutoff or raise the sample rate, with the before and after. Establishes whether the 160 Hz versus 100 Hz relationship shows up in the record. The page currently calls it a sampling relationship, not a measured failure.

## Vend-A-Shoe

- A short clip of one web command becoming one dispense, with the queue and the shoe both visible if that is easy to film. Establishes the path the text already describes. A 30 MB file should be compressed before it leads the page.

## Bionic arm

- One saved EMG trace from the built sensor board, with electrode placement and the gain setting in the caption. Establishes that the channel sees muscle activity. A schematic does not.
- A written choice between chip-select and daisy-chain, matching the schematic that will actually be built. Establishes the bus. The two descriptions stay in conflict until then.
- The pack voltage the main sheet and the sensing note agree on. Establishes the power path.

## Leader-follower

- A clip that shows the jitter, and a note of which joint or which packet was checked. Establishes the remaining control problem instead of only naming it.
- A meter reading at a servo plug next to the 4.8–5.0 V report. Establishes whether that report is the rail.

## Printer

- The LCD showing an angle, or a plot of commanded angle against the encoder, with the setup in the frame. Establishes feedback. The page currently says the screen does not show it.
- A caption that matches the NEMA 17 name to the motor in the photo, only after the nameplates are read.

## Line sensor

- One live scan from this board: pixel index and brightness, on the board's own 3.3 V. Establishes the readout. A stacked finger test from earlier work is not that scan.
- Angle tagged onto a scan, only if the sensor is actually turning. Establishes the panorama step. Do not draw a fake panorama.

## Quantum Opus

- A saved detector waveform, only if it can be published. Establishes the saturation check. The attenuator photo stays the public evidence until then.
