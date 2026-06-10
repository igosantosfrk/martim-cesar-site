import { BookOpen, Music2, Drama, Trophy } from "lucide-react";

const stats = [
  { icon: BookOpen, num: "9", label: "Livros publicados" },
  { icon: Music2, num: "12+", label: "Trabalhos discográficos" },
  { icon: Drama, num: "1", label: "Peça teatral" },
  { icon: Trophy, num: "30+", label: "Premiações" },
];

export default function About() {
  return (
    <section id="sobre" className="relative py-28 md:py-40">
      <div className="container-prose grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">
        <div className="lg:col-span-5 reveal">
          <p className="eyebrow mb-6">o autor</p>
          <h2 className="h-section">
            Um poeta entre <em className="font-serif italic text-gold">duas margens</em> —
            a do Prata e a do Atlântico.
          </h2>
          <div className="mt-10 divider-gold" />
          <div className="mt-10 space-y-5 body-prose">
            <p>
              Integrante do grupo poético-musical <strong className="text-gold">Caminhos de Si</strong>,
              Martim César construiu uma obra em que poesia escrita e palavra cantada
              caminham juntas. Apresentou-se em feiras do livro, fóruns sociais e saraus
              do Rio Grande do Sul ao Uruguai, sempre fiel à matéria-prima do verso.
            </p>
            <p>
              Foi <em>duas vezes</em> vencedor do prêmio Rua dos Cataventos da Sociedade
              Mario Quintana de Poesia; venceu festivais como o Reponte de São Lourenço
              do Sul, o Martín Fierro de Sant'Ana do Livramento, o Laçador de Porto
              Alegre, o Círio de Pelotas, o Pampa & Cerrado de Brasília e o Festival
              Nacional da Reforma Agrária.
            </p>
            <p>
              É coautor da peça <em>O engenhoso fidalgo Dom Quixote de La Mancha</em>,
              indicado ao Açorianos 2010 como melhor letrista do RS, e vencedor recente
              da Califórnia da Canção e do Festival Nacional da Moenda — em ambos
              recebendo também o troféu de melhor poesia.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 reveal">
          <div className="relative">
            <div className="absolute inset-0 bg-gold/5 blur-3xl rounded-full" />
            <div className="relative grid grid-cols-2 gap-px bg-gold/15 border border-gold/15 shadow-book">
              {stats.map(({ icon: Icon, num, label }) => (
                <div
                  key={label}
                  className="bg-ink-800 p-8 md:p-10 flex flex-col items-start gap-4"
                >
                  <Icon size={22} className="text-gold/80" strokeWidth={1.2} />
                  <div className="font-display text-5xl md:text-6xl text-gold leading-none">
                    {num}
                  </div>
                  <div className="font-sans text-[11px] uppercase tracking-widest2 text-parchment/60">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <figure className="mt-10 border-l-2 border-gold/40 pl-6">
            <blockquote className="font-display italic text-2xl md:text-3xl text-parchment/90 leading-snug">
              “Portugal tornou-se ilha; <br />
              a Espanha, quando a nomeio, <br />
              acende-se em mim como vela <br />
              na boca escura do tempo.”
            </blockquote>
            <figcaption className="mt-4 eyebrow">
              do álbum <span className="text-parchment/80">Doze Cantos Ibéricos</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
