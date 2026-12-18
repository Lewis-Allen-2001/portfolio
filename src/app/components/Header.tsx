import Link from "next/link";
import NavBar from "@/app/components/NavBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-gray-800 bg-gray-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="text-lg font-bold text-white">
          Lewis Allen<span className="text-blue-400">.</span>
        </Link>
        <NavBar />
      </div>
    </header>
  );
}
