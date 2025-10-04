import { useEffect, useRef, useState } from "react";

const QA = [
  { q: "Do I need a credit card to start?",
    a: "No. You can sign up for the free plan without any payment details." },
  { q: "Can I cancel anytime?",
    a: "Yes. You can stop your subscription whenever you want, no hidden fees, any payment details." },
  { q: "Will I get a certificate?",
    a: "Yes. With the Pro plan, you receive verified certificates you can share on LinkedIn." },
  { q: "Is EduTrack suitable for beginners?",
    a: "Absolutely. Courses are designed for all levels, and recommendations adapt to your pace." },
  { q: "Do you offer team discounts?",
    a: "Yes, our Team plan includes discounts and an admin dashboard for managing learners." },
];

// Petit composant panneau avec animation height + fade + slide
function AnimatedPanel({ open, children, id }) {
  const ref = useRef(null);
  const [h, setH] = useState(0);

  // Calcule la hauteur du contenu pour animer max-height
  useEffect(() => {
    if (!ref.current) return;
    setH(open ? ref.current.scrollHeight : 0);
  }, [open, children]);

  return (
    <div
      id={id}
      style={{ maxHeight: h }}
      className={`overflow-hidden transition-all duration-300 ease-out
                  ${open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"}
                  rounded-xl border border-gray-300 bg-gray-100 shadow-sm mt-2`}
    >
      <div ref={ref} className="px-5 py-4 text-center text-sm text-gray-700">
        {children}
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(null); // index ouvert ou null
  return (
    <section id="faq" className="bg-white py-16">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
          <p className="mt-2 text-gray-600">Everything you need to know before getting started.</p>
        </div>

        <ul className="space-y-6">
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className={`w-full rounded-xl border border-gray-300 bg-gray-100/70 px-4 py-3 text-left shadow-sm
                              hover:bg-gray-100 transition-colors flex items-center`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                >
                  <span className="font-semibold text-gray-800">{`Q${i + 1}. ${item.q}`}</span>
                  <span className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-white border border-gray-300 text-gray-700">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>

                <AnimatedPanel open={isOpen} id={`faq-panel-${i}`}>
                  {item.a}
                </AnimatedPanel>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
