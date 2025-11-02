"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname(); // get current path to mark active link

  const links = [
    { name: "Home", href: "/" },
    { name: "Add Task", href: "/addTask" },
    { name: "Analysis", href: "/analysis" },
  ];

  return (
    <nav className="bg-blue-500 text-white shadow-xl py-6">
      <div className="max-w-6xl mx-auto flex justify-center space-x-6">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`px-4 py-2 rounded-xl font-semibold text-lg tracking-wide transition-all duration-300 ${
                isActive
                  ? "bg-yellow-400 text-gray-900 shadow-lg scale-105"
                  : "hover:bg-yellow-400 hover:text-gray-900 hover:scale-105"
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
