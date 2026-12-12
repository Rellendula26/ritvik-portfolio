import ProjectMediaImage from "@/components/project-page/ProjectMediaImage";
import EcgBodeChart from "@/components/project-page/EcgBodeChart";
import EcgMeasuredWork from "@/components/project-page/EcgMeasuredWork";
import CaseStudyMediaFrame from "@/components/project-page/case-study/CaseStudyMediaFrame";
import ProjectBrief from "@/components/project-page/ProjectBrief";
import ProjectNeighbors from "@/components/project-page/ProjectNeighbors";
import ProjectHero from "@/components/project-page/ProjectHero";
import PageSummary from "@/components/project-page/PageSummary";
import { projectSummary } from "@/data/page-summaries";
import {
  AnchorNav,
  BackToProjects,
  ProjectPageShell,
  SectionLabel,
} from "@/components/project-page/shared";
import type { CaseStudyMedia } from "@/data/engineering-case-study";
import type { Project } from "@/data/projects";

const MEDIA = "/projects/ecg-signal-conditioning";

function src(file: string) {
  return `${MEDIA}/${file}`;
}

const NAV = [
  { id: "overview", label: "Overview" },
  { id: "measured-report", label: "Measured" },
  { id: "bench", label: "Breadboard" },
  { id: "wireless", label: "Wireless" },
  { id: "how-it-works", label: "Analog chain" },
  { id: "specs", label: "Specs" },
  { id: "decisions", label: "Decisions" },
  { id: "layout", label: "PCB" },
  { id: "drc", label: "Review" },
  { id: "performance", label: "Calculated" },
  { id: "revisions", label: "Next" },
  { id: "diary", label: "Diary" },
];

const DIARY_PAGES = Array.from({ length: 10 }, (_, index) => {
  const page = index + 1;
  const file = `diary/diary-page-${String(page).padStart(2, "0")}.jpg`;
  return {
    src: src(file),
    alt: `Project diary, page ${page} of 10.`,
  };
});

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-40">
      <SectionLabel>{label}</SectionLabel>
      <h2 className="text-display mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-zinc-950">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-2xl space-y-4 text-base leading-relaxed text-zinc-800">
      {children}
    </div>
  );
}

function Figure({
  media,
  aspect,
}: {
  media: CaseStudyMedia;
  aspect: string;
}) {
  return <CaseStudyMediaFrame media={media} className={`${aspect} w-full`} />;
}

