import { books } from "../data/works";

export default function Books() {
  return (
    <section id="literatura" className="relative py-28 md:py-40 border-t border-gold/10 overflow-hidden">
      {/* fundo — umbu no pampa ao entardecer */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${import.meta.env.BASE_URL}umbu-bg.jpg')` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(7,6,10,0.90), rgba(7,6,10,0.84) 45%, rgba(7,6,10,0.94))",
          }}
        />
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
      </div>

      <div className="container-prose">
        <header className="max-w-2xl reveal">
          <p className="eyebrow mb-6">literatura · poesia & contos</p>
          <h2 className="h-section">
            Nove livros — uma <em className="font-serif italic text-gold">caligrafia</em> de meio século.
          </h2>
          <p className="lede mt-7">
            Da estreia ameríndia às cantigas de Rodamundo: poesia, contos de fronteira
            e o Quixote cruzando a Ponte Mauá — cada livro, uma câmara onde o tempo
            se escuta a si mesmo.
          </p>
        </header>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-14 md:gap-x-8">
          {books.map((b, i) => (
            <article
              key={b.title}
              className="reveal group"
              style={{ transitionDelay: `${(i % 4) * 80}ms` }}
            >
              {b.cover ? (
                <div className="card-book !p-0 group-hover:shadow-gold transition-shadow duration-700">
                  {/* moldura — a capa fica dentro dela, com o card como passe-partout */}
                  <div className="absolute inset-3 border border-gold/25 overflow-hidden">
                    <img
                      src={`${import.meta.env.BASE_URL}${b.cover.replace(/^\//, "")}`}
                      alt={`Capa do livro ${b.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-900/35 via-transparent to-ink-900/10 pointer-events-none" />
                  </div>
                </div>
              ) : (
                <div className="card-book grain group-hover:shadow-gold transition-shadow duration-700">
                  {/* moldura interna */}
                  <div className="absolute inset-3 border border-gold/15 pointer-events-none" />
                  <div className="relative flex justify-between items-start">
                    <span className="font-sans text-[10px] uppercase tracking-widest2 text-gold/70">
                      {b.genre}
                    </span>
                  </div>
                  {/* título */}
                  <div className="relative flex-1 flex items-center">
                    <h3 className="font-display font-light text-xl md:text-2xl leading-tight text-parchment/95 text-balance">
                      {b.title}
                    </h3>
                  </div>
                  {/* assinatura mini */}
                  <div className="relative flex items-end justify-between gap-3">
                    <span className="font-display italic text-gold/90 text-sm">
                      Martim César
                    </span>
                    <span className="block h-px w-10 bg-gold/40" />
                  </div>
                </div>
              )}

              <div className="mt-5 flex items-baseline justify-between gap-3">
                <span className="font-sans text-[10px] uppercase tracking-widest2 text-gold/70">
                  {b.genre}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-widest2 text-parchment/40">
                  {b.year}
                  {b.publisher ? ` · ${b.publisher}` : ""}
                </span>
              </div>

              {b.cover && (
                <h3 className="mt-2 font-display font-light text-lg leading-snug text-parchment/95 text-balance">
                  {b.title}
                </h3>
              )}

              <p className="mt-3 font-serif text-sm text-parchment/70 leading-relaxed text-pretty">
                {b.blurb}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 text-center reveal">
          <a href="#contato" className="btn-ghost">
            Como adquirir os livros →
          </a>
        </div>
      </div>
    </section>
  );
}
