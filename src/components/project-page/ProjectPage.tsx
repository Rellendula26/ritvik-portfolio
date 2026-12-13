import type { ReactNode } from "react";
import Link from "next/link";
import ProjectMediaImage from "@/components/project-page/ProjectMediaImage";
import { BackToProjects, ProjectPageShell } from "@/components/project-page/shared";
import type { ProjectPageContent } from "@/data/project-page-content";
import { getProjectsForExperience, type Project } from "@/data/projects";
import ProjectHero from "@/components/project-page/ProjectHero";
import { getExperience } from "@/data/experiences";
import FlowDiagram from "@/components/project-page/case-study/FlowDiagram";
import ProjectNeighbors from "@/components/project-page/ProjectNeighbors";
import {
  Collapsible,
  DecisionTable,
  FailureCard,
  Prose,
  SplitRow,
  StatCallout,
} from "@/components/project-page/rhythm";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-10 scroll-mt-24 border-t border-stone-200/80 pt-8">
      <h2 className="text-display text-2xl text-stone-950">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-base leading-relaxed text-stone-800">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * One project page. The recruiter card and the six body sections stay short.
 * `log` is the existing write-up, collapsed.
 */
export default function ProjectPage({
  content,
  project,
  experienceSlug,
  log,
}: {
  content: ProjectPageContent;
  project?: Project;
  experienceSlug?: string;
  log?: ReactNode;
}) {
  const experience = experienceSlug ? getExperience(experienceSlug) : undefined;
  const related = experienceSlug
    ? getProjectsForExperience(experienceSlug).filter((item) => item.slug !== content.slug)
    : [];
  return (
    <ProjectPageShell>
      <BackToProjects />
      <nav aria-label="On this page" className="mb-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-amber-800">
        {content.overview || content.signalPath.length || content.powerPath.length ? (
          <a href="#overview" className="underline decoration-amber-300/80 underline-offset-4">How it works</a>
        ) : null}
        {content.subsystems.length || content.diagram || content.dataFlow ? (
          <a href="#architecture" className="underline decoration-amber-300/80 underline-offset-4">Architecture</a>
        ) : null}
        {content.decisionRows.length ? <a href="#decisions" className="underline decoration-amber-300/80 underline-offset-4">Decisions</a> : null}
        {content.failures.length || content.broke.length ? (
          <a href="#debugging" className="underline decoration-amber-300/80 underline-offset-4">Debugging</a>
        ) : null}
        {content.results || content.nextSteps.length ? (
          <a href="#results" className="underline decoration-amber-300/80 underline-offset-4">Results</a>
        ) : null}
      </nav>
      {project ? <ProjectHero project={project} /> : (
        <header className="overflow-hidden rounded-2xl border border-zinc-200 bg-white px-6 py-8 md:px-8">
          <h1 className="text-display text-4xl text-stone-950 md:text-5xl">{content.title}</h1>
          {content.description ? (
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-stone-700">{content.description}</p>
          ) : null}
        </header>
      )}
      {experience ? (
        <p className="mt-4 text-sm text-stone-600">
          Part of{" "}
          <Link
            href={`/experiences/${experience.slug}`}
            className="font-medium text-amber-800 underline decoration-amber-300/80 underline-offset-4"
          >
            {experience.org}
          </Link>
          , {experience.role}.
        </p>
      ) : null}

      {content.stats.length ? (
        <div className="mt-8">
          <StatCallout items={content.stats} />
        </div>
      ) : null}

      {project?.slug === "logic-pcb" ? (
        <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
          <figure className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white">
            <figcaption className="border-b border-zinc-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-amber-900">
              Servo on the logic board
            </figcaption>
            <div className="flex justify-center bg-[#1c1917]">
              <video
                src="/projects/logic-pcb/logic-servo.mp4"
                poster="/projects/logic-pcb/logic-servo-poster.jpg"
                aria-label="Hand holding a blue servo wired to the Teensy logic board"
                className="h-[420px] w-auto max-w-full object-contain"
                controls
                playsInline
                preload="metadata"
              />
            </div>
            <p className="px-4 py-3 text-sm leading-relaxed text-zinc-700">
              The one channel that moved, after the output-enable pin was driven low. The PWM frame was already 50 Hz. That rate is not what made the horn turn.
            </p>
          </figure>
          <figure className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white">
            <figcaption className="border-b border-zinc-200 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-amber-900">
              Both boards on the mat
            </figcaption>
            <div className="relative aspect-[4/3] bg-[#f7f1e8]">
              <ProjectMediaImage
                src="/projects/logic-pcb/bench-both-boards.jpg"
                alt="Two green boards on a blue mat, with a meter reading 0.000 and probes on the bench"
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <figcaption className="border-t border-zinc-200 px-4 py-3 text-sm leading-relaxed text-zinc-700">
              The connector board and the Teensy board on the bench, with the meter and probes from bring-up. The rail checks from this work are 12 V and 6 V.
            </figcaption>
          </figure>
        </div>
      ) : null}

      {project?.slug === "logic-pcb" ? (
        <section className="mt-8 rounded-2xl border border-stone-200 bg-white px-6 py-6 md:px-8">
          <h2 className="text-display text-2xl text-stone-950">What got the servo moving</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-4">
            {[
              ["Sat still", "One servo on the logic board did not move."],
              ["The chip answered", "A register write to the PWM controller read back. The multiplexer is at 0x70 and the controller at 0x40."],
              ["Enable is separate", "The outputs stay off until GPIO 6 drives the enable pin low. That pin is not another stop on the I2C bus."],
              ["It moved", "With the enable held low, one channel moved. The PWM frame was already set to 50 Hz."],
            ].map(([title, body], index) => (
              <li key={title} className="rounded-xl border border-amber-200/80 bg-[#faf8f5] px-3 py-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-900">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm font-semibold text-stone-950">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-stone-700">{body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone-600">
            The logic board in the photo has the Teensy 4.1 installed and a DC-DC module along the top. The power board takes the pack through a yellow XT60, then blade fuses and converters marked for 12 V and 5 V outputs. I metered 12 V and 6 V on this pair.
          </p>
        </section>
      ) : null}

      {content.overview || content.signalPath.length || content.powerPath.length ? (
        <Section id="overview" title="How it works">
          {content.overview ? (
            <SplitRow media={content.diagram ? undefined : content.figures[0]}>
              <Prose text={content.overview} />
            </SplitRow>
          ) : null}
          {content.signalPath.length ? (
            <div className="mt-6">
              <FlowDiagram title="Signal path" steps={content.signalPath} />
            </div>
          ) : null}
          {content.enablePath.length ? (
            <div className="mt-6">
              <FlowDiagram
                title="Output enable"
                steps={content.enablePath}
                caption="The PWM chip can be awake on the bus and still hold every servo off until this pin goes low."
              />
            </div>
          ) : null}
          {content.powerPath.length ? (
            <div className="mt-6">
              <FlowDiagram
                title="Power path"
                steps={content.powerPath}
                tone="power"
                caption="Actuator current stays on this path. The boxes above only carry commands."
              />
            </div>
          ) : null}
        </Section>
      ) : null}

      {content.subsystems.length || content.diagram || content.dataFlow ? (
        <Section id="architecture" title="System architecture">
          <SplitRow media={content.diagram ?? content.figures[1]}>
            {content.dataFlow ? <p className="text-base leading-relaxed text-stone-800">{content.dataFlow}</p> : null}
            {content.subsystems.length ? (
              <dl className="mt-3 space-y-3">
                {content.subsystems.map((item) => (
                  <div key={item.name}>
                    <dt className="text-sm font-semibold text-stone-950">{item.name}</dt>
                    <dd className="text-sm leading-relaxed text-stone-700">{item.role}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </SplitRow>
        </Section>
      ) : null}

      {content.decisionRows.length ? (
        <Section id="decisions" title="Engineering decisions">
          <DecisionTable rows={content.decisionRows} />
        </Section>
      ) : null}

      {content.contribution || content.depthNote ? (
        <Section id="implementation" title="Implementation">
          <SplitRow media={content.figures[content.diagram ? 1 : 2]} flip>
            {content.contribution ? <Prose text={content.contribution} /> : null}
            {content.depthNote ? (
              <p className="mt-3 text-base leading-relaxed text-stone-800">{content.depthNote}</p>
            ) : null}
          </SplitRow>
        </Section>
      ) : null}

      {content.failures.length ? (
        <Section id="debugging" title="Debugging and validation">
          <div className="space-y-5">
            {content.failures.map((item) => (
              <FailureCard key={item.title} {...item} />
            ))}
          </div>
        </Section>
      ) : content.broke.length ? (
        <Section id="debugging" title="Debugging and validation">
          <BulletList items={content.broke} />
        </Section>
      ) : null}

      {content.results || content.nextSteps.length ? (
        <Section id="results" title="Results and future work">
          <SplitRow media={content.resultsMedia} flip>
            {content.results ? <Prose text={content.results} /> : null}
            {content.limitations ? (
              <p className="mt-3 text-base leading-relaxed text-stone-800">
                <span className="font-medium text-stone-950">Still open. </span>
                {content.limitations}
              </p>
            ) : null}
            {content.nextSteps.length ? <BulletList items={content.nextSteps} /> : null}
          </SplitRow>
        </Section>
      ) : null}

      {related.length ? (
        <Section id="related" title="Related work">
          <ul className="flex flex-wrap gap-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  className="inline-flex rounded-full border border-stone-200 bg-white px-3 py-1.5 text-sm font-medium text-stone-800 hover:border-amber-300 hover:bg-amber-50"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {log ? <Collapsible title="Full engineering log">{log}</Collapsible> : null}
      <ProjectNeighbors slug={content.slug} />
    </ProjectPageShell>
  );
}
