import { FaGithub, FaLinkedin } from "react-icons/fa";
import { links } from "@/app/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-gray-400 sm:flex-row">
        <p>© Lewis Allen {new Date().getFullYear()} · UK-based developer</p>
        <div className="flex items-center gap-5 text-2xl">
          <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
            <FaGithub />
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  );
}
