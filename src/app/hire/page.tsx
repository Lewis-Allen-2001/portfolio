import type { Metadata } from "next";
import Image from "next/image";
import { services, links, examples, automationServices, type Example } from "@/app/data/site";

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
          Bug fixes, data automation and small websites in Python, JavaScript/TypeScript, HTML/CSS and C/C++. UK-based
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
            {s.example && (
              <a href={`#${s.example}`} className="mt-auto pt-4 font-medium text-blue-400 hover:text-blue-300">
                See an example
              </a>
            )}
            {s.more && (
              <a href={s.more.href} className="mt-auto pt-4 font-medium text-blue-400 hover:text-blue-300">
                {s.more.label}
              </a>
            )}
          </div>
        ))}
      </div>

      <AutomationList />

      {examples.map((ex, i) => (
        <ExampleShowcase key={ex.id} example={ex} flip={i % 2 === 1} />
      ))}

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

/** The kinds of automation work on offer, each with everyday examples. */
function AutomationList() {
  return (
    <div id="automation" className="scroll-mt-24">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold text-white">What I can automate</h2>
        <p className="mt-2 text-gray-300">
          Any of these is an Automation job, from £100 for a fixed price agreed before I start. Not sure which fits?
          Describe the job and I&apos;ll tell you.
        </p>
      </div>
      <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {automationServices.map((a) => (
          <li key={a.name} className="flex flex-col rounded-xl border border-gray-800 bg-gray-900 p-6">
            <h3 className="text-lg font-semibold text-white">{a.name}</h3>
            <p className="mt-2 text-gray-300">{a.blurb}</p>
            <p className="mt-4 text-sm font-semibold text-gray-400">For example:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-300 marker:text-blue-400">
              {a.examples.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            {a.example && (
              <a href={`#${a.example}`} className="mt-auto pt-4 font-medium text-blue-400 hover:text-blue-300">
                See an example
              </a>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-gray-400">
        Data scraping only covers public information, from sites whose terms allow it.
      </p>
    </div>
  );
}

/** One worked example: pictures on one side, what the client gets on the other. */
function ExampleShowcase({ example: ex, flip }: { example: Example; flip: boolean }) {
  return ex.wide ? <WideExample example={ex} /> : <SideBySideExample example={ex} flip={flip} />;
}

function SideBySideExample({ example: ex, flip }: { example: Example; flip: boolean }) {
  const target = ex.live ?? ex.code;
  return (
    <div id={ex.id} className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className={`space-y-4 ${flip ? "lg:order-2" : ""}`}>
        {ex.images.map((img, i) => (
          <figure key={img.src} className={i > 0 ? (flip ? "lg:mr-16" : "lg:ml-16") : ""}>
            <a href={target} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-xl border border-gray-800 shadow-2xl">
              <span className="sr-only">{ex.live ? `Open the live ${ex.title} demo` : `See the ${ex.title} code`}</span>
              <Image src={img.src} alt={img.alt} width={img.width} height={img.height} className="h-auto w-full bg-white" />
            </a>
            {img.caption && <figcaption className="mt-2 text-sm text-gray-400">{img.caption}</figcaption>}
          </figure>
        ))}
      </div>
      <div className="space-y-5">
        <ExampleIntro example={ex} />
        <FeatureList features={ex.features} />
        <ExampleButtons example={ex} />
        <p className="text-sm text-gray-400">{ex.note}</p>
      </div>
    </div>
  );
}

/** Pictures across the full width, so wide screenshots (spreadsheets) are big enough to read. */
function WideExample({ example: ex }: { example: Example }) {
  return (
    <div id={ex.id} className="scroll-mt-24 space-y-8">
      <div className="max-w-3xl space-y-5">
        <ExampleIntro example={ex} />
      </div>
      <div className="space-y-6">
        {ex.images.map((img) => (
          <figure key={img.src}>
            {img.caption && <figcaption className="mb-2 font-semibold text-gray-200">{img.caption}</figcaption>}
            <a
              href={img.src}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-xl border border-gray-800 bg-white shadow-2xl"
            >
              <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="(min-width: 1152px) 1112px, 100vw" className="h-auto w-full" />
            </a>
            <a href={img.src} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-blue-400 hover:text-blue-300">
              Open full size<span className="sr-only">: {img.caption ?? img.alt}</span>
            </a>
          </figure>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <FeatureList features={ex.features} twoColumns />
        <div className="space-y-4">
          <ExampleButtons example={ex} />
          <p className="text-sm text-gray-400">{ex.note}</p>
        </div>
      </div>
    </div>
  );
}

function ExampleIntro({ example: ex }: { example: Example }) {
  return (
    <>
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Example: {ex.package}</p>
      <h2 className="text-3xl font-bold text-white">{ex.title}</h2>
      <p className="text-gray-300">{ex.summary}</p>
    </>
  );
}

function FeatureList({ features, twoColumns = false }: { features: string[]; twoColumns?: boolean }) {
  return (
    <ul className={twoColumns ? "grid gap-x-8 gap-y-2.5 sm:grid-cols-2" : "space-y-2.5"}>
      {features.map((f) => (
        <li key={f} className="flex gap-3 text-gray-200">
          <span aria-hidden="true" className="mt-1 text-blue-400">✓</span>
          <span>{f}</span>
        </li>
      ))}
    </ul>
  );
}

function ExampleButtons({ example: ex }: { example: Example }) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      {ex.live && (
        <a href={ex.live} target="_blank" rel="noopener noreferrer" className="rounded-md bg-blue-500 px-5 py-2.5 font-semibold text-white hover:bg-blue-600">
          Try the live demo
        </a>
      )}
      <a
        href={ex.code}
        target="_blank"
        rel="noopener noreferrer"
        className={ex.live ? "rounded-md border border-gray-600 px-5 py-2.5 font-semibold text-gray-200 hover:border-gray-400" : "rounded-md bg-blue-500 px-5 py-2.5 font-semibold text-white hover:bg-blue-600"}
      >
        {ex.live ? "See the code" : "See it on GitHub"}
      </a>
    </div>
  );
}
