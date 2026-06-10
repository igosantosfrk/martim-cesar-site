import { Camera, ExternalLink } from "lucide-react";

const releaseParagraphs = [
  "Martim César — autor de diversos livros de poesia e de contos, com ênfase de transição entre a América Latina de língua espanhola e portuguesa. Vencedor por duas vezes do prêmio Rua dos Cataventos da Sociedade Mario Quintana e do Prêmio Pindorama de Poesia 2021 (Unipampa, UFPel e UFSM).",
  "Apresentador das oficinas poético-musicais Poemarte (ibero-americana e autoral) e Cantigas de Rodamundo (infantil). Vencedor do prêmio Açorianos 2017 — maior premiação artística do Rio Grande do Sul.",
  "Criador de trilhas de documentários e da peça O Sonho de Cervantes, sobre a obra El Ingenioso Hidalgo Don Quijote de la Mancha. Autor de 15 trabalhos discográficos em parceria com músicos uruguaios, argentinos e brasileiros.",
];

const items = [
  {
    icon: Camera,
    title: "Retrato em alta resolução",
    desc: "Foto oficial do autor por Elis Vasconcellos, livre para uso editorial com crédito.",
    href: import.meta.env.BASE_URL + "martim-foto-elis-vasconcellos.jpg",
    cta: "Baixar foto",
  },
  {
    icon: ExternalLink,
    title: "A Martim o que é de Martim",
    desc: "Perfil no blog Américas, de Enilton Grill.",
    href: "https://americas-grill.blogspot.com/",
    cta: "Acessar perfil",
  },
];

export default function Press() {
  return (
    <section id="imprensa" className="relative py-28 md:py-40 border-t border-gold/10">
      <div className="container-prose">
        <header className="max-w-2xl reveal">
          <p className="eyebrow mb-6">imprensa & material</p>
          <h2 className="h-section">
            Para jornalistas, festivais <em className="font-serif italic text-gold">e curadores.</em>
          </h2>
        </header>

        {/* Release oficial com retrato */}
        <div className="mt-16 grid lg:grid-cols-12 gap-10 items-stretch reveal">
          <figure className="lg:col-span-5 relative border border-gold/25 shadow-book overflow-hidden grain min-h-[320px]">
            <img
              src={import.meta.env.BASE_URL + "martim-foto-elis-vasconcellos.jpg"}
              alt="Retrato de Martim César"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/90 to-transparent pt-14 pb-4 px-5">
              <figcaption className="font-sans text-[10px] uppercase tracking-widest2 text-parchment/55 text-right">
                Foto: Elis Vasconcellos
              </figcaption>
            </div>
          </figure>

          <div className="lg:col-span-7 border border-gold/15 bg-ink-800/60 p-8 md:p-12 grain relative">
            <p className="eyebrow !text-gold/80 mb-6">release oficial</p>
            <div className="space-y-5">
              {releaseParagraphs.map((p, i) => (
                <p
                  key={i}
                  className="font-serif text-sm md:text-base text-parchment/75 leading-relaxed text-pretty"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-5 reveal">
          {items.map(({ icon: Icon, title, desc, href, cta }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group p-8 md:p-10 border border-gold/15 bg-ink-800/60 hover:border-gold/40 hover:bg-ink-700/70 transition-all duration-500"
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0 w-12 h-12 border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold/10 transition-colors duration-500">
                  <Icon size={18} strokeWidth={1.4} />
                </div>
                <div className="flex-1">
                  <h3 className="font-editorial text-2xl text-parchment/95 leading-snug">
                    {title}
                  </h3>
                  <p className="mt-2 font-serif text-sm text-parchment/60 leading-relaxed">
                    {desc}
                  </p>
                  <p className="mt-5 font-sans text-[11px] uppercase tracking-widest2 text-gold/70 group-hover:text-gold transition-colors duration-300">
                    {cta} →
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
