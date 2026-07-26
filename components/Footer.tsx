import { MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contatti"
      className="border-t border-zinc-800 bg-zinc-950 text-white"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">

        <div>
          <h2 className="text-2xl font-bold">Vision Studio</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Custom Discord Bot • Ready Tattoo • Tattoo Custom
          </p>
        </div>

        <div className="flex gap-6">
          <a
            href="https://discord.gg/X7jwArenr"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-blue-500"
          >
            <MessageCircle size={24} />
          </a>
        </div>

      </div>

      <div className="border-t border-zinc-800 py-5 text-center text-sm text-zinc-500">
        © {new Date().getFullYear()} Vision Studio. Tutti i diritti riservati.
      </div>
    </footer>
  );
}