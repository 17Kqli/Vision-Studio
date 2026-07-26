"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Ticket System",
    slug: "ticket-system",
    image: "/portfolio/discord-bot/ticket.png",
    description:
      "Sistema ticket completamente personalizzato per server Discord.",
  },

  {
    title: "Welcome System",
    slug: "welcome",
    image: "/portfolio/discord-bot/welcome.png",
    description:
      "Messaggi di benvenuto automatici e completamente personalizzabili.",
  },

  {
    title: "Verify System",
    slug: "verify",
    image: "/portfolio/discord-bot/verify.png",
    description:
      "Sistema di verifica con pulsanti e ruoli automatici.",
  },

  {
    title: "Giveaway System",
    slug: "giveaway",
    image: "/portfolio/discord-bot/giveaway.png",
    description:
      "Giveaway avanzati con gestione automatica dei vincitori.",
  },

  {
    title: "Moderazione",
    slug: "moderazione",
    image: "/portfolio/discord-bot/moderazione.png",
    description:
      "Strumenti di moderazione professionali per Discord.",
  },

  {
    title: "Application System",
    slug: "application",
    image: "/portfolio/discord-bot/application.png",
    description:
      "Sistema candidature completamente automatico.",
  },

  {
    title: "Ready Tattoo",
    slug: "ready-tattoo",
    image: "/portfolio/ready-tattoo/readytattoo.jpg",
    description:
      "Tattoo pronto all'acquisto.",
  },

  {
    title: "Custom Tattoo",
    slug: "custom-tattoo",
    image: "",
    description:
      "Coming Soon",
  },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="bg-zinc-900 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-5xl font-bold">
          Portfolio
        </h2>

        <p className="mt-4 text-center text-zinc-400">
          Alcuni dei nostri lavori più recenti.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.20)]"
            >
              <div className="relative h-64 overflow-hidden bg-zinc-800">

                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-2xl text-zinc-500">
                    Coming Soon
                  </div>
                )}

              </div>

              <div className="p-8">

                <h3 className="text-2xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-3 text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-blue-400 transition group-hover:gap-3">
                  Scopri il progetto
                  <ArrowUpRight size={18} />
                </div>

              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}