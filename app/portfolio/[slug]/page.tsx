import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const portfolio = {
  "ticket-system": {
    title: "Ticket System",
    description:
      "Sistema Ticket completamente personalizzato sviluppato per Discord.",
    images: [
      "/portfolio/discord-bot/ticket.png",
      "/portfolio/discord-bot/ticket1.png",
      "/portfolio/discord-bot/ticket2.png",
    ],
  },

  welcome: {
    title: "Welcome System",
    description:
      "Sistema di benvenuto completamente personalizzabile.",
    images: [
      "/portfolio/discord-bot/welcome.png",
    ],
  },

  verify: {
    title: "Verify System",
    description:
      "Sistema di verifica automatico.",
    images: [
      "/portfolio/discord-bot/verify.png",
      "/portfolio/discord-bot/verify1.png",
      "/portfolio/discord-bot/verify2.png",
    ],
  },

  giveaway: {
    title: "Giveaway System",
    description:
      "Sistema Giveaway avanzato.",
    images: [
      "/portfolio/discord-bot/giveaway.png",
      "/portfolio/discord-bot/giveaway1.png",
    ],
  },

  moderazione: {
    title: "Moderazione",
    description:
      "Comandi e pannelli di moderazione.",
    images: [
      "/portfolio/discord-bot/moderazione.png",
      "/portfolio/discord-bot/moderazione1.png",
    ],
  },

  application: {
    title: "Application System",
    description:
      "Sistema candidature completamente automatico.",
    images: [
      "/portfolio/discord-bot/application.png",
      "/portfolio/discord-bot/application1.png",
      "/portfolio/discord-bot/application2.png",
      "/portfolio/discord-bot/application3.png",
      "/portfolio/discord-bot/application4.png",
    ],
  },

  "ready-tattoo": {
    title: "Ready Tattoo",
    description:
      "Tattoo pronto all'acquisto.",
    images: [
      "/portfolio/ready-tattoo/readytattoo.jpg",
    ],
  },

  "custom-tattoo": {
    title: "Tattoo Custom",
    description:
      "Coming Soon",
    images: [],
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

      <div className="mx-auto max-w-7xl">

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

        {project.images.length === 0 ? (
          <div className="mt-20 rounded-3xl border border-dashed border-zinc-700 p-20 text-center text-3xl text-zinc-500">
            Coming Soon
          </div>
        ) : (
          <div className="mt-16 grid gap-8 md:grid-cols-2">

            {project.images.map((image) => (
              <div
                key={image}
                className="overflow-hidden rounded-3xl border border-zinc-800"
              >
                <Image
                  src={image}
                  alt={project.title}
                  width={1400}
                  height={900}
                  className="h-auto w-full"
                />
              </div>
            ))}

          </div>
        )}

      </div>

    </main>
  );
}