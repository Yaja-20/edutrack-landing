import { Link } from "react-router-dom";

export default function CTAFooter() {
  return (
    <>
      {/* CTA final */}
      <section
        id="cta"
        className="text-white"
        style={{ background: "linear-gradient(135deg,#7C3AED,#1E3A8A)" }} // violet -> bleu marine
      >
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Ready to start your learning journey?
          </h2>
          <p className="mt-3 text-white/90">
            Join thousands of learners using EduTrack to stay motivated and get
            certified.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Primary CTA */}
            <a
              href="/#pricing" /* <-- fonctionne aussi depuis /about */
              className="px-8 py-3 rounded-2xl bg-[#10B981] text-black font-extrabold shadow-[0_6px_0_rgba(0,0,0,0.25)] hover:translate-y-[-1px] active:translate-y-[1px] transition"
            >
              Start for free
            </a>

            {/* Secondary “ghost” */}
            <a
              href="/#how" /* <-- idem */
              className="px-8 py-3 rounded-2xl border-2 border-white/90 text-white font-semibold hover:bg-white/10 transition"
            >
              See how it works
            </a>
          </div>

          <p className="mt-4 text-sm text-white/85">
            No credit card required. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="text-gray-200"
        style={{ background: "linear-gradient(135deg,#3D2DBE,#153065)" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">
          <FooterCol
            title="Product"
            links={[
              { label: "Features", to: "/#how" }, // section How it works
              { label: "Pricing", to: "/#pricing" },
              { label: "FAQ", to: "/#faq" },
            ]}
          />

          <FooterCol
            title="Company"
            links={[
              { label: "About", to: "/about" }, // route React Router
              { label: "Careers" },
              { label: "Contact", href: "https://yannis-portfolio-ux-ui.netlify.app/#contact" },
            ]}
          />

          <FooterCol
            title="Resources"
            links={[
              { label: "Blog" },
              { label: "Help Center" },
              { label: "Guides" },
            ]}
          />

          <FooterCol
            title="Legal"
            links={[
              { label: "Privacy Policy" },
              { label: "Terms of Service" },
              { label: "Cookies" },
            ]}
          />
        </div>

        {/* Divider + copyright + socials */}
        <div className="border-t border-white/15">
          <div className="max-w-7xl mx-auto px-6 py-8 text-center">
            <p className="font-semibold">© 2025 EduTrack — All rights reserved.</p>

            {/* Socials */}
            <div className="mt-4 flex justify-center gap-6 text-white/90">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="transition hover:opacity-100 opacity-90 hover:scale-105"
              >
                {/* LinkedIn */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.63 4.75 6.05V23h-4v-5.5c0-1.32-.02-3-1.82-3-1.82 0-2.1 1.42-2.1 2.9V23h-4V8.5z"/>
                </svg>
              </a>

              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="transition hover:opacity-100 opacity-90 hover:scale-105"
              >
                {/* X / Twitter */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2H21l-6.86 7.826L22.5 22h-6.59l-5.16-6.33L4.5 22H2l7.57-8.64L1.5 2h6.75l4.66 5.82L18.244 2Zm-2.32 18h1.77L7.17 4H5.32l10.603 16Z"/>
                </svg>
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="transition hover:opacity-100 opacity-90 hover:scale-105"
              >
                {/* YouTube */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.5 6.2a3.4 3.4 0 0 0-2.4-2.4C19 3.3 12 3.3 12 3.3s-7 0-9.1.5A3.4 3.4 0 0 0 .5 6.2 35.8 35.8 0 0 0 0 12a35.8 35.8 0 0 0 .5 5.8 3.4 3.4 0 0 0 2.4 2.4c2.1.5 9.1.5 9.1.5s7 0 9.1-.5a3.4 3.4 0 0 0 2.4-2.4A35.8 35.8 0 0 0 24 12a35.8 35.8 0 0 0-.5-5.8ZM9.75 15.5V8.5l6.25 3.5-6.25 3.5Z"/>
                </svg>
              </a>
            </div>

            {/* Disclaimers */}
            <div className="mt-6 space-y-4 text-[13px] leading-relaxed text-white/85 max-w-3xl mx-auto">
              <p>
                EduTrack is a fictitious SaaS created for portfolio purposes to showcase
                my UX/UI and front-end skills. Some data and logos shown are illustrative.
                A real product version may be developed in the future.
              </p>
              <p>
                EduTrack est un SaaS fictif créé pour mon portfolio afin de présenter mes
                compétences UX/UI et front-end. Certaines données et logos sont illustratifs.
                Toute ressemblance avec des sites, entreprises ou produits existants serait
                purement fortuite et non intentionnelle. Une version réelle du produit pourrait
                voir le jour ultérieurement.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

/* -------- FooterCol -------- */
function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="font-semibold text-white">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((item, i) => {
          // compat: si on passe une string, on la transforme en objet
          const link = typeof item === "string" ? { label: item } : item;

          // 1) route interne (React Router) => /about
          if (link.to && link.to.startsWith("/") && !link.to.startsWith("/#")) {
            return (
              <li key={i}>
                <Link to={link.to} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            );
          }

          // 2) ancre vers la home => /#pricing
          if (link.to && link.to.startsWith("/#")) {
            return (
              <li key={i}>
                <a href={link.to} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            );
          }

          // 3) lien externe
          if (link.href) {
            return (
              <li key={i}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            );
          }

          // 4) placeholder / texte simple
          return (
            <li key={i}>
              <span className="opacity-90">{link.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}