import Link from "next/link";
import { getProjectNeighbors } from "@/data/projects";

export default function ProjectNeighbors({ slug }: { slug: string }) {
  const { prev, next } = getProjectNeighbors(slug);
  if (!prev && !next) return null;

  return (
    <nav aria-label="More projects" className="mt-12 grid gap-3 border-t border-stone-200 pt-8 sm:grid-cols-2">
      {prev ? (
        <Link
          href={prev.href}
          className="rounded-xl border border-stone-200 bg-white px-4 py-3 hover:border-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Previous</span>
          <span className="mt-1 block text-base font-medium text-stone-950">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={next.href}
          className="rounded-xl border border-stone-200 bg-white px-4 py-3 hover:border-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 sm:text-right"
        >
          <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">Next</span>
          <span className="mt-1 block text-base font-medium text-stone-950">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}
