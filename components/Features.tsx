import { ShieldCheck, Zap, Headphones, Sparkles } from "lucide-react";

const features = [
  {
    icon: <Sparkles size={40} />,
    title: "Qualità",
    description: "Ogni progetto viene curato nei minimi dettagli.",
  },
  {
    icon: <Zap size={40} />,
    title: "Consegna Rapida",
    description: "Tempi di sviluppo ridotti senza rinunciare alla qualità.",
  },
  {
    icon: <Headphones size={40} />,
    title: "Supporto",
    description: "Assistenza disponibile anche dopo la consegna.",
  },
  {
    icon: <ShieldCheck size={40} />,
    title: "Affidabilità",
    description: "Lavori professionali e completamente personalizzati.",
  },
];

export default function Features() {
  return (
    <section className="bg-zinc-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-5xl font-bold">
          Perché scegliere Vision Studio
        </h2>

        <p className="mt-4 text-center text-zinc-400">
          Professionalità, qualità e attenzione ai dettagli.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-3xl border border-zinc-800 bg-zinc-900 p-8 transition hover:-translate-y-2 hover:border-blue-500 hover:shadow-[0_0_30px_rgba(59,130,246,.2)]"
            >
              <div className="mb-5 text-blue-500">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {feature.title}
              </h3>

              <p className="mt-3 text-zinc-400">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}