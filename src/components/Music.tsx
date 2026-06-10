import { Play, Disc3 } from "lucide-react";
import { albums, spotifyArtistUrl } from "../data/works";

function SpotifyIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.504 17.307a.748.748 0 0 1-1.029.249c-2.817-1.722-6.364-2.111-10.541-1.157a.748.748 0 1 1-.333-1.459c4.571-1.044 8.492-.594 11.654 1.338.353.216.465.676.249 1.029zm1.47-3.267a.936.936 0 0 1-1.287.311c-3.225-1.982-8.142-2.557-11.958-1.399a.936.936 0 1 1-.544-1.792c4.36-1.323 9.78-.682 13.478 1.593.44.27.578.847.311 1.287zm.126-3.403C15.233 8.34 8.852 8.129 5.16 9.25a1.122 1.122 0 1 1-.652-2.148c4.238-1.287 11.285-1.038 15.738 1.605a1.123 1.123 0 0 1-1.146 1.93z" />
    </svg>
  );
}

const featured = [
  {
    title: "A Fronteira de Schlee",
    note: "o CD do livro Schlee e Cervantes — 22 contos-canções com Maurício Barcellos",
    url: "https://open.spotify.com/album/58rU3f1c2dYJbnqcSLDyLZ",
  },
  {
    title: "Caminhos de Si",
    note: "o disco de estreia do grupo — com Ao Cair da Tarde e Temporal de Santa Rosa",
    url: "https://open.spotify.com/album/5P1KQoHiCTZ8wEfuG5fhUl",
  },
];

export default function Music() {
  return (
    <section id="musica" className="relative py-28 md:py-40 border-t border-gold/10">
      <div className="container-prose">
        <header className="grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 reveal">
            <p className="eyebrow mb-6">discografia · 2004 — hoje</p>
            <h2 className="h-section">
              A canção como continuação <em className="font-serif italic text-gold">do verso por outros meios.</em>
            </h2>
          </div>
          <div className="lg:col-span-5 reveal">
            <p className="lede">
              Treze trabalhos discográficos coautorais com o grupo Caminhos de Si e
              parceiros do Brasil, Uruguai e Espanha — do folclore platino aos cantos
              ibéricos.
            </p>
            <a
              href={spotifyArtistUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gold mt-8"
            >
              <SpotifyIcon size={16} />
              Ouvir no Spotify
            </a>
          </div>
        </header>

        {/* Destaque: álbuns no Spotify */}
        <div className="mt-16 grid md:grid-cols-2 gap-5 reveal">
          {featured.map((f) => (
            <a
              key={f.title}
              href={f.url}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden border border-gold/25 bg-gradient-to-br from-ink-700 to-ink-900 p-7 md:p-9 flex items-center gap-6 hover:border-gold/60 transition-all duration-500"
            >
              <div className="relative shrink-0 w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-ink-900 transition-colors duration-500">
                <Play size={20} className="ml-0.5" />
              </div>
              <div>
                <p className="eyebrow !text-gold/80 mb-2">álbum no spotify</p>
                <h3 className="font-display text-2xl md:text-3xl text-parchment/95 leading-tight">
                  {f.title}
                </h3>
                <p className="mt-1 font-serif italic text-parchment/55 text-sm">
                  {f.note}
                </p>
              </div>
              <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </a>
          ))}
        </div>

        {/* Discografia completa */}
        <div className="mt-20">
          <div className="flex items-center gap-4 mb-10 reveal">
            <Disc3 size={18} className="text-gold/70" />
            <p className="eyebrow !text-parchment/70">obra discográfica completa</p>
            <span className="flex-1 divider-gold" />
          </div>

          <ol className="grid md:grid-cols-2 gap-x-12 gap-y-px reveal">
            {albums.map((a, i) => {
              const inner = (
                <>
                  <span className="font-display text-3xl text-gold/60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-editorial text-lg md:text-xl text-parchment/95 leading-snug group-hover:text-gold transition-colors duration-300">
                      {a.title}
                      {a.spotify && (
                        <SpotifyIcon
                          size={14}
                          className="inline-block ml-2 -mt-0.5 text-gold/60 group-hover:text-gold transition-colors duration-300"
                        />
                      )}
                    </h4>
                    {a.role && (
                      <p className="mt-1 font-serif italic text-sm text-parchment/55">
                        {a.role}
                      </p>
                    )}
                    {a.spotify && (
                      <p className="mt-1 font-sans text-[10px] uppercase tracking-widest2 text-gold/50 group-hover:text-gold/80 transition-colors duration-300">
                        ouvir no spotify ↗
                      </p>
                    )}
                  </div>
                  <span className="font-sans text-xs tracking-widest2 text-parchment/45">
                    {a.year}
                  </span>
                </>
              );
              return (
                <li key={a.title} className="border-b border-gold/10">
                  {a.spotify ? (
                    <a
                      href={a.spotify}
                      target="_blank"
                      rel="noreferrer"
                      className="grid grid-cols-[3.5rem_1fr_auto] gap-6 items-baseline py-5 group"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="grid grid-cols-[3.5rem_1fr_auto] gap-6 items-baseline py-5 group">
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