function OpenImage({
  src: imageSrc,
  alt,
  aspect,
  sizes,
}: {
  src: string;
  alt: string;
  aspect: string;
  sizes: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-white ${aspect}`}>
      <ProjectMediaImage
        src={imageSrc}
        alt={alt}
        expandable
        className="object-contain object-center"
        sizes={sizes}
      />
    </div>
  );
}

const STAGES: Array<{
  title: string;
  body: React.ReactNode;
  equation?: string;
  image: string;
  alt: string;
  aspect: string;
}> = [
  {
    title: "Stage 1: AD623 + integrator",
    body: "The AD623 amplifies the difference between +IN and −IN and rejects anything common to both. U1A watches its output and drives the REF pin to cancel slow drift, so the output stays centred on 1.65 V while the heartbeat passes through.",
    equation: "G = 1 + 100 kΩ / 2.2 kΩ ≈ 46.5 (33 dB)",
    image: "schematic-stage1.png",
    alt: "AD623 with R4 gain resistor; U1A integrator driving REF.",
    aspect: "aspect-[865/685]",
  },
  {
    title: "Stage 2: 160 Hz low-pass + gain",
    body: "An RC filter at U1B's input rolls off everything above about 160 Hz before more gain is added. The gain resistor returns to 1.65 V, not ground, so the bias isn't amplified along with the signal.",
    equation: "fc = 1/(2π·10k·0.1µ) ≈ 159 Hz · G = 1 + 270k/12k = 23.5",
    image: "schematic-stage2.png",
    alt: "10 kΩ / 0.1 µF low-pass into a non-inverting gain stage (U1B).",
    aspect: "aspect-[810/565]",
  },
  {
    title: "Stage 3: high-pass + correction",
    body: (
      <>
        A series capacitor blocks any remaining DC. The R10 ∥ C4 feedback gives a ×2 boost at very low frequency, which undoes the dip that Stage 1&apos;s lossy integrator creates.
      </>
    ),
    equation: "(2 + sτ) / (1 + sτ), τ = 0.89 s",
    image: "schematic-stage3.png",
    alt: "High-pass at the + input, R10 ∥ C4 correction feedback (U2A).",
    aspect: "aspect-square",
  },
  {
    title: "1.65 V virtual ground",
    body: "Two 100 k resistors halve 3.3 V. U2B, wired as a follower, makes that half-supply stiff enough that the resistors tied to it can't drag it around. Every power port named 1.65V joins this net.",
    image: "schematic-virtual-ground.png",
    alt: "100 k / 100 k divider buffered by U2B onto the 1.65V net.",
    aspect: "aspect-[465/385]",
  },
];

const DECISIONS = [
  {
    title: "Gain split across three stages.",
    problem:
      "One amplifier at the full gain, about 60 dB, saturates on the electrode offset before the heartbeat shows up.",
    choice:
      "The AD623 takes the difference at about 46.5, and the two filter stages add the rest of the gain inside roughly 0.5–160 Hz.",
    tradeoff:
      "The low end is two shapes that have to cancel: Stage 1's dip, and Stage 3's boost.",
  },
  {
    title: "Signal zero at 1.65 V.",
    problem:
      "The Feather supplies one 3.3 V rail, and the op-amps cannot swing below ground.",
    choice:
      "Every stage is biased to 1.65 V, half the rail, from a divider buffered by U2B. Stage 2's gain resistor returns to that net, so the bias is not amplified with the signal.",
    tradeoff:
      "Resistors tied to an unbuffered divider will drag it, and a net that is only a name is not a voltage.",
  },
  {
    title: "A lossy integrator on REF.",
    problem: "REF has to cancel slow drift and still pass the heartbeat.",
    choice:
      "R5 across C2 cuts the lowest frequencies about in half, a 6 dB dip, and Stage 3's R10 ∥ C4 puts that back with a ×2 boost. The R/C node goes to U1A's − input, with + at 1.65 V.",
    tradeoff:
      "Neither stage is flat at the bottom by itself. Together the calculated −3 dB point is 0.53 Hz. Wiring the R/C node to + instead would latch REF to a rail.",
  },
  {
    title: "Through-hole everything.",
    problem: "I wanted a board I could solder and probe by hand.",
    choice:
      "DIP and axial/radial parts only, including a custom DIP-8 footprint for the AD623.",
    tradeoff: "A bigger board, but every joint can be soldered and probed.",
  },
  {
    title: "−IN on a header, not ground.",
    problem:
      "The lab reference grounds −IN, which only suits the single-ended sine test.",
    choice: "Route −IN to its own pin on J1.",
    tradeoff:
      "One jumper wire for the sine test, but the same board works with real electrodes.",
  },
  {
    title: "Values from parts on hand.",
    problem: "I didn't have the lab's 330 k / 0.47 µF values.",
    choice: "100 k / 3.3 µF and 270 k parts, re-checked analytically.",
    tradeoff:
      "Different time constants, but nearly the same passband as the reference (see Performance).",
  },
];

const FAILURES: Array<{
  title: string;
  saw: React.ReactNode;
  checked: string;
  was: string;
  took: React.ReactNode;
  media?: Array<{ src: string; alt: string }>;
}> = [
  {
    title: "Vin reported as GND.",
    saw: "The Vin net kept showing as GND.",
    checked: "Junction dots along one long wire.",
    was: "A single wire had merged +IN, −IN, both gain pins and ground into one net.",
    took: "Crossing wires must not get junctions, so I read the dots.",
  },
  {
    title: "“Through-hole” parts that weren’t.",
    saw: "AD623BRZ and TLV2462IDG4 in the BOM.",
    checked: "The package codes and footprints.",
    was: "Both were SOIC, and the vault part was locked.",
    took: "The footprint decides THT or SMD, not the part name, so I built a DIP-8 footprint.",
    media: [
      {
        src: src("footprint-wizard.png"),
        alt: "Altium Footprint Wizard for a DIP-8 AD623.",
      },
      {
        src: src("footprint-dip8.png"),
        alt: "DIP-8 footprint drawing for the AD623.",
      },
      {
        src: src("footprint-dip8-3d.png"),
        alt: "3D body of the DIP-8 footprint for the AD623.",
      },
    ],
  },
  {
    title: "Decoupling caps in series.",
    saw: (
      <>
        3.3 V routed <em>through</em> a capacitor into pin 8.
      </>
    ),
    checked: "The power path on each chip.",
    was: "The chip would have had no DC power.",
    took: (
      <>
        Decoupling sits <em>across</em> the rails, one cap per package.
      </>
    ),
  },
  {
    title: "A reference with no source.",
    saw: "Resistors tied to a 1.65V port.",
    checked: "What actually drove that net.",
    was: "Nothing; a label is not a voltage.",
    took: "I added the divider + follower, and now every named net gets a “who drives this?” check.",
  },
];

const GAIN_ROWS = [
  ["0.5 Hz", "57.6 dB"],
  ["10 Hz", "60.7 dB (peak, ~1086×)"],
  ["100 Hz", "59.3 dB"],
  ["160 Hz", "57.7 dB"],
];

const LAYOUT_CHIPS = [
  "Validate: 0 errors",
  "Routed: 54/54",
  "DRC electrical: 0",
  "DRC silkscreen: 6 (cosmetic)",
  "Outputs: RS-274X + NC drill",
];

const SPECS: Array<[string, string, string]> = [
  ["Supply", "3.3 V", "Feather rail. Design, not a meter reading on this PCB."],
  ["Virtual ground", "1.65 V", "R9/R12 divider, buffered by U2B. Designed."],
  ["Layers", "2", "Top and bottom copper."],
  ["Size", "about 79 × 89 mm", "Outline of the fabricated board."],
  ["Peak gain", "60.7 dB", "Calculated from the PCB values. Ideal op-amps."],
  ["Passband", "about 0.5–160 Hz", "Design target. Calculated −3 dB at 0.53 Hz and 160 Hz."],
  ["Routes", "54/54", "Situs autorouter. Not hand-routed."],
  ["Electrical DRC", "0", "Clearance, short, width, unrouted. Silkscreen still has 6."],
  ["In-amp", "AD623", "AD623ANZ, custom DIP-8. The vault part was SOIC."],
  ["Op-amps", "TLV2462", "TLV2462IP. Two packages, four amplifiers."],
  ["Assembly", "Through-hole", "Fabricated. I have not soldered it or powered it."],
];

const REVISIONS = [
  "Cut the short under the Stage 3 high-pass resistor and rebuild that network. I have not done this.",
  "Check the netlist against the pads before the next fabrication, not only the electrical DRC.",
  "Add a test point on each stage output.",
  "Put C5, the missing U2 decoupling cap, on the board and re-check the other supply pins.",
  "Fix the BOM. The diary's 10 kΩ, 0.1 μF, and 2.2 kΩ lines point at 100 kΩ, 3.3 μF, and 10 kΩ part numbers.",
  "Surface-mount parts would shrink the board. This one stayed through-hole so I could solder it.",
];

function Stage3Sketch({
  title,
  caption,
  fault,
}: {
  title: string;
  caption: string;
  fault: boolean;
}) {
  const wire = fault ? "#b91c1c" : "#1d6b5a";
  return (
    <figure className="overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-white">
      <figcaption className="border-b border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-950">
        {title}
      </figcaption>
      <svg viewBox="0 0 360 200" role="img" aria-label={caption} className="h-auto w-full bg-[#faf8f5]">
        <text x="24" y="36" fontSize="12" fill="#44403c">from Stage 2</text>
        <line x1="24" y1="52" x2="90" y2="52" stroke="#44403c" strokeWidth="2" />
        <text x="108" y="40" fontSize="12" fill="#44403c">C</text>
        <line x1="96" y1="44" x2="132" y2="44" stroke="#44403c" strokeWidth="2" />
        <line x1="96" y1="60" x2="132" y2="60" stroke="#44403c" strokeWidth="2" />
        <line x1="132" y1="52" x2="168" y2="52" stroke={wire} strokeWidth="2" />
        <polygon points="176,28 220,52 176,76" fill="#eef1ef" stroke="#1f2b2b" strokeWidth="1.5" />
        <text x="186" y="56" fontSize="11" fill="#1f2b2b">U2A</text>
        <text x="168" y="100" fontSize="12" fill="#44403c">+</text>
        <line x1="168" y1="52" x2="168" y2="128" stroke={wire} strokeWidth="2" />
        <line x1="168" y1="128" x2="250" y2="128" stroke={wire} strokeWidth="2" />
        <rect x="188" y="116" width="46" height="24" fill="#fff" stroke={wire} strokeWidth="1.5" />
        <text x="198" y="132" fontSize="11" fill="#44403c">R8</text>
        {fault ? <line x1="188" y1="128" x2="234" y2="128" stroke="#b91c1c" strokeWidth="3" /> : null}
        <line x1="250" y1="128" x2="300" y2="128" stroke={wire} strokeWidth="2" />
        <text x="304" y="132" fontSize="12" fill="#44403c">1.65 V</text>
        <text x="228" y="48" fontSize="12" fill="#44403c">out</text>
        <line x1="220" y1="52" x2="300" y2="52" stroke="#44403c" strokeWidth="2" />
      </svg>
      <p className="border-t border-zinc-200 px-4 py-3 text-sm leading-relaxed text-zinc-700">{caption}</p>
    </figure>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
        {label}
      </dt>
      <dd className="mt-1.5 text-zinc-800">{children}</dd>
    </div>
  );
}

export default function EcgSignalConditioningPage({
  project,
  embedded = false,
}: {
  project: Project;
  /** Inside the collapsed engineering log. Skips the recruiter card and the glance. */
  embedded?: boolean;
}) {
  const pdf = project.documentLink?.href ?? `${MEDIA}/ecg-project-diary.pdf`;
  const labReport = `${MEDIA}/ese2150-lab9-report.pdf`;

  const body = (
    <>
      {embedded ? null : <BackToProjects />}
      {embedded ? null : <ProjectHero project={project} />}
      {embedded ? null : (
        <div className="mt-8">
          <PageSummary {...projectSummary(project)} />
        </div>
      )}
      <AnchorNav items={NAV} />

      <div className="mt-10 space-y-12 md:space-y-14">
        <Section id="overview" label="Overview" title="A millivolt heartbeat, made readable">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["60.65 dB", "Gain I measured on the breadboard, near 20 Hz."],
              ["0.5–160 Hz", "The band the analog filters were built to pass."],
              ["200 Hz", "Samples per second, sent over Bluetooth from the breadboard."],
              ["79.964 BPM", "A 24 s wireless capture, against an 80 BPM simulator."],
            ].map(([value, note]) => (
              <div key={value} className="rounded-2xl border border-zinc-200 bg-white px-4 py-3">
                <dt className="text-base font-semibold text-zinc-950">{value}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-zinc-600">{note}</dd>
              </div>
            ))}
          </dl>
          <Prose>
            <p className="mt-6">
              A heartbeat at the skin is about a millivolt. Electrode offset and 60 Hz pickup sit on top of it, so the beat is hard to see until the circuit amplifies the signal and filters what is not the heart. I built that chain on a breadboard for ESE 2150, sent the waveform over Bluetooth, and estimated heart rate in Python.
            </p>
            <p>
              The course supplied the architecture: an AD623, then two TLV2462 stages, a loop that restores the DC level, and a 1.65 V reference made from the Feather&apos;s 3.3 V rail. One amplifier at the full gain would saturate, so the gain is split across the stages. I built and measured that circuit with Alexander Ajouri. On my own, I redrew it in Altium and took it through footprints, layout, and fabrication at Detkin.
            </p>
            <p>
              The scope photos and the heart-rate number above are the breadboard and the wireless path. The fabricated board is the same circuit, waiting for assembly and a power-up.
            </p>
          </Prose>
          <div className="mt-6 space-y-5">
            <Figure
              aspect="aspect-[960/330]"
              media={{
                kind: "image",
                src: src("ecg-signal-chain.svg"),
                alt: "Signal chain: J1 input → AD623 → 160 Hz low-pass → 0.5 Hz high-pass → J3 output, with an integrator on REF and a buffered 1.65 V reference.",
                label: "Signal chain",
                caption:
                  "Signal chain: J1 input → AD623 → 160 Hz low-pass → 0.5 Hz high-pass → J3 output, with an integrator on REF and a buffered 1.65 V reference.",
                fit: "contain",
              }}
            />
          </div>
        </Section>

        <Section id="measured-report" label="Measured" title="What the breadboard actually did">
          <Prose>
            <p>
              These numbers are from the Lab 9 report, written with Alexander Ajouri. The circuit on the bench was the breadboard.
            </p>
            <p>
              The passband reference, about 20 Hz, was 2.1505 mVpp in and 2.3180 Vpp out: 1,078 V/V, 60.65 dB. At about 100 Hz the same full circuit read 2.1255 mVpp in and 2.0063 Vpp out, 59.50 dB. About 0.5 Hz was 58.13 dB, and about 160 Hz was 57.59 dB, so the report puts the band near 0.5–160 Hz.
            </p>
            <p>
              The ECG simulator was checked at 120 BPM and 80 BPM. The output gains were 60.38 dB and 60.12 dB. For the wireless extra credit, the peripheral Feather took 12-bit readings on a 3.6 V range and sent them at 200 samples per second. A 24.0 s battery capture held 4,801 samples and read 79.964 BPM against the 80 BPM simulator.
            </p>
          </Prose>
        </Section>

        <EcgMeasuredWork />

        <Section id="specs" label="Specs" title="What the board was designed to be">
          <p className="max-w-2xl text-base leading-relaxed text-zinc-800">
            These are schematic and layout numbers. The 60.7 dB peak is the calculation on the PCB values. The 60.65 dB above is the breadboard measurement.
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SPECS.map(([label, value, note]) => (
              <div key={label} className="rounded-2xl border border-zinc-200 bg-white px-4 py-3">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">{label}</dt>
                <dd className="mt-1 text-lg font-semibold tracking-tight text-zinc-950">{value}</dd>
                <dd className="mt-1 text-sm leading-relaxed text-zinc-600">{note}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-700">
            The Lab 9 report&apos;s design table uses the course values for Stage 3, 330 kΩ and 1 μF. The PCB schematic uses 270 kΩ and 3.3 μF. The integrator is 100 kΩ and 3.3 μF on my schematic, and 330 kΩ and 0.47 μF in the lab reference. I keep those as two different builds.
          </p>
        </Section>

        <Section id="how-it-works" label="Architecture" title="Four blocks, one reference">
          <div className="space-y-5">
            {STAGES.map((stage, index) => (
              <article
                key={stage.title}
                className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.06)]"
              >
                <div className="grid items-center gap-6 p-5 md:p-7 lg:grid-cols-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-orange-300 bg-orange-100 text-sm font-semibold text-orange-900">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight text-zinc-950">
                        {stage.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-base leading-relaxed text-zinc-800">{stage.body}</p>
                    {stage.equation ? (
                      <p className="mt-4 overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-sm text-zinc-900">
                        {stage.equation}
                      </p>
                    ) : null}
                  </div>
                  <Figure
                    aspect={stage.aspect}
                    media={{
                      kind: "image",
                      src: src(stage.image),
                      alt: stage.alt,
                      label: stage.title,
                      caption: stage.alt,
                      fit: "contain",
                    }}
                  />
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="decisions" label="Decisions" title="Design decisions">
          <div className="grid gap-4 lg:grid-cols-3">
            {DECISIONS.map((decision) => (
              <article
                key={decision.title}
                className="rounded-[1.5rem] border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_rgba(0,0,0,0.06)]"
              >
                <h3 className="text-lg font-semibold tracking-tight text-zinc-950">
                  {decision.title}
                </h3>
                <dl className="mt-4 space-y-4 text-base leading-relaxed">
                  <Field label="Problem">{decision.problem}</Field>
                  <Field label="Choice">{decision.choice}</Field>
                  <Field label="Tradeoff">{decision.tradeoff}</Field>
                </dl>
              </article>
            ))}
          </div>
        </Section>

        <Section id="what-failed" label="What failed" title="What broke in the schematic">
          <div className="space-y-10">
            {FAILURES.map((item) => (
              <article key={item.title} className="border-t border-zinc-200 pt-6">
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
                  {item.title}
                </h3>
                <dl className="mt-5 max-w-3xl space-y-5 text-base leading-relaxed">
                  <Field label="What I saw">{item.saw}</Field>
                  <Field label="What I checked">{item.checked}</Field>
                  <Field label="What it was">{item.was}</Field>
                  <Field label="What I took from it">{item.took}</Field>
                </dl>
                {item.media ? (
                  <div className="mt-5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {item.media.map((shot) => (
                        <div
                          key={shot.src}
                          className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
                        >
                          <OpenImage
                            src={shot.src}
                            alt={shot.alt}
                            aspect="aspect-[4/3]"
                            sizes="(max-width: 640px) 100vw, 320px"
                          />
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-base leading-relaxed text-zinc-700">
                      Building a DIP-8 footprint for the AD623 in Altium.
                    </p>
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </Section>

        <Section id="layout" label="Layout" title="From ratsnest to Gerbers">
          <Figure
            aspect="aspect-[1805/1409]"
            media={{
              kind: "image",
              src: src("schematic-full.png"),
              alt: "Full Altium schematic of the ECG front end.",
              label: "Schematic",
              caption: "The schematic I captured in Altium. This is the board drawing, separate from the breadboard measurements above.",
              fit: "contain",
            }}
          />
          <div className="mt-6">
          <Prose>
            <p>
              Parts are grouped by chip in signal order (AD623, then U1, then U2), with the input header away from the output. Rules were set for hand fabrication: 15–30 mil traces and 14 mil clearance. The Situs autorouter completed 54 of 54 connections on two layers. I did not route this board by hand.
            </p>
            <ol className="list-decimal space-y-1 pl-5">
              <li>Schematic capture in Altium.</li>
              <li>Library check. The vault AD623 and TLV2462 were SOIC, so I switched to AD623ANZ and TLV2462IP.</li>
              <li>A DIP-8 footprint for the AD623: 60 by 100 mil pads, 35 mil holes, 100 mil pitch.</li>
              <li>Placement, then the autorouter, then electrical DRC.</li>
              <li>Gerbers and the NC drill file. Detkin fabricated the board.</li>
              <li>After it came back, I read pads against nets. That check is the next section.</li>
            </ol>
          </Prose>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Figure
              aspect="aspect-[555/635]"
              media={{
                kind: "image",
                src: src("pcb-placement.png"),
                alt: "Placement: each chip clustered with its own parts.",
                label: "Placement",
                caption: "Placement: each chip clustered with its own parts.",
                fit: "contain",
              }}
            />
            <Figure
              aspect="aspect-[566/638]"
              media={{
                kind: "image",
                src: src("pcb-routed.png"),
                alt: "Two-layer ECG front-end PCB, 54/54 nets routed. Red = top copper, blue = bottom.",
                label: "Routed",
                caption:
                  "Two-layer ECG front-end PCB, 54/54 nets routed. Red = top copper, blue = bottom.",
                fit: "contain",
              }}
            />
          </div>
          <div className="mt-5 max-w-xl">
            <Figure
              aspect="aspect-[7/3]"
              media={{
                kind: "image",
                src: src("schematic-headers.png"),
                alt: "J1 input, J2 power, J3 output headers.",
                label: "Headers",
                caption: "J1 input, J2 power, J3 output headers.",
                fit: "contain",
              }}
            />
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {LAYOUT_CHIPS.map((chip) => (
              <li
                key={chip}
                className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1 font-mono text-[11px] font-medium text-orange-900"
              >
                {chip}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="drc" label="Debugging" title="When passing DRC isn't enough">
          <Prose>
            <p>
              Electrical DRC came back clean: 0 clearance, short-circuit, width, and unrouted violations. Six silkscreen overlaps were left as cosmetic. After the board came back, I checked pads against nets by hand. A wire was still sitting under the Stage 3 high-pass resistor, so both of its terminals were on the same net.
            </p>
            <p>
              That resistor is the one from the op-amp&apos;s non-inverting input to the 1.65 V reference. With the wire across it, the pin is tied to 1.65 V and the series capacitor no longer sets the high-pass. The schematic validator and the electrical DRC did not flag it. A shorted resistor is still a legal connection.
            </p>
            <p>
              The rework I have in mind is to lift that input pin and rebuild the high-pass network above the board. I have not done it, and I have not powered the board to see the fault.
            </p>
          </Prose>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Stage3Sketch
              title="Intended"
              caption="Series capacitor into U2A +, with R8 to 1.65 V. That node is the high-pass."
              fault={false}
            />
            <Stage3Sketch
              title="On the fabricated board"
              caption="A wire under R8 puts both ends on 1.65 V, so U2A + sits on the reference."
              fault
            />
          </div>
        </Section>

        <Section id="performance" label="Calculated" title="Predicted response">
          <p className="max-w-2xl rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-sm font-medium leading-relaxed text-amber-950">
            Ideal op-amps and the PCB&apos;s component values. This curve is the calculation. Bench has the breadboard scope readouts.
          </p>
          <div className="mt-6 space-y-5">
            <Figure
              aspect="aspect-[2/1]"
              media={{
                kind: "image",
                src: src("bode-overall.png"),
                alt: "Predicted overall gain: ~60.7 dB peak, −3 dB at 0.53 Hz and 160 Hz.",
                label: "Overall",
                caption:
                  "Predicted overall gain: ~60.7 dB peak, −3 dB at 0.53 Hz and 160 Hz.",
                fit: "contain",
              }}
            />
            <Figure
              aspect="aspect-[12/5]"
              media={{
                kind: "image",
                src: src("bode-per-stage.png"),
                alt: "Gain of each stage alone.",
                label: "Per stage",
                caption: "Gain of each stage alone.",
                fit: "contain",
              }}
            />
          </div>
          <div className="mt-6 max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                Predicted gain from the component values, ideal op-amps
              </caption>
              <thead className="bg-[#f7f1e8] text-xs font-semibold uppercase tracking-[0.14em] text-zinc-600">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Frequency
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Predicted gain
                  </th>
                </tr>
              </thead>
              <tbody>
                {GAIN_ROWS.map(([frequency, gain]) => (
                  <tr key={frequency} className="border-t border-zinc-200">
                    <th scope="row" className="px-4 py-3 font-medium text-zinc-900">
                      {frequency}
                    </th>
                    <td className="px-4 py-3 text-zinc-700">{gain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-800">
            A 2 mVpp, 100 Hz test signal through this model should come out at about 1.85 Vpp, centred on 1.65 V. That 1.85 V is the calculation. The breadboard, at about 100 Hz, measured 2.0063 Vpp from a 2.1255 mVpp input.
          </p>
          <div className="mt-6">
            <EcgBodeChart />
          </div>
        </Section>

        <Section id="diary" label="Diary" title="Project diary">
          <Prose>
            <p>
              The full engineering write-up: every stage, every fix, the footprint work and the layout, as a 10-page diary in the same format as my other project journals.
            </p>
          </Prose>
          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
            {DIARY_PAGES.map((page, index) => (
              <li
                key={page.src}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
              >
                <OpenImage
                  src={page.src}
                  alt={page.alt}
                  aspect="aspect-[1105/1430]"
                  sizes="(max-width: 1024px) 50vw, 18vw"
                />
                <p className="border-t border-zinc-200 px-3 py-2 text-xs text-zinc-600">
                  Page {index + 1}
                </p>
              </li>
            ))}
          </ul>
          <a
            href={pdf}
            target="_blank"
            rel="noreferrer"
            className="btn-lift mt-6 inline-flex items-center rounded-full border border-orange-300 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-zinc-900 shadow-sm hover:bg-orange-50"
          >
            Read the full diary (PDF)
          </a>
          <a
            href={labReport}
            target="_blank"
            rel="noreferrer"
            className="btn-lift ml-3 mt-6 inline-flex items-center rounded-full border border-orange-300 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-zinc-900 shadow-sm hover:bg-orange-50"
          >
            Lab 9 report (PDF)
          </a>
        </Section>

        <Section id="revisions" label="Next" title="What I would change">
          <ul className="max-w-2xl space-y-3 text-base leading-relaxed text-zinc-800">
            {REVISIONS.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-800">
            The Nov 24 export was also missing C5, the decoupling cap on U2, and four designators were still the part values. I have not confirmed whether that export is the one Detkin fabricated.
          </p>
        </Section>

        {embedded ? null : <ProjectBrief project={project} showTitle={false} className="mt-2" />}
        {embedded ? null : <ProjectNeighbors slug={project.slug} />}
      </div>
    </>
  );

  if (embedded) return body;
  return <ProjectPageShell>{body}</ProjectPageShell>;
}
