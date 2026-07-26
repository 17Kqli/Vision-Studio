import Link from "next/link";
import { Bot, Palette, PenTool } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Bot size={40} />,
      title: "Custom Discord Bot",
      slug: "discord-bot",
      description:
        "Bot Discord completamente personalizzati, sviluppati in base alle esigenze della tua community.",
    },
    {
      icon: <Palette size={40} />,
      title: "Ready Tattoo",
      slug: "ready-tattoo",
      description:
        "Tattoo già pronti all'acquisto, curati nei minimi dettagli e disponibili fin da subito.",
    },
    {
      icon: <PenTool size={40} />,
      title: "Tattoo Custom",
      slug: "custom-tattoo",
      description:
        "Realizziamo tattoo completamente personalizzati partendo dalle tue idee e richieste.",
    },
  ];

  return (
    <section
      id="servizi"
      className="bg-zinc-950 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="mb-4 text-center text-5xl font-bold">
          I nostri servizi
        </h2>

        <p className="mb-16 text-center text-zinc-400">
          Soluzioni professionali sviluppate da Vision Studio.
        </p>

        <div className="grid gap-8 md:grid-cols-3">

          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/servizi/${service.slug}`}
              className="group rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]"
            >
              <div className="mb-6 text-blue-500">
                {service.icon}
              </div>

              <h3 className="mb-3 text-2xl font-bold">
                {service.title}
              </h3>

              <p className="text-zinc-400">
                {service.description}
              </p>

              <div className="mt-6 font-semibold text-blue-400 transition group-hover:translate-x-1">
                Scopri di più →
              </div>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}