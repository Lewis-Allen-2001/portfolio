import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/app/components/ProjectCard";
import { projects, skills, links, asset } from "@/app/data/site";

export default function Home() {
  // The project flagged `featured` leads the page (falls back to the first one).
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const others = projects.filter((p) => !p.featured).slice(0, 2);

  return (
    <>
      {/* Intro */}
      <section className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 px-5 py-16 md:flex-row md:py-24">
        <div className="flex-1 space-y-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Software developer · UK</p>
          <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">
            I fix tricky code and build tools that save you time.
          </h1>
          <p className="max-w-xl text-lg text-gray-300">
            I work in C/C++, Python and JavaScript, from small websites and automation scripts to reverse-engineering
            Xbox 360 games so they run natively on PC. Open to freelance work and full-time roles.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/hire" className="rounded-md bg-blue-500 px-5 py-2.5 font-semibold text-white hover:bg-blue-600">
              Hire me
            </Link>
            <Link href="/ownprojects" className="rounded-md border border-gray-700 px-5 py-2.5 font-semibold text-gray-200 hover:border-gray-500">
              See my work
            </Link>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="px-2 py-2.5 font-semibold text-gray-400 hover:text-white">
              GitHub →
            </a>
          </div>
        </div>
        <Image
          src={asset("/selfie.webp")}
          width={260}
          height={260}
          alt="Photo of Lewis Allen"
          priority
          className="h-48 w-48 rounded-full border-4 border-gray-800 object-cover shadow-xl md:h-64 md:w-64"
        />
      </section>

      {/* Featured project with before/after */}
      <section className="border-y border-gray-800 bg-gray-900/50">
        <div className="mx-auto max-w-6xl space-y-6 px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Featured project</p>
              <h2 className="text-3xl font-bold text-white">{featured.title}</h2>
            </div>
            <a href={featured.code} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-400 hover:text-blue-300">
              View the code →
            </a>
          </div>
          <p className="max-w-3xl text-gray-300">{featured.description}</p>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { src: featured.imageBefore, label: "Original Xbox 360 settings (720p)" },
              { src: featured.image, label: "My PC port (4K, anti-aliasing, sharper shadows)" },
            ].filter((shot): shot is { src: string; label: string } => Boolean(shot.src)).map((shot) => (
              <figure key={shot.src} className="overflow-hidden rounded-xl border border-gray-800">
                <div className="relative aspect-video">
                  <Image src={shot.src} alt={shot.label} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="bg-gray-900 px-4 py-2 text-sm text-gray-400">{shot.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-8 text-3xl font-bold text-white">What I work with</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <div key={s.group} className="rounded-xl border border-gray-800 bg-gray-900 p-5">
              <h3 className="mb-3 font-semibold text-blue-400">{s.group}</h3>
              <ul className="space-y-1 text-sm text-gray-300">
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* More projects */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-bold text-white">More projects</h2>
          <Link href="/ownprojects" className="font-medium text-blue-400 hover:text-blue-300">All projects →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>
    </>
  );
}
