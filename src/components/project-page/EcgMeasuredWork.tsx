import CaseStudyMediaFrame from "@/components/project-page/case-study/CaseStudyMediaFrame";
import { SectionLabel } from "@/components/project-page/shared";
import type { CaseStudyMedia } from "@/data/engineering-case-study";

const MEDIA = "/projects/ecg-signal-conditioning";

function src(file: string) {
  return `${MEDIA}/${file}`;
}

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

const CHAIN = [
  ["ECG simulator", "80 BPM, about 2 mV"],
  ["Analog front end", "AD623 and two op-amp stages, about 1000×, 0.5–160 Hz, zero at 1.65 V"],
  ["Feather 1", "nRF52840 samples A0 at 200 Hz, on its battery"],
  ["BLE UART", "one notification per sample: volts,seconds"],
  ["Feather 2", "forwards each line over USB"],
  ["Python", "R-peaks, heart rate from Feather 1's timestamps"],
];

function WirelessChain() {
  return (
    <div className="mt-6">
      <div className="overflow-x-auto rounded-[1.75rem] border border-zinc-200 bg-[#f7f1e8] text-zinc-950 shadow-[0_12px_32px_rgba(0,0,0,0.06)]">
        <p className="border-b border-zinc-200 bg-gradient-to-r from-orange-50 via-white to-amber-50 px-4 py-3 text-xs font-medium text-zinc-500">
          Signal chain
        </p>
        <svg
          viewBox="0 0 1200 300"
          role="img"
          aria-labelledby="ecg-wireless-title ecg-wireless-desc"
          className="h-auto min-w-[720px] w-full"
          fill="none"
          stroke="currentColor"
        >
          <title id="ecg-wireless-title">Wireless ECG signal chain</title>
          <desc id="ecg-wireless-desc">
            ECG simulator, about 2 mV, into the three-stage analog front end, into Feather 1
            sampling A0 at 200 Hz on battery, over Bluetooth to Feather 2, over USB to Python.
          </desc>
          <defs>
            <marker
              id="ecg-wl-arrow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none" />
            </marker>
          </defs>
          <g strokeWidth="2" strokeLinejoin="round">
            <rect x="10" y="70" width="150" height="120" rx="12" />
            <rect x="210" y="70" width="210" height="120" rx="12" />
            <rect x="470" y="70" width="190" height="120" rx="12" />
            <rect x="770" y="70" width="170" height="120" rx="12" />
            <rect x="990" y="70" width="200" height="120" rx="12" />
          </g>
          <g strokeWidth="2">
            <line x1="160" y1="130" x2="206" y2="130" markerEnd="url(#ecg-wl-arrow)" />
            <line x1="420" y1="130" x2="466" y2="130" markerEnd="url(#ecg-wl-arrow)" />
            <line
              x1="660"
              y1="130"
              x2="766"
              y2="130"
              strokeDasharray="7 6"
              markerEnd="url(#ecg-wl-arrow)"
            />
            <line x1="940" y1="130" x2="986" y2="130" markerEnd="url(#ecg-wl-arrow)" />
          </g>
          <g fill="currentColor" stroke="none" textAnchor="middle">
            <text x="85" y="112" fontSize="18" fontWeight="600">
              ECG simulator
            </text>
            <text x="85" y="138" fontSize="14" opacity="0.75">
              80 BPM
            </text>
            <text x="85" y="158" fontSize="14" opacity="0.75">
              ~2 mV
            </text>
            <text x="315" y="105" fontSize="18" fontWeight="600">
              Analog front end
            </text>
            <text x="315" y="131" fontSize="14" opacity="0.75">
              AD623 + 2 op-amp stages
            </text>
            <text x="315" y="151" fontSize="14" opacity="0.75">
              ~1000×, 0.5–160 Hz
            </text>
            <text x="315" y="171" fontSize="14" opacity="0.75">
              1.65 V signal zero
            </text>
            <text x="565" y="105" fontSize="18" fontWeight="600">
              Feather 1
            </text>
            <text x="565" y="131" fontSize="14" opacity="0.75">
              nRF52840, A0 12-bit
            </text>
            <text x="565" y="151" fontSize="14" opacity="0.75">
              200 Hz + timestamp
            </text>
            <text x="565" y="171" fontSize="14" opacity="0.75">
              battery powered
            </text>
            <text x="715" y="112" fontSize="14" fontWeight="600">
              BLE UART
            </text>
            <text x="715" y="158" fontSize="13" opacity="0.75">
              volts,seconds
            </text>
            <text x="855" y="112" fontSize="18" fontWeight="600">
              Feather 2
            </text>
            <text x="855" y="138" fontSize="14" opacity="0.75">
              BLE central
            </text>
            <text x="855" y="158" fontSize="14" opacity="0.75">
              USB serial
            </text>
            <text x="1090" y="105" fontSize="18" fontWeight="600">
              Python
            </text>
            <text x="1090" y="131" fontSize="14" opacity="0.75">
              R-peak detection
            </text>
            <text x="1090" y="151" fontSize="14" opacity="0.75">
              HR from real
            </text>
            <text x="1090" y="171" fontSize="14" opacity="0.75">
              R-R timestamps
            </text>
            <text x="600" y="250" fontSize="14" opacity="0.6">
              Dashed link is wireless. Feather 1 has no cable to the computer.
            </text>
          </g>
        </svg>
      </div>
      <ol className="space-y-2 md:hidden">
        {CHAIN.map(([name, detail], index) => (
          <li
            key={name}
            className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm leading-relaxed text-zinc-800"
          >
            <span className="font-semibold text-zinc-950">
              {index + 1}. {name}.
            </span>{" "}
            {detail}
          </li>
        ))}
      </ol>
    </div>
  );
}

