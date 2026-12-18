import type { Metadata } from "next";
import Image from "next/image";
import { services, links, exampleSite } from "@/app/data/site";

export const metadata: Metadata = { title: "Hire me | Lewis Allen" };

const steps = [
  { title: "Tell me what you need", text: "What's broken, or what you want built. A few lines is enough." },
  { title: "Get a fixed price", text: "I reply with a short plan, a fixed price and a delivery date before any work starts." },
  { title: "Get it done", text: "Regular updates in plain English, then clean, commented code and a short handover note." },
];

export default function Hire() {
  const contact = links.upwork || links.linkedin;
  return (
    <section className="mx-auto max-w-6xl space-y-16 px-5 py-16">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Freelance</p>
        <h1 className="text-4xl font-bold text-white">Small jobs, done properly, at a fixed price.</h1>
        <p className="text-lg text-gray-300">
          Bug fixes, automation scripts and small websites in Python, JavaScript/TypeScript, HTML/CSS and C/C++. UK-based
          (GMT), quick to reply.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <div key={s.name} className="flex flex-col rounded-xl border border-gray-800 bg-gray-900 p-6">
            <h2 className="text-xl font-semibold text-white">{s.name}</h2>
            <p className="mt-1 text-2xl font-bold text-blue-400">{s.price}</p>
            <p className="text-sm text-gray-400">Usually {s.time}</p>
            <p className="mt-4 text-gray-300">{s.blurb}</p>
          </div>
        ))}
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="space-y-4">
          {exampleSite.images.map((img, i) => (
            <a
              key={img.src}
              href={exampleSite.live}
              target="_blank"
              rel="noopener noreferrer"
              className={`block overflow-hidden rounded-xl border border-gray-800 shadow-2xl ${i > 0 ? "lg:ml-16" : ""}`}
            >
              <span className="sr-only">Open the live {exampleSite.title} demo</span>
              <Image src={img.src} alt={img.alt} width={1440} height={900} className="h-auto w-full" priority={i === 0} />
            </a>
          ))}
        </div>
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Example: {exampleSite.package}</p>
          <h2 className="text-3xl font-bold text-white">{exampleSite.title}</h2>
          <p className="text-gray-300">{exampleSite.summary}</p>
          <ul className="space-y-2.5">
            {exampleSite.features.map((f) => (
              <li key={f} className="flex gap-3 text-gray-200">
                <span aria-hidden="true" className="mt-1 text-blue-400">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={exampleSite.live} target="_blank" rel="noopener noreferrer" className="rounded-md bg-blue-500 px-5 py-2.5 font-semibold text-white hover:bg-blue-600">
              Try the live demo
            </a>
            <a href={exampleSite.code} target="_blank" rel="noopener noreferrer" className="rounded-md border border-gray-600 px-5 py-2.5 font-semibold text-gray-200 hover:border-gray-400">
              See the code
            </a>
          </div>
          <p className="text-sm text-gray-400">Proof is a fictional café made for this demo. Your site would use your own name, menu and photos.</p>
        </div>
      </div>

      <div>
        <h2 className="mb-6 text-2xl font-bold text-white">How it works</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-gray-800 p-6">
              <span className="text-sm font-semibold text-blue-400">Step {i + 1}</span>
              <h3 className="mt-1 font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-300">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-8 text-center">
        <h2 className="text-2xl font-bold text-white">Got something in mind?</h2>
        <p className="mt-2 text-gray-300">Send me a message with what you need and I&apos;ll get back to you with a plan and a price.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={contact} target="_blank" rel="noopener noreferrer" className="rounded-md bg-blue-500 px-5 py-2.5 font-semibold text-white hover:bg-blue-600">
            {links.upwork ? "Hire me on Upwork" : "Message me on LinkedIn"}
          </a>
          {links.email && (
            <a href={`mailto:${links.email}`} className="rounded-md border border-gray-600 px-5 py-2.5 font-semibold text-gray-200 hover:border-gray-400">
              Email me
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
