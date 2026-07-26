"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        <a
          href="#home"
          className="text-2xl font-extrabold tracking-wide text-white"
        >
          Vision <span className="text-blue-500">Studio</span>
        </a>

        <div className="hidden gap-8 text-sm text-zinc-300 md:flex">

          <a
            href="#home"
            className="transition hover:text-blue-500"
          >
            Home
          </a>

          <a
            href="#servizi"
            className="transition hover:text-blue-500"
          >
            Servizi
          </a>

          <a
            href="#portfolio"
            className="transition hover:text-blue-500"
          >
            Portfolio
          </a>

          <a
            href="#contatti"
            className="transition hover:text-blue-500"
          >
            Contatti
          </a>

        </div>

        <a
          href="https://discord.gg/X7jwArenr"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="rounded-xl bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700">
            Discord
          </button>
        </a>

      </div>
    </nav>
  );
}