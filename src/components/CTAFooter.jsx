import { Link } from "react-router-dom";

export default function CTAFooter() {
  return (
    <>
      {/* CTA final */}
      <section
        id="cta"
        className="text-white"
        style={{ background: "linear-gradient(135deg,#7C3AED,#1E3A8A)" }}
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
              href="/#pricing"
              className="px-8 py-3 rounded-2xl bg-[#10B981] text-black font-extrabold shadow-[0_6px_0_rgba(0,0,0,0.25)] hover:translate-y-[-1px] active:translate-y-[1px] transition"
            >
              Start for free
            </a>

            {/* Secondary “ghost” */}
            <a
              href="/#how"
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
        {/* CONTENEUR UNIQUE DU FOOTER */}
        <div className="max-w-7xl mx-auto px-6 py-14">

          {/* Colonnes */}
          <div className="grid gap-10 md:grid-cols-4">
            <FooterCol
              title="Product"
              links={[
                { label: "Features", to: "/#how" },
                { label: "Pricing", to: "/#pricing" },
                { label: "FAQ", to: "/#faq" },
              ]}
            />

            <FooterCol
              title="Company"
              links={[
                { label: "About", to: "/about" }, // route interne
                { label: "Portfolio", href: "https://yannis-portfolio-ux-ui.netlify.app/" },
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

          {/* Bandeau portfolio + socials */}
          <div className="mt-10 border-t border-white/15 pt-6 flex flex-col items-center gap-4 md:flex-row md:justify-between">
            <p className="text-white/85 text-sm text-center md:text-left">
              Ce projet fait partie de mon{" "}
              <a
                href="https://yannis-portfolio-ux-ui.netlify.app/#projects"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-white/40 underline-offset-2 hover:decoration-white"
              >
                portfolio UX/UI
              </a>.
            </p>

            <div className="flex items-center gap-3">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/yannis-dejean-5526791a6/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path fill="currentColor" d="M6.94 7.5H3.75V20.25H6.94V7.5ZM5.34 3.75C4.23 3.75 3.34 4.65 3.34 5.76C3.34 6.87 4.23 7.77 5.34 7.77C6.46 7.77 7.35 6.87 7.35 5.76C7.35 4.65 6.46 3.75 5.34 3.75ZM20.25 20.25H17.06V13.91C17.06 12.4 17.03 10.44 14.98 10.44C12.9 10.44 12.59 12.11 12.59 13.8V20.25H9.41V7.5H12.45V9.12H12.49C12.92 8.3 14 7.44 15.65 7.44C19.06 7.44 20.25 9.69 20.25 12.97V20.25Z"/>
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="X / Twitter"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" className="text-white">
                  <path fill="currentColor" d="M3 3h3.5l5.1 7.1L16.8 3H21l-7.3 9.9L21 21h-3.6l-5.3-7.4L7 21H3l7.6-10.3L3 3Z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" className="text-white">
                  <path fill="currentColor" d="M10 15V9l5 3-5 3Zm12-3c0-2.5-.3-4.1-.7-5-.4-1-1.1-1.8-2.1-2.1C18.3 4.5 12 4.5 12 4.5s-6.3 0-7.2.4c-1 .3-1.7 1.1-2.1 2.1C2.3 7.9 2 9.5 2 12s.3 4.1.7 5c.4 1 1.1 1.8 2.1 2.1.9.4 7.2.4 7.2.4s6.3 0 7.2-.4c1-.3 1.7-1.1 2.1-2.1.4-.9.7-2.5.7-5Z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Disclaimers */}
          <div className="mt-6 border-t border-white/15 pt-6 text-center space-y-6">
            <p className="font-semibold">© 2025 EduTrack — All rights reserved.</p>

            <div className="space-y-3 text-[13px] leading-relaxed text-white/85 max-w-3xl mx-auto">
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

        </div>{/* fin du conteneur unique */}
      </footer>
    </>
  );
}

/* --- petite brique réutilisable --- */
function FooterCol({ title, links = [] }) {
  return (
    <div>
      <h4 className="font-semibold text-white">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((item, i) => {
          const link = typeof item === "string" ? { label: item } : item;

          // ancre vers la Home : /#id
          if (link.to && link.to.startsWith("/#")) {
            return (
              <li key={i}>
                <a href={link.to} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            );
          }

          // route interne : /about
          if (link.to && link.to.startsWith("/")) {
            return (
              <li key={i}>
                <Link to={link.to} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            );
          }

          // lien externe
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

          // placeholder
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