import type { Metadata } from "next";
import ProjectCard from "@/app/components/ProjectCard";
import { projects } from "@/app/data/site";

export const metadata: Metadata = { title: "Projects | Lewis Allen" };

export default function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="text-4xl font-bold text-white">Projects</h1>
      <p className="mt-3 max-w-2xl text-gray-300">
        Things I&apos;ve built in my own time, from game ports to web apps. Each one links to its code.
      </p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </section>
  );
}
