import { Download } from "lucide-react";

export default function Theatre() {
  return (
    <section id="teatro" className="relative py-28 md:py-40 border-t border-gold/10 overflow-hidden">
      {/* fundo: ruinas / paisagem iberica (Quixote) */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <img
          src={import.meta.env.BASE_URL + "teatro-bg.jpg"}
          alt=""
          className="w-full h-full object-cover object-center opacity-65 sepia-[.45] saturate-[.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/40 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/45 via-transparent to-ink-900/45" />
      </div>
      <div className="container-prose relative">
        <div className="grid lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow mb-6">teatro · obra dramática</p>
            <h2 className="h-section">
              O Quixote, <em className="font-serif italic text-gold">de novo</em> em cena.
            </h2>
            <p className="lede mt-7">
              Em parceria com Jorge Passos, Martim César adapta a obra imortal de
              Miguel de Cervantes. Em 2002, o Grupo Alas de Cervantes levou o
              cavaleiro andante ao Teatro Esperança, em Jaguarão, e ao Theatro
              Sete de Abril, em Pelotas.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://martimcesar.com.br/arquivos/o-engenhoso-fidalgo.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-gold"
              >
                <Download size={16} />
                Ler a peça
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 reveal">
            {/* Dom Quixote em cena */}
            <figure className="relative border border-gold/30 shadow-book overflow-hidden grain group">
              <div className="absolute inset-3 border border-gold/15 pointer-events-none z-10" />
              <img
                src={import.meta.env.BASE_URL + "teatro-palco.jpg"}
                alt="Ator em cena como Dom Quixote, com elmo, escudo e lança"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/90 via-ink-900/40 to-transparent pt-16 pb-5 px-6 z-10">
                <figcaption className="flex items-end justify-between gap-4">
                  <span className="font-display italic text-gold/90 text-lg md:text-xl">
                    Dom Quixote em cena
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-widest2 text-parchment/55">
                    Grupo Alas de Cervantes · 2002
                  </span>
                </figcaption>
              </div>
            </figure>

            {/* Cartaz original + ficha */}
            <div className="mt-5 grid md:grid-cols-[1.2fr_1fr] gap-5">
              <figure className="relative border border-gold/25 shadow-book overflow-hidden grain">
                <img
                  src={import.meta.env.BASE_URL + "teatro-cartaz-2002.jpg"}
                  alt="Cartaz original da montagem de 2002 de Don Quijote de la Mancha"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </figure>
              <div className="relative border border-gold/20 bg-gradient-to-br from-ink-700/80 to-ink-900/80 p-7 flex flex-col justify-center grain">
                <p className="eyebrow !text-gold/80 mb-4">a montagem de 2002</p>
                <p className="font-serif text-sm md:text-base text-parchment/75 leading-relaxed text-pretty">
                  O cartaz original da estreia: adaptação em dois atos encenada
                  pela turma de formandos em Letras da UCPel — Extensão Jaguarão,
                  com apoio da Casa de Cultura de Jaguarão.
                </p>
                <p className="mt-4 font-sans text-[10px] uppercase tracking-widest2 text-parchment/40">
                  Fotos: Celso Caetano
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
