"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Header() {
  const pathname = usePathname();

  const navLink = (path: string) =>
    pathname === path ? "text-blue-500 font-semibold " : "text-gray-700";

  return (
    <header className="bg-white shadow p-4 flex justify-between items-center">
      {/* LOGO */}
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo.jpg" alt="Logo" width={40} height={40} />
        <span className="text-xl font-bold text-blue-600">Blog App</span>
      </Link>

      {/* NAV */}
      <nav className="flex gap-6">
        <Link href="/" className={navLink("/")}>
          Home
        </Link>
        <Link href="/about" className={navLink("/about")}>
          About
        </Link>
        <Link href="/contact" className={navLink("/contact")}>
          Contact
        </Link>
        <Link href="/blog" className={navLink("/blog")}>
          Blog
        </Link>
      </nav>
    </header>
  );
}
