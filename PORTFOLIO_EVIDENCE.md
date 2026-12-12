# Portfolio evidence

Claims on the public pages, and where they come from. If a number is not in a source file, it is not treated as measured.

## ECG

| Claim | Kind | Source |
| --- | --- | --- |
| Course supplied the three-stage circuit. He redrew it in Altium and had it fabricated. | Ownership | ECG diary, ESE 2150 Lab 9 report, page overview |
| Breadboard passband about 60.65 dB near 20 Hz | Measured, breadboard | Lab 9 report, coauthor Alexander Ajouri. Not a PCB measurement |
| Calculated peak 60.7 dB | Calculated, PCB values, ideal op-amps | Project diary. Not the breadboard number |
| Passband about 0.5–160 Hz | Design / calculation | Stage 2 fc ≈ 159 Hz, Stage 3 high-pass. Not a swept measurement of the PCB |
| Wireless path: simulator → breadboard front end → Feather 1 at 200 Hz → BLE → Feather 2 → Python | Implemented on the breadboard | `EcgMeasuredWork.tsx`, Lab 9 Part C |
| 4,801 samples, 24.0 s, 200.0 Hz, 79.964 BPM against an 80 BPM simulator | Measured, Lab 9 report | Page overview and the lab-report section. A later re-run of a battery file prints 80.0 BPM. Other files read 105.8 and 119.8 BPM |
| PCB fabricated, not soldered, not powered | Status | Diary and page. No board photo of the fabricated PCB in the repo |
| Stage 3 resistor short, rework not done | His post-fab account | Not in the Nov 24 diary export. Flagged for him to confirm |
| Board about 79 × 89 mm | Unverified | Stated on the page. Not found in the PDFs |
| Sampling at 200 Hz with an analog roll-off near 160 Hz can fold content above 100 Hz | Inference, not a measured alias | Stated as a check, not as a scope failure |

## Serpent logic and power

| Claim | Kind | Source |
| --- | --- | --- |
| He modified the boards. He did not design the original schematic or the chassis | Ownership | `logic-pcb` case study |
| Servo path: Teensy 4.1 → TCA9548A at 0x70 → PCA9685 at 0x40, 50 Hz. GPIO 6 drives active-low OE. A register write read back. One channel moved | Bring-up | Case study, project highlights, and the logic-page bring-up block. Not a pulse-width measurement from the video |
| Metered 12 V and 6 V on V2 | Measured | Case study. Not a current log |
| Fuse markings are not mapped to branches | Open | Case study. Do not invent a fuse map |
| ISO1540 is on the schematic. Si8600 was a part he looked at, not the installed part | Boundary | Hiring-manager audit |

## Leader arm

| Claim | Kind | Source |
| --- | --- | --- |
| He did not write the original bridge. He moved the sender off a fixed IP onto a name lookup | Ownership | Leader case study |
| A still follower was a dead motor pack, then 12 V after it was replaced | Measured | Case study. Bench pair is not on SR-01 |
| Motion still jitters | Open | Case study |

## Bionic arm

| Claim | Kind | Source |
| --- | --- | --- |
| One sensor board is built. Eight channels and closed-loop gesture control are the plan | Status | `bionic-arm` case study |
| Schematics use CS1–CS8. A slide says SPI daisy-chain. Those do not match | Conflict | Case study. Do not pick one as finished |
| No saved EMG trace | Gap | Do not draw one |

## GRASP printer and line sensor

| Claim | Kind | Source |
| --- | --- | --- |
| Potentiometer commands a 5:1 NEMA 17 on an A4988 at 24 V. The LCD is supposed to show AS5600 angle and does not | Status | Printer case study. No tracking plot |
| TSL1401 is 128 pixels. Readout and BLE have not been run on this board | Status | UAV case study. Do not show a reconstructed panorama |

## Vend-A-Shoe

| Claim | Kind | Source |
| --- | --- | --- |
| Delivered. Four MG996R servos, eight LEDs, a fan, a Pi, a Supabase queue | Shipped | Vend case study. Not "four lanes" |

## Quantum Opus

| Claim | Kind | Source |
| --- | --- | --- |
| Saturation versus a bad detector, separated by attenuating the fiber path | Reasoning | Experience page. No saved waveform |
| Photo in use is three OA 5002 attenuators. One reads 30.91 dB. Two display FAIL | Photograph | `IMG_5990.jpg` caption |
