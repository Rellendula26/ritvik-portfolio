import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CoverFrame from "@/components/media/CoverFrame";
import ExperienceCard from "@/components/ExperienceCard";
import HomeHero from "@/components/HomeHero";
import ProjectCard from "@/components/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { COURSES, courseHref } from "@/data/coursework";
import { FEATURED_EXPERIENCES } from "@/data/experiences";
import {
  HOMEPAGE_SELECTED_PROJECTS,
} from "@/data/projects";

export default function Home() {
  return (
    <div className="min-h-screen">
      <script
        dangerouslySetInnerHTML={{
          __html:
            '(function(){try{var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var seen=sessionStorage.getItem("bench-powered")==="1";if(!reduce&&!seen)document.documentElement.setAttribute("data-boot","start");}catch(e){}})();',
        }}
      />
      <HomeHero />

      <section className="border-t border-stone-200/50 bg-[#faf6f0]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8">
          <Reveal>
            <h2 className="text-display text-3xl text-stone-950 md:text-4xl">
              What I&apos;m building
            </h2>
            <p className="mt-2 max-w-xl text-base text-stone-600">
              The work that is still on the bench.
            </p>
            <div className="mt-8 grid gap-4 lg:grid-cols-5">
              <Link
                href="/projects/logic-pcb"
                className="group grid overflow-hidden rounded-2xl border border-stone-200/80 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 lg:col-span-3 lg:grid-cols-[1.15fr_0.85fr]"
              >
                <div className="bg-[#f6f1ea]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/logic-pcb/logic-populated.jpg"
                    alt="V2 logic board on a blue mat, with a Teensy 4.1 installed"
                    className="aspect-[4/3] h-full w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-col justify-center p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">Serpent Robotics</p>
                  <h3 className="text-display mt-2 text-2xl text-stone-950">Power and logic boards</h3>
                  <p className="mt-3 text-base leading-relaxed text-stone-700">
                    Motors that climb a rope pull real current, so power and control sit on two boards. I modified both and brought a servo path up.
                  </p>
                </div>
              </Link>
              <div className="grid gap-4 lg:col-span-2">
                <Link
                  href="/experiences/grasp-laboratory"
                  className="group grid grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-stone-200/80 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 sm:grid-cols-[9rem_minmax(0,1fr)]"
                >
                  <div className="bg-[#f6f1ea]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/projects/multimodal-3d-printer/toolhead.jpg"
                      alt="Rotating toolhead on the GRASP multimodal printer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">GRASP</p>
                    <h3 className="text-display mt-1 text-xl text-stone-950">Printer nozzle and line sensor</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      A rotating nozzle has to reach a chosen angle, and a line sensor has to turn 128 light readings into a wider image.
                    </p>
                  </div>
                </Link>
                <Link
                  href="/projects/bionic-arm"
                  className="group grid grid-cols-[7.5rem_minmax(0,1fr)] overflow-hidden rounded-2xl border border-stone-200/80 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 sm:grid-cols-[9rem_minmax(0,1fr)]"
                >
                  <div className="bg-[#f6f1ea]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/projects/bionic-arm/sensor-normal.jpg"
                      alt="ADAPT sensor board for one EMG channel"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">Penn ADAPT</p>
                    <h3 className="text-display mt-1 text-xl text-stone-950">EMG sensor board</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      Muscle activity is a small voltage on the skin. I&apos;m designing the board that picks it up for a prosthetic arm.
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-stone-200/50 bg-[#f0e8dc]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-display text-3xl text-stone-950 md:text-4xl">
                  Selected projects
                </h2>
                <p className="mt-2 max-w-xl text-base text-stone-600">
                  The hardware I&apos;d open first.
                </p>
              </div>
              <Link
                href="/projects"
                className="btn-lift inline-flex items-center gap-1 text-sm font-medium text-amber-800 hover:text-amber-900"
              >
                All projects
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {HOMEPAGE_SELECTED_PROJECTS.map((project, i) => (
              <ProjectCard key={project.slug} project={project} featured index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Experiences: clickable role cards */}
      <section className="border-t border-stone-200/40 bg-[#f7f2ea]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-display text-3xl text-stone-950 md:text-4xl">
                  Experience
                </h2>
                <p className="mt-2 max-w-xl text-base text-stone-600">
                  Where those projects come from.
                </p>
              </div>
              <Link
                href="/experiences"
                className="btn-lift inline-flex items-center gap-1 text-sm font-medium text-amber-800 hover:text-amber-900"
              >
                All experience
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-col gap-6">
            {FEATURED_EXPERIENCES.map((experience, i) => (
              <ExperienceCard
                key={experience.slug}
                experience={experience}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200/50 bg-[#f7f1e8]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-20">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-medium text-amber-800">Penn labs</p>
                <h2 className="text-display mt-2 text-3xl text-stone-950 md:text-4xl">
                  Coursework
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-stone-600">
                  Two ESE labs this fall. The measurements stay on the course pages.
                </p>
              </div>
              <Link
                href="/coursework"
                className="btn-lift inline-flex items-center gap-1 text-sm font-medium text-amber-800 hover:text-amber-900"
              >
                All coursework
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {COURSES.map((course) => (
              <Link
                key={course.slug}
                href={courseHref(course.slug)}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white/80 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                {course.cover ? (
                  <div className="p-3 pb-0">
                    <CoverFrame media={course.cover} sizes="(max-width: 768px) 100vw, 50vw" className="rounded-xl" />
                  </div>
                ) : null}
                <div className="flex flex-1 flex-col p-6">
                <p className="text-sm font-medium text-amber-800">
                  {course.code}
                  {course.semester ? ` · ${course.semester}` : ""}
                </p>
                <h3 className="text-display mt-1 text-2xl text-stone-950">{course.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightest band */}
      <section className="border-t border-stone-200/30 bg-[#fdfbf7]">
        <div className="mx-auto max-w-6xl px-6 py-16 pb-24 md:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-display text-3xl text-stone-950 md:text-4xl">Outside engineering</h2>
              <Link
                href="/life"
                className="btn-lift inline-flex items-center gap-1 text-sm font-medium text-amber-800 hover:text-amber-900"
              >
                Life
                <ArrowRight className="btn-arrow h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <Link href="/life/dance" className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/life/atl.jpg" alt="Penn Dhamaka" className="aspect-[16/10] w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-display text-xl text-stone-950">Dance</h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700">Penn Dhamaka during the year, and Furteelay / D2G in the summer.</p>
                </div>
              </Link>
              <Link href="/life/endurance" className="flex flex-col justify-end rounded-2xl border border-stone-200/80 bg-white p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700">
                <h3 className="text-display text-xl text-stone-950">Endurance</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">Two half marathons, one of them 2nd at Trenton in 1:19:59, and a 2-mile open-water swim.</p>
              </Link>
              <Link href="/life/gift-giving" className="group overflow-hidden rounded-2xl border border-stone-200/80 bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/life/gift-giving.jpg" alt="A CAD gift" className="aspect-[16/10] w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-display text-xl text-stone-950">Gifts</h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700">I like making something for a specific person. Penn has free 3D printing, so I learned enough CAD to do that.</p>
                </div>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
