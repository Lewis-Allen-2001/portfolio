import Image from "next/image";
import type { Project, ProjectStatus } from "@/app/data/site";

const statusColour: Record<ProjectStatus, string> = {
  Live: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
  "Ready to use": "bg-sky-500/15 text-sky-300 ring-sky-500/30",
  "In development": "bg-amber-500/15 text-amber-300 ring-amber-500/30",
};

export default function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
      <div className="relative aspect-video bg-gray-800">
        <Image src={p.image} alt={`Screenshot of ${p.title}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-white">{p.title}</h3>
            <p className="text-sm text-gray-400">{p.tagline}</p>
          </div>
          <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ${statusColour[p.status]}`}>
            {p.status}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-gray-300">{p.description}</p>
        <ul className="flex flex-wrap gap-1.5">
          {p.tech.map((t) => (
            <li key={t} className="rounded bg-gray-800 px-2 py-0.5 text-xs text-gray-300">{t}</li>
          ))}
        </ul>
        <div className="mt-auto flex gap-4 pt-2 text-sm font-medium">
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Live site →</a>}
          {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">Code →</a>}
        </div>
      </div>
    </article>
  );
}
