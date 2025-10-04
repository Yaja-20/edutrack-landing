import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/* Petit composant qui révèle son contenu à l’apparition dans la fenêtre */
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setShow(true),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transform transition-all duration-700 ease-out ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function About() {
  return (
    <section className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-6 py-16">

        {/* Header */}
        <Reveal className="text-center" delay={0}>
          <h1 className="text-4xl md:text-5xl font-bold">About EduTrack</h1>
          <p className="mt-4 text-lg text-gray-700 max-w-3xl mx-auto">
            EduTrack est un projet <span className="font-semibold">SaaS fictif</span> créé pour
            mon portfolio afin de démontrer mes compétences en <span className="font-semibold">UX/UI</span> et
            <span className="font-semibold"> front-end (React + Tailwind)</span>. L’objectif : une landing
            moderne, crédible, et orientée conversion.
          </p>
        </Reveal>

        {/* 2 colonnes intro */}
        <div className="grid md:grid-cols-2 gap-10 mt-12">
          <Reveal className="bg-white rounded-2xl p-6 shadow-sm" delay={50}>
            <h2 className="text-2xl font-semibold mb-3">🌱 Mon cheminement</h2>
            <p className="text-gray-600 leading-relaxed">
              Définition de l’identité, wireframes, maquettes Figma, puis intégration
              modulaire en React. J’ai découpé la page en sections (Hero, Benefits,
              How it works, Social proof, Pricing, FAQ, CTA/Footer) pour rester clair
              et maintenable.
            </p>
          </Reveal>

          <Reveal className="bg-white rounded-2xl p-6 shadow-sm" delay={150}>
            <h2 className="text-2xl font-semibold mb-3">🎯 Ma vision UX/UI</h2>
            <p className="text-gray-600 leading-relaxed">
              Priorité à la lisibilité, des rythmes visuels nets, et des CTA visibles.
              Le storytelling motive (progression, badges, certificat), et renforce la
              crédibilité via la preuve sociale.
            </p>
          </Reveal>
        </div>

        {/* Timeline process */}
        <Reveal className="mt-16" delay={100}>
          <h3 className="text-2xl font-bold mb-6 text-center">Process (timeline)</h3>
          <div className="relative pl-6 md:pl-10">
            <div className="absolute left-2 md:left-4 top-0 bottom-0 w-px bg-gray-300"></div>

            {[
              { t: "Recherche & objectifs", d: "Cadrage, users, messages clés, structure de la page." },
              { t: "Design Figma", d: "Hero, bénéfices, features, pricing, FAQ, footer. Variantes & responsive." },
              { t: "Intégration React", d: "Composants modulaires + Tailwind. Images optimisées, ancres de navigation." },
              { t: "Finition & accessibilité", d: "Contraste, focus, scroll-smooth, liens vers sections/pages." },
            ].map((item, i) => (
              <Reveal key={i} delay={150 + i * 120}>
                <div className="mb-8 md:mb-10 flex items-start gap-4">
                  <span className="mt-1 inline-block h-3 w-3 rounded-full bg-indigo-600 shadow ring-2 ring-white"></span>
                  <div className="bg-white rounded-xl p-4 shadow-sm w-full">
                    <p className="font-semibold">{item.t}</p>
                    <p className="text-gray-600 mt-1">{item.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Stack */}
        <Reveal className="mt-10 text-center" delay={100}>
          <h3 className="text-2xl font-bold">Stack & outils</h3>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {["React", "Vite", "Tailwind", "Figma", "Git", "Netlify/Vercel"].map((s, i) => (
              <span
                key={s}
                className="px-4 py-2 rounded-full bg-white text-gray-800 border border-gray-200 shadow-sm"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>

        {/* CTA */}
        <Reveal className="mt-12 text-center" delay={0}>
          <Link
            to="/"
            className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition"
          >
            ← Retour à l’accueil
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
