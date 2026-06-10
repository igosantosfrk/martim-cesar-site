import { awards } from "../data/works";

export default function Awards() {
  return (
    <section id="premios" className="relative py-28 md:py-40 border-t border-gold/10">
      <div className="container-prose">
        <header className="text-center max-w-2xl mx-auto reveal">
          <p className="eyebrow mb-6">premiações & reconhecimento</p>
          <h2 className="h-section">
            Mais de trinta <em className="font-serif italic text-gold">láureas</em> em quatro décadas.
          </h2>
          <p className="lede mt-7">
            Festivais, prêmios literários, indicações ao Açorianos —
            o que importa é a palavra que segue caminhando depois deles.
          </p>
        </header>

        <ul className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gold/10 border border-gold/10 reveal">
          {awards.map((a) => (
            <li
              key={a.title}
              className="bg-ink-800 p-8 flex flex-col gap-3 hover:bg-ink-700 transition-colors duration-500"
            >
              <span className="text-gold text-lg">✦</span>
              <h3 className="font-editorial text-xl text-parchment/95 leading-snug">
                {a.title}
              </h3>
              <p className="font-serif italic text-sm text-parchment/65 leading-relaxed">
                {a.detail}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
