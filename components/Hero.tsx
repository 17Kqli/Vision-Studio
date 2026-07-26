export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 text-white"
    >
      <div className="absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
          🚀 Vision Studio
        </span>

        <h1 className="mt-10 text-6xl font-extrabold leading-tight md:text-7xl">
          Trasformiamo le tue idee
          <br />
          <span className="text-blue-500">
            in progetti professionali.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl text-zinc-400">
          Sviluppiamo Custom Discord Bot, realizziamo Ready Tattoo e Tattoo
          Custom con attenzione ai minimi dettagli.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold transition hover:bg-blue-700">
            Scopri i Servizi
          </button>

          <a
            href="https://discord.gg/X7jwArenr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="rounded-xl border border-zinc-700 px-8 py-4 transition hover:border-blue-500">
              Entra nel Discord
            </button>
          </a>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-4">
          <div>
            <h2 className="text-4xl font-bold text-blue-500">100%</h2>
            <p className="text-zinc-400">Personalizzato</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-blue-500">24/7</h2>
            <p className="text-zinc-400">Supporto</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-blue-500">Premium</h2>
            <p className="text-zinc-400">Qualità</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-blue-500">∞</h2>
            <p className="text-zinc-400">Possibilità</p>
          </div>
        </div>
      </div>
    </section>
  );
}