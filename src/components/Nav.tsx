import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#literatura", label: "Literatura" },
  { href: "#musica", label: "Música" },
  { href: "#teatro", label: "Teatro" },
  { href: "#premios", label: "Prêmios" },
  { href: "#imprensa", label: "Imprensa" },
  { href: "#contato", label: "Contato" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink-900/85 backdrop-blur-md border-b border-gold/15"
          : "bg-transparent"
      }`}
    >
      <div className="container-prose flex items-center justify-between h-20">
        <a href="#topo" className="flex items-center gap-3">
          <img
            src={import.meta.env.BASE_URL + 'martim-dourado.png'}
            alt="Martim César"
            className="h-7 md:h-8 w-auto opacity-90"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          aria-label="Menu"
          className="lg:hidden text-parchment/80 hover:text-gold p-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-ink-900/95 border-t border-gold/15">
          <div className="container-prose py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link text-base"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
