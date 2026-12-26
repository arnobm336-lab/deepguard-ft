"use client";
import { Github, Menu, ScanFace, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#technology", label: "Technology" },
  { href: "#about", label: "About" },
];
const GITHUB = process.env.NEXT_PUBLIC_GITHUB_URL;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink-950/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <a href="#home" className="flex items-center gap-2 font-bold text-white">
          <ScanFace className="h-6 w-6 text-cyan-300" aria-hidden /> DeepGuard
        </a>
        <ul className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {links.map((l) => (
            <li key={l.href}><a className="transition hover:text-white" href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          {GITHUB && (
            <a href={GITHUB} aria-label="GitHub repository" className="hidden text-slate-300 hover:text-white md:block">
              <Github className="h-5 w-5" />
            </a>
          )}
          <a href="#analyze" className="btn-primary hidden !py-2 md:inline-flex">Analyze Images</a>
          <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-ink-900 px-4 pb-4 md:hidden">
          <ul className="flex flex-col py-2 text-slate-200">
            {links.map((l) => (
              <li key={l.href}><a onClick={() => setOpen(false)} className="block py-3" href={l.href}>{l.label}</a></li>
            ))}
          </ul>
          <a href="#analyze" onClick={() => setOpen(false)} className="btn-primary w-full">Analyze Images</a>
        </div>
      )}
    </header>
  );
}
