import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contato" className="relative py-28 md:py-40 border-t border-gold/10 overflow-hidden">
      {/* fundo: foto de Martim Cesar */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <img
          src={import.meta.env.BASE_URL + "contato-bg.jpg"}
          alt=""
          className="w-full h-full object-cover object-top opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/55 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/55 via-transparent to-ink-900/55" />
      </div>
      <div className="container-prose relative">
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5 reveal">
            <p className="eyebrow mb-6">contato</p>
            <h2 className="h-section">
              Para shows, leituras, <em className="font-serif italic text-gold">aulas e novas edições.</em>
            </h2>
            <p className="lede mt-7">
              Apresentações solo ou com o grupo Caminhos de Si, oficinas de poesia,
              parcerias editoriais e de imprensa.
            </p>
          </div>

          <div className="lg:col-span-7 reveal">
            <ul className="divide-y divide-gold/10 border-y border-gold/10">
              <ContactRow
                icon={Mail}
                label="E-mail"
                value="martices20@gmail.com"
                href="mailto:martices20@gmail.com"
              />
              <ContactRow
                icon={Phone}
                label="Telefone"
                value="+55 (53) 9 9104-9388"
                href="tel:+5553991049388"
              />
              <ContactRow
                icon={MapPin}
                label="Endereço"
                value="Rua Brigadeiro Manoel de Souza, 11 · ap. 303 — Jaguarão / RS · 96.300-000"
              />
            </ul>

            <a
              href="mailto:martices20@gmail.com?subject=Contato pelo site"
              className="btn-gold mt-10"
            >
              <Mail size={16} />
              Enviar mensagem
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="grid grid-cols-[3rem_8rem_1fr] items-center gap-6 py-6 group">
      <Icon size={18} strokeWidth={1.3} className="text-gold/80" />
      <span className="font-sans text-[11px] uppercase tracking-widest2 text-parchment/50">
        {label}
      </span>
      <span className="font-serif text-base md:text-lg text-parchment/90 group-hover:text-gold transition-colors">
        {value}
      </span>
    </div>
  );
  return (
    <li>
      {href ? (
        <a href={href} className="block">
          {inner}
        </a>
      ) : (
        inner
      )}
    </li>
  );
}
