export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gold/15 py-14 mt-10">
      <div className="container-prose flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={import.meta.env.BASE_URL + 'martim-dourado.png'}
            alt="Martim César"
            className="h-6 w-auto opacity-80"
          />
          <span className="font-sans text-[11px] uppercase tracking-widest2 text-parchment/50">
            poeta · letrista · dramaturgo
          </span>
        </div>

        <p className="font-display italic text-gold/70 text-center text-sm md:text-base">
          “A palavra é uma fronteira que se atravessa cantando.”
        </p>

        <p className="font-sans text-[11px] uppercase tracking-widest2 text-parchment/40">
          © {year} Martim César
        </p>
      </div>
    </footer>
  );
}