const WIRELESS_BLOCKS = [
  {
    title: "Feather 1, on the breadboard",
    body: "It runs from its battery, so nothing wired joins the circuit to the laptop. It samples A0 at 200 Hz, 12-bit, on the 3.6 V range, and stamps each sample with micros(). One BLE notification per sample, volts,seconds, under the name ESE2150R.",
  },
  {
    title: "Feather 2, on USB",
    body: "It finds ESE2150R by name, connects, discovers the UART service, and forwards every line at 115200. Callbacks only copy bytes into a ring buffer. loop() does the printing. Lines that start with # are status, and Python skips them.",
  },
  {
    title: "Python, ecg_hr.py",
    body: "It saves a CSV, finds the R-peaks, and computes heart rate from the timestamps Feather 1 sent. A late packet keeps the time that was sent.",
  },
];

const WIRELESS_FAILURES: Array<{
  title: string;
  saw: string;
  checked: string;
  was: string;
  took: string;
}> = [
  {
    title: "The receiving Feather froze.",
    saw: "The USB port stopped answering within a few seconds of connecting.",
    checked: "The board's own status log, one change at a time.",
    was: "Two separate causes. Printing to USB from inside a BLE callback, and starting service discovery inside the connect callback while the library was still negotiating MTU and data length. The first discovery failed. The second hung the board.",
    took: "Callbacks only queue bytes. loop() prints. Discovery waits 1 s after connect, then retries three times. If a connection attempt stalls, a watchdog starts the scan again.",
  },
  {
    title: "Another group's board took mine.",
    saw: "On demo day Feather 1's CONN LED was solid, and my central still reported connected=no.",
    checked: "Their stock central connects to the first BLE UART advert it hears. That was my Feather.",
    was: "My advert carried the UART UUID, so any stock sketch could see it. Earlier, the same 31-byte advert had also been too small for the UUID plus the name, and ESE2150R arrived as ESE21.",
    took: "Feather 1 now advertises only the name ESE2150R. The UART service is still there after they connect. My central looks up that name. A stock sketch never sees the advert.",
  },
  {
    title: "A T-wave counted as a beat.",
    saw: "The first pass on the battery file said 81.3 BPM, with one interval of 498 ms.",
    checked: "Where the file started, and what the 50% threshold was willing to call a peak.",
    was: "The capture opened on a tall T-wave. That wave crossed the threshold.",
    took: "I moved the threshold to 65% of the way from the median to the 99.5th percentile and re-ran the USB file and the battery file. Both read 80.0 BPM. I also dropped a 'timing gaps' count that was tallying ordinary sample jitter. Missing samples are expected minus received.",
  },
];

