import type { ReactNode } from "react";
import Link from "next/link";
import ProjectMediaImage from "@/components/project-page/ProjectMediaImage";
import ProjectCardVisual from "@/components/visuals/ProjectCardVisual";
import { BackToProjects, ProjectPageShell } from "@/components/project-page/shared";
import type { CaseStudyMedia } from "@/data/engineering-case-study";
import type { ProjectPageContent } from "@/data/project-page-content";
import { getProjectsForExperience, type Project, type ProjectMedia } from "@/data/projects";
import ProjectBrief from "@/components/project-page/ProjectBrief";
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

function MediaFrame({ media, priority = false }: { media: ProjectMedia | CaseStudyMedia; priority?: boolean }) {
  if (media.kind === "visual" && "visualId" in media) {
    return <ProjectCardVisual visualId={media.visualId} className="h-full w-full" />;
  }

  if (media.kind === "video") {
    return (
      <video
        src={media.src}
        className="h-full w-full object-contain object-center bg-[#070707]"
        controls
        playsInline
        preload="metadata"
        poster={"poster" in media ? media.poster : undefined}
      />
    );
  }

  const contain = "fit" in media && media.fit === "contain";
  return (
    <ProjectMediaImage
      src={media.src}
      alt={media.alt}
      priority={priority}
      expandable={contain}
      className={contain ? "object-contain object-center bg-white" : "object-cover object-center"}
      sizes="(max-width: 768px) 100vw, 720px"
    />
  );
}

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
  const meta = [content.role, content.dates, content.status, content.org].filter(Boolean);
  const showHero =
    project?.slug !== "logic-pcb" &&
    Boolean(content.hero && (content.hero.kind === "visual" || ("src" in content.hero && content.hero.src)));

  return (
    <ProjectPageShell>
      <BackToProjects />
      <nav aria-label="On this page" className="mb-6 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-amber-800">
        {project?.brief ? <a href="#at-a-glance" className="underline decoration-amber-300/80 underline-offset-4">Glance</a> : null}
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
      <header className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <div
          className={[
            "grid gap-8 px-6 py-8 md:px-8 md:py-10",
            showHero ? "lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)] lg:items-start" : "",
          ].join(" ")}
        >
          <div className="min-w-0">
            <h1 className="text-display text-4xl text-stone-950 md:text-5xl">{content.title}</h1>
            {content.description ? (
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-stone-700">{content.description}</p>
            ) : null}
            {meta.length ? (
              <p className="mt-4 text-sm font-medium text-stone-600">
                {content.role ? <span>{content.role}</span> : null}
                {content.role && (content.dates || content.status || content.org) ? " · " : null}
                {content.dates ? <span>{content.dates}</span> : null}
                {content.dates && (content.status || content.org) ? " · " : null}
                {content.status ? <span>{content.status}</span> : null}
                {content.status && content.org ? " · " : null}
                {content.org && experience ? (
                  <Link
                    href={`/experiences/${experience.slug}`}
                    className="text-amber-800 underline decoration-amber-300/80 underline-offset-4"
                  >
                    {content.org}
                  </Link>
                ) : content.org ? (
                  <span>{content.org}</span>
                ) : null}
              </p>
            ) : null}
            {content.stack.length ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {content.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-amber-200 bg-amber-50/80 px-3 py-1 text-xs text-stone-800"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
            {content.bullets.length && !project?.brief ? (
              <div className="mt-5">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-900">Key outcomes</h2>
                <BulletList items={content.bullets} />
              </div>
            ) : null}
            {content.links.length ? (
              <ul className="mt-5 flex flex-wrap gap-2">
                {content.links.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-lift inline-flex rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-stone-800 hover:border-amber-300 hover:bg-amber-50"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          {showHero && content.hero ? (
            <figure className="overflow-hidden rounded-2xl border border-stone-200 bg-[#f7f1e8]">
              <div
                className={
                  content.hero.kind === "image" && "portrait" in content.hero && content.hero.portrait
                    ? "relative aspect-[3/4] max-h-[32rem]"
                    : "relative aspect-video"
                }
              >
                <MediaFrame media={content.hero} priority />
              </div>
              {"caption" in content.hero && content.hero.caption ? (
                <figcaption className="border-t border-stone-200 px-4 py-3 text-xs leading-relaxed text-stone-600">
                  {content.hero.caption}
                </figcaption>
              ) : null}
            </figure>
          ) : null}
        </div>
      </header>

      {project?.brief ? <ProjectBrief project={project} showTitle={false} className="mt-8" /> : null}

      {content.stats.length ? (
        <div className="mt-8">
          <StatCallout items={content.stats} />
        </div>
      ) : null}

      {project?.slug === "logic-pcb" ? (
        <div className="mt-8 grid items-start gap-4 lg:grid-cols-3">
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
              A servo wired back to the logic board. This is the channel that moved once the output-enable pin was driven low.
            </p>
          </figure>
          <figure className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white">
            <div className="relative h-[420px] bg-[#f7f1e8]">
              <ProjectMediaImage
                src="/projects/logic-pcb/logic-populated.jpg"
                alt="Logic board on a blue bench mat, with a Teensy 4.1 installed and a DC-DC module at the top"
                className="object-contain object-center"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <figcaption className="border-t border-zinc-200 px-4 py-3 text-sm leading-relaxed text-zinc-700">
              The V2 logic board I brought up. The Teensy 4.1 is installed, and a DC-DC module sits at the top of the board.
            </figcaption>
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
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <figcaption className="border-t border-zinc-200 px-4 py-3 text-sm leading-relaxed text-zinc-700">
              The connector board and the Teensy board on the bench, with the meter and probes from bring-up. The rail checks from this work are 12 V and 6 V.
            </figcaption>
          </figure>
        </div>
      ) : project?.heroFrames && project.heroFrames.length > 1 ? (
        <div className="mt-8 grid items-start gap-4 md:grid-cols-2">
          {project.heroFrames.map((frame) => (
            <figure key={frame.src} className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white">
              <div className="relative aspect-[4/3] bg-[#f7f1e8]">
                <ProjectMediaImage
                  src={frame.src}
                  alt={frame.alt}
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="border-t border-zinc-200 px-4 py-3 text-xs text-zinc-700">{frame.label}</figcaption>
            </figure>
          ))}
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
              ["It moved", "With the enable low and the frame at 50 Hz, one channel moved."],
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
