import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="topo" className="relative min-h-screen flex items-center overflow-hidden">
      {/* atmosfera */}
      <div className="absolute inset-0 -z-10">
        {/* foto de fundo — Posta do Chuy */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${import.meta.env.BASE_URL}hero-bg.jpg')` }}
        />
        {/* escurecimento para manter a assinatura e os textos legíveis */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/85 via-ink-900/65 to-ink-900/95" />
        <div className="absolute inset-0 bg-vignette opacity-90" />
        <div className="absolute inset-0 bg-noise opacity-25 mix-blend-overlay" />
        <div className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[1100px] h-[1100px] rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="container-prose relative pt-28 pb-24">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.1 }}
          className="eyebrow text-center"
        >
          obra reunida · poesia · canção · teatro
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.6, delay: 0.2 }}
          className="mt-10 flex justify-center"
        >
          <img
            src={import.meta.env.BASE_URL + 'martim-dourado.png'}
            alt="Martim César"
            className="w-[min(640px,82vw)] h-auto drop-shadow-[0_0_40px_rgba(201,169,106,0.25)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="mt-10 max-w-2xl mx-auto text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-7">
            <span className="h-px w-14 bg-gold/50" />
            <span className="eyebrow !text-gold">est. 1965 · pampa · ibéria</span>
            <span className="h-px w-14 bg-gold/50" />
          </div>

          <p className="lede">
            “Doze cantos ibéricos e uma canção brasileira.”
            <br />
            <span className="not-italic text-parchment/70 text-base mt-2 block">
              Nove livros, mais de uma dezena de álbuns, uma peça a partir do Quixote.
              Uma obra que atravessa fronteiras como quem atravessa palavras.
            </span>
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-5"
          >
            <a href="#literatura" className="btn-gold">Conheça a obra</a>
            <a href="#musica" className="btn-ghost">Ouça as canções</a>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-cue opacity-60" />
      </div>
    </section>
  );
}
