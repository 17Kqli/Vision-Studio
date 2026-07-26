import Link from "next/link";
import { notFound } from "next/navigation";

const services = {
  "discord-bot": {
    title: "Custom Discord Bot",
    description:
      "Realizziamo bot Discord completamente personalizzati in base alle esigenze della tua community.",
    features: [
      "Ticket System",
      "Welcome System",
      "Verify System",
      "Giveaway",
      "Moderazione",
      "Application",
      "Log",
      "Economy",
      "Molto altro..."
    ],
  },

  "ready-tattoo": {
    title: "Ready Tattoo",
    description:
      "Tattoo già pronti all'acquisto, curati nei minimi dettagli e disponibili immediatamente.",
    features: [
      "Disegni originali",
      "Alta qualità",
      "Pronti all'utilizzo",
      "Acquisto immediato",
    ],
  },

  "custom-tattoo": {
    title: "Tattoo Custom",
    description:
      "Realizziamo tattoo completamente personalizzati partendo dalle tue idee.",
    features: [
      "Progetto esclusivo",
      "Revisioni",
      "Studio dettagliato",
      "Coming Soon",
    ],
  },
};

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service =
    services[slug as keyof typeof services];

  if (!service) return notFound();

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-24 text-white">

      <div className="mx-auto max-w-5xl">

        <Link
          href="/"
          className="text-blue-500 hover:text-blue-400"
        >
          ← Torna alla Home
        </Link>

        <h1 className="mt-8 text-5xl font-bold">
          {service.title}
        </h1>

        <p className="mt-6 text-lg text-zinc-400">
          {service.description}
        </p>

        <div className="mt-12 rounded-3xl border border-zinc-800 bg-zinc-900 p-8">

          <h2 className="mb-6 text-3xl font-bold">
            Cosa include
          </h2>

          <ul className="space-y-4">

            {service.features.map((feature) => (
              <li
                key={feature}
                className="rounded-xl bg-zinc-800 px-5 py-4"
              >
                ✅ {feature}
              </li>
            ))}

          </ul>

        </div>

        <a
          href="https://discord.gg/X7jwArenr"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="mt-12 rounded-2xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-700">
            Richiedi un preventivo su Discord
          </button>
        </a>

      </div>

    </main>
  );
}