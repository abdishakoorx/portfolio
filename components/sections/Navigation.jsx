"use client";

import { useState } from "react";
import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper">
      <nav className="wrap flex items-center justify-between py-3">
        <Link href="/" className="font-mono font-bold">
          {"<Abdishakoor />"}
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="font-medium hover:underline underline-offset-4">
              {link.label}
            </Link>
          ))}
          <a href={site.cv} download className="btn py-2">Download CV</a>
        </div>
        <button
          type="button"
          className="btn py-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t-2 border-ink bg-white md:hidden">
          <div className="wrap flex flex-col py-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-3 text-lg font-semibold">
                {link.label}
              </Link>
            ))}
            <a href={site.cv} download className="py-3 text-lg font-semibold">Download CV</a>
          </div>
        </div>
      )}
    </header>
  );
}
