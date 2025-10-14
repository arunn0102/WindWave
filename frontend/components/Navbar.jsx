"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-slate-950 to-cyan-900 shadow-lg py-4 px-6 md:px-12 sticky top-0 z-50 backdrop-blur-md">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-4xl overflow-hidden border-2 border-cyan-400 shadow-lg">
            <Image
              src="/logo.png"
              alt="Windwave Logo"
              fill
              className="object-cover"
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 font-semibold text-lg">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                pathname === link.href
                  ? "bg-cyan-500 text-slate-950 shadow-lg"
                  : "text-white hover:bg-cyan-500 hover:text-slate-950 hover:shadow-md"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white focus:outline-none"
          >
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 space-y-4 bg-slate-900 rounded-xl shadow-lg animate-slide-down p-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block font-medium px-4 py-2 rounded-full transition-all duration-300 text-white hover:bg-cyan-500 hover:text-slate-950 shadow-sm $ {
                pathname === link.href ? "bg-cyan-500 text-slate-950 shadow-md" : ""
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}


