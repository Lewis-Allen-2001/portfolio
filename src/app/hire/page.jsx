import { services, links } from "@/app/data/site";

export const metadata = { title: "Hire me | Lewis Allen" };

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
