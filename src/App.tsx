import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Books from "./components/Books";
import Music from "./components/Music";
import Theatre from "./components/Theatre";
import Awards from "./components/Awards";
import Press from "./components/Press";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen text-parchment">
      <Nav />
      <main>
        <Hero />
        <About />
        <Books />
        <Music />
        <Theatre />
        <Awards />
        <Press />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