export default function EcgMeasuredWork() {
  return (
    <>
      <Section id="bench" label="Bench" title="What the breadboard measured">
        <Prose>
          <p>
            4 Dec 2026, on the breadboard, with the scope&apos;s own readouts. The Bode curve above is still the calculation for the PCB values.
          </p>
          <p>
            For the 80 BPM simulator, about 2 mV, the front-end output read 1.90 Vpp at 1.3335 Hz. The wireless USB file from that same kind of setup spans 1.07 V to 3.15 V, 2.08 Vpp including the noise, with the baseline near 1.65 V.
          </p>
        </Prose>

        <div className="mt-6 space-y-5">
          <article className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
            <div className="grid items-center gap-6 p-5 md:p-7 lg:grid-cols-2">
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950">
                  Stage 3, one sine at 10 Hz
                </h3>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-zinc-800">
                  <p>
                    10.013 Hz. Input 2.1423 mVpp, output 2.2887 Vpp. Gain is 2.2887 / 0.0021423 = 1,068 V/V, about 60.6 dB. The simple midband product of the three nominal gains is 1,092 V/V, so this point sits about 2% under that. The sine is clean, with round peaks. One passband point.
                  </p>
                </div>
              </div>
              <Figure
                aspect="aspect-[3/4]"
                media={{
                  kind: "image",
                  src: src("bench/stage3-sine.jpg"),
                  alt: "Oscilloscope showing a 10.013 Hz sine, 2.2887 Vpp out and 2.1423 mVpp in.",
                  label: "Stage 3 sine",
                  caption:
                    "Breadboard Stage 3. 10.013 Hz, 2.2887 Vpp and 2.1423 mVpp. One passband point.",
                  fit: "contain",
                }}
              />
            </div>
          </article>

          <article className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
            <div className="grid items-center gap-6 p-5 md:p-7 lg:grid-cols-2">
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950">
                  Stage 1 on the simulator
                </h3>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-zinc-800">
                  <p>
                    After a station change: 702.9 µVpp in, 32.43 mVpp out, 46.1 V/V. Nominal AD623 gain is 1 + 100k / 2.2k = 46.5. This treats the measured input as the differential voltage. A single pin measured to ground would not be enough to claim that.
                  </p>
                  <p>
                    The output is on 500 mV/div, so the heartbeat looks almost flat on that channel. The input still looks like an ECG.
                  </p>
                </div>
              </div>
              <Figure
                aspect="aspect-[3/4]"
                media={{
                  kind: "image",
                  src: src("bench/stage1-ecg.jpg"),
                  alt: "Oscilloscope on the ECG simulator, 702.9 µVpp and 32.43 mVpp.",
                  label: "Stage 1 ECG",
                  caption:
                    "Stage 1, simulator. 702.9 µVpp and 32.43 mVpp, about 46.1 V/V. Output is on 500 mV/div.",
                  fit: "contain",
                }}
              />
            </div>
          </article>

          <article className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
            <div className="grid items-center gap-6 p-5 md:p-7 lg:grid-cols-2">
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950">
                  Stage 2 hit the rails
                </h3>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-zinc-800">
                  <p>
                    10.020 Hz, 4.1506 mVpp in, 3.2678 Vpp out. The tops and bottoms are flat. A 3.3 V supply has nowhere else to go once the gain asks for more than the rails.
                  </p>
                  <p>
                    A 50 Ω generator setting into a high-impedance input can double the amplitude you think you programmed. I turned the real input down and the sine came back. I did not write down every knob between those two states.
                  </p>
                </div>
              </div>
              <Figure
                aspect="aspect-[3/4]"
                media={{
                  kind: "image",
                  src: src("bench/stage2-clipping.jpg"),
                  alt: "Oscilloscope showing a 10 Hz sine with flat peaks, 3.2678 Vpp out.",
                  label: "Stage 2 clipping",
                  caption:
                    "Stage 2, 10.020 Hz. 4.1506 mVpp in, 3.2678 Vpp out, flat peaks on a 3.3 V supply.",
                  fit: "contain",
                }}
              />
            </div>
          </article>

          <article className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
            <div className="grid items-center gap-6 p-5 md:p-7 lg:grid-cols-2">
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950">
                  Stage 1 went quiet
                </h3>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-zinc-800">
                  <p>
                    Later, Stage 1&apos;s AC output was about 665 µVpp on a flat line, after a sine test that had already worked. The meter in this photo reads 190.0 mV. I don&apos;t have a note of which node that probe was on.
                  </p>
                  <p>
                    Correct DC volts would not, by themselves, prove the AC gain. This one came back. The cause is still open.
                  </p>
                </div>
              </div>
              <Figure
                aspect="aspect-[3/4]"
                media={{
                  kind: "image",
                  src: src("bench/stage1-low-output.jpg"),
                  alt: "Oscilloscope with a nearly flat trace and a 664.9 µV peak-to-peak reading.",
                  label: "Stage 1, low output",
                  caption:
                    "Stage 1 after a working sine test. Flat trace, 664.9 µVpp on screen. Cause still open.",
                  fit: "contain",
                }}
              />
            </div>
          </article>
        </div>

        <Prose>
          <p className="mt-6">
            One earlier failure on the bench: the generator signal vanished as soon as I connected the input, and an unpowered resistance check read about 1 Ω, the same as the shorted-probe baseline. I suspected a sneak path through the audio jack or the instrument ground. I never isolated it, so I&apos;m not calling a pinout.
          </p>
        </Prose>
      </Section>

      <Section id="wireless" label="Wireless" title="From the breadboard to heart rate">
        <Prose>
          <p>
            Two Feather nRF52840 boards carry the breadboard&apos;s output to the laptop. Feather 1 samples the analog chain. Feather 2 is only a bridge. The chain is the same one above: simulator or electrodes, the instrumentation amplifier, the low-pass and the high-pass, then the Feather&apos;s analog pin.
          </p>
          <p>
            The filters are meant to pass up to about 160 Hz, and Feather 1 samples at 200 Hz. Anything above 100 Hz can fold back into the sampled record. Heart rate only needs the time between beats, which is much slower, and that is what the 80 BPM simulator check was for. Matching the shape of the analog waveform would want a lower cutoff or a faster sample clock.
          </p>
        </Prose>
        <WirelessChain />

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {WIRELESS_BLOCKS.map((block) => (
            <article
              key={block.title}
              className="rounded-[1.5rem] border border-zinc-200 bg-white p-5 shadow-[0_14px_40px_rgba(0,0,0,0.06)]"
            >
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950">{block.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-zinc-800">{block.body}</p>
            </article>
          ))}
        </div>

        <a
          href={src("ESE2150_Lab9_PartC_code.zip")}
          className="btn-lift mt-6 inline-flex items-center rounded-full border border-orange-300 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-zinc-900 shadow-sm hover:bg-orange-50"
        >
          Firmware + Python code
        </a>

        <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-zinc-800">
          <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">Heart rate</h3>
          <p>
            A 0.6 s median filter takes out the slow wander and leaves the QRS. Polarity is chosen from the trace, so an inverted lead still counts. The threshold sits 65% of the way from the median to the 99.5th percentile, and a 0.3 s refractory period (200 BPM max) stops a second count inside one beat. Heart rate is 60 / mean(R-R) over 20 intervals.
          </p>
          <p>
            I ran that first on a synthetic 80 BPM ECG with noise, baseline drift, an inverted lead, and 1% dropped samples. It returned 80.0 BPM. Then on the two wireless files below.
          </p>
          <p>
            Each of those files is 4,801 samples across 24.0 s, so the mean rate is 200.0 Hz. The times are stored to 0.1 ms, and the median gap prints as 4.9 ms. Invert that rounded median and you get about 204 Hz, which is a display quirk, not a second sample clock. The heart rate uses the R-peak timestamps.
          </p>
        </div>

        <div className="mt-6 space-y-5">
          <Figure
            aspect="aspect-[25/9]"
            media={{
              kind: "image",
              src: src("wireless/ecg-trace-battery.png"),
              alt: "Four seconds of wireless ECG from the battery-powered Feather, R-peaks 750 ms apart.",
              label: "Battery, 4 seconds",
              caption:
                "Feather 1 on battery. Four seconds, R-peaks marked 750 ms apart. Timestamps are Feather 1's.",
              fit: "contain",
            }}
          />
          <Figure
            aspect="aspect-[25/9]"
            media={{
              kind: "image",
              src: src("wireless/rr-intervals.png"),
              alt: "R-R intervals for two 24-second captures: 750 ± 0.9 ms on USB and 750 ± 1.6 ms on battery.",
              label: "R-R intervals",
              caption:
                "31 intervals in each 24 s file (32 R-peaks). USB 750 ± 0.9 ms, battery 750 ± 1.6 ms. The reported heart rate uses 20 of those intervals.",
              fit: "contain",
            }}
          />
          <Figure
            aspect="aspect-[22/9]"
            media={{
              kind: "image",
              src: src("wireless/ecg-usb-24s.png"),
              alt: "24-second wireless ECG on USB, average heart rate 80.0 BPM over 20 pulses.",
              label: "USB, 24 seconds",
              caption:
                "Both Feathers on USB. 200.0 Hz, 4,801 samples, 0 missing. Average heart rate 80.0 BPM over 20 pulses, simulator 80 BPM.",
              fit: "contain",
            }}
          />
        </div>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-800">
          The battery file, re-run with the 65% threshold, also read 80.0 BPM, with the wider interval spread in the middle plot. Same sample count, 0 missing, Feather 1 unplugged from USB.
        </p>

        <h3 className="mt-10 text-2xl font-semibold tracking-tight text-zinc-950">
          What broke going wireless
        </h3>
        <div className="mt-6 space-y-10">
          {WIRELESS_FAILURES.map((item) => (
            <article key={item.title} className="border-t border-zinc-200 pt-6">
              <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">{item.title}</h3>
              <dl className="mt-5 max-w-3xl space-y-5 text-base leading-relaxed">
                <Field label="What I saw">{item.saw}</Field>
                <Field label="What I checked">{item.checked}</Field>
                <Field label="What it was">{item.was}</Field>
                <Field label="What I took from it">{item.took}</Field>
              </dl>
            </article>
          ))}

          <article className="border-t border-zinc-200 pt-6">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
              A flat line, and a rail, with the link still up
            </h3>
            <dl className="mt-5 max-w-3xl space-y-5 text-base leading-relaxed">
              <Field label="What I saw">
                On demo day the plot sat near 1.62 V while the script still reported 4,801 samples and 0 missing. A separate capture slammed between 0 V and 3.3 V for a few seconds, then settled near the reference. That file&apos;s heart-rate number was 119.8 BPM over 6 pulses.
              </Field>
              <Field label="What I checked">
                The wireless stats on both, and where 1.62 V sits relative to the 1.65 V reference.
              </Field>
              <Field label="What it was">
                A flat line at the reference means the front end has no input. The radio was fine, and the ECG source was not. For the rail, my note is that the leads were being connected. The plot shows the overload and the recovery. It does not show the leads, so that cause is still a note, not a measurement.
              </Field>
              <Field label="What I took from it">
                The packet count can be perfect while the input is still the bare 1.65 V reference. The heart-rate number I quote is the USB file and the battery file.
              </Field>
            </dl>
            <div className="mt-5 space-y-5">
              <Figure
                aspect="aspect-[2164/1012]"
                media={{
                  kind: "image",
                  src: src("wireless/frontend-rail.png"),
                  alt: "Wireless capture that rails between 0 V and 3.3 V, then returns near 1.65 V. The title reads 119.8 BPM.",
                  label: "Front end on the rails",
                  caption:
                    "4,801 samples, 0 missing, and the trace hits 0 V and 3.3 V. The script's heart rate on this file is 119.8 BPM over 6 pulses.",
                  fit: "contain",
                }}
              />
              <Figure
                aspect="aspect-[1540/630]"
                media={{
                  kind: "image",
                  src: src("wireless/hr-105.png"),
                  alt: "Noisy wireless ECG whose detector reported 105.8 BPM against an 80 BPM simulator.",
                  label: "105.8 BPM capture",
                  caption:
                    "Another file: 200.0 Hz, 4,801 samples, 0 missing, and the detector said 105.8 BPM (+32%) against the 80 BPM simulator. The trace is noisy and then dies out. The 80.0 BPM figures above are the USB and battery captures, not this one.",
                  fit: "contain",
                }}
              />
            </div>
          </article>
        </div>

        <details className="mt-8 rounded-2xl border border-zinc-200 bg-white">
          <summary className="cursor-pointer list-none px-4 py-3 text-sm font-semibold text-zinc-950 [&::-webkit-details-marker]:hidden">
            Uploads and the bootloader
          </summary>
          <div className="space-y-3 border-t border-zinc-200 px-4 py-4 text-base leading-relaxed text-zinc-800">
            <p>
              One Feather never reset into the bootloader on its own. The upload timed out. Double-tap RESET so the NeoPixel goes green, then upload.
            </p>
            <p>
              The other Feather&apos;s older bootloader had no UF2 drive, so the CircuitPython file could not be dropped on. The bootloader update tool failed on my Mac before it wrote anything. I rewrote that peripheral as an Arduino sketch that samples A0 and sends the same BLE UART line.
            </p>
          </div>
        </details>
      </Section>
    </>
  );
}
