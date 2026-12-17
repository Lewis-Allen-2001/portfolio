import Link from "next/link";

const items = [
  { href: "/ownprojects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/tech-ed", label: "Training" },
];

export default function NavBar() {
  return (
    <nav className="flex items-center gap-5 text-sm font-medium text-gray-300">
      {items.map((i) => (
        <Link key={i.href} href={i.href} className="hover:text-white">
          {i.label}
        </Link>
      ))}
      <Link href="/hire" className="rounded-md bg-blue-500 px-3 py-1.5 font-semibold text-white hover:bg-blue-600">
        Hire me
      </Link>
    </nav>
  );
}
