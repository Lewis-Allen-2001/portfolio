import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About | Lewis Allen" };

export default function About() {
  return (
    <section className="mx-auto max-w-3xl space-y-10 px-5 py-16">
      <div className="space-y-5">
        <h1 className="text-4xl font-bold text-white">About me</h1>
        <p className="text-lg leading-relaxed text-gray-300">
          I&apos;m a UK-based software developer. I trained on Tech Educators&apos; 12-week software development
          bootcamp, building full-stack apps with React, Next.js, Node.js, TypeScript and PostgreSQL, and I&apos;ve kept
          building ever since.
        </p>
        <p className="text-lg leading-relaxed text-gray-300">
          These days most of my time goes into low-level work: recompiling Xbox 360 games so they run natively on
          Windows. That means reading unfamiliar code, profiling, and chasing down crashes and rendering bugs until
          they&apos;re fixed. It&apos;s made me a patient, methodical problem-solver, and I bring that to every job,
          big or small.
        </p>
        <p className="text-lg leading-relaxed text-gray-300">
          I&apos;m looking for a part-time developer role, and taking on{" "}
          <Link href="/hire" className="text-blue-400 underline hover:text-blue-300">freelance work</Link> in the
          meantime.
        </p>
      </div>
      <div>
        <h2 className="mb-3 text-2xl font-semibold text-white">Outside of code</h2>
        <ul className="flex flex-wrap gap-2 text-sm text-gray-300">
          {["Video games and modding", "Making Black Ops 3 custom zombies maps", "Music", "Trading card games", "Cats and dogs", "Sheffield Wednesday"].map((h) => (
            <li key={h} className="rounded-full border border-gray-700 px-3 py-1">{h}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
