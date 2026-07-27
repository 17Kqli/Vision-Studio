import Link from "next/link";
import { notFound } from "next/navigation";

const portfolio = {
  "ticket-system": {
    title: "Ticket System",
    description:
      "Sistema Ticket completamente personalizzato sviluppato per Discord.",
  },

  welcome: {
    title: "Welcome System",
    description:
      "Sistema di benvenuto completamente personalizzabile.",
  },

  verify: {
    title: "Verify System",
    description:
      "Sistema di verifica automatico.",
  },

  giveaway: {
    title: "Giveaway System",
    description:
      "Sistema Giveaway avanzato.",
  },

  moderazione: {
    title: "Moderazione",
    description:
      "Comandi e pannelli di moderazione.",
  },

  application: {
    title: "Application System",
    description:
      "Sistema candidature completamente automatico.",
  },

  "ready-tattoo": {
    title: "Ready Tattoo",
    description:
      "Tattoo pronto all'acquisto.",
  },

  "custom-tattoo": {
    title: "Tattoo Custom",
    description:
      "Coming Soon",
  },
};

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project =
    portfolio[slug as keyof typeof portfolio];

  if (!project) return notFound();

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/"
          className="mb-10 inline-block text-blue-500 hover:text-blue-400"
        >
          ← Torna al Portfolio
        </Link>

        <h1 className="text-5xl font-bold">
          {project.title}
        </h1>

        <p className="mt-5 max-w-3xl text-zinc-400">
          {project.description}
        </p>

        <div className="mt-16 rounded-3xl border border-zinc-800 bg-zinc-900 p-10">

          <h2 className="text-3xl font-bold">
            Demo del progetto
          </h2>

          <p className="mt-5 text-zinc-400">
            Per vedere questo progetto completo con tutte le funzionalità,
            entra nel nostro server Discord.
          </p>

          <div className="mt-8 space-y-3 text-lg text-zinc-300">
            <p>✔ Screenshot completi</p>
            <p>✔ Demo funzionanti</p>
            <p>✔ Supporto diretto</p>
            <p>✔ Aggiornamenti continui</p>
          </div>

          <a
            href="https://discord.com/invite/X7jwArenr"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex rounded-2xl bg-blue-600 px-8 py-4 text-xl font-semibold transition hover:bg-blue-500"
          >
            🚀 Guarda la demo su Discord
          </a>
        </div>

      </div>
    </main>
  );
}