export default function SocialProof() {
  return (
    <section id="social-proof" className="bg-grayCustom py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Titre */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">What do they think of us</h2>
        </div>

        {/* Témoignages */}
        <div className="grid gap-8 md:grid-cols-3">
          <blockquote className="bg-gray-50 p-6 rounded-xl shadow-sm text-center">
            {/* Avatar */}
            <img src="/sarahK.jpg" alt="Sarah" className="w-16 h-16 rounded-full mx-auto mb-4 object-cover" />
            <p className="text-gray-700 italic">
              “EduTrack kept me motivated to finish my first coding course. The dashboard is addictive!”
            </p>
            <footer className="mt-4 text-sm font-semibold text-gray-900">
              — Sarah K., Student
            </footer>
          </blockquote>

          <blockquote className="bg-gray-50 p-6 rounded-xl shadow-sm text-center">
            <img src="/alexM.jpg" alt="Alex" className="w-16 h-16 rounded-full mx-auto mb-4 object-cover" />
            <p className="text-gray-700 italic">
              “The personalized recommendations really saved me time. I always knew what to study next.”
            </p>
            <footer className="mt-4 text-sm font-semibold text-gray-900">
              — Alex M., Career switcher
            </footer>
          </blockquote>

          <blockquote className="bg-gray-50 p-6 rounded-xl shadow-sm text-center">
            <img src="/noraD.jpg" alt="Nora" className="w-16 h-16 rounded-full mx-auto mb-4 object-cover" />
            <p className="text-gray-700 italic">
              “Getting a certificate I could share on LinkedIn boosted my job applications instantly.”
            </p>
            <footer className="mt-4 text-sm font-semibold text-gray-900">
              — Nora D., Recent graduate
            </footer>
          </blockquote>
        </div>

        {/* Chiffres clés */}
        <div className="mt-16 grid gap-8 md:grid-cols-3 text-center">
          <div>
            <p className="text-4xl font-bold text-indigo-600">+10,000</p>
            <p className="text-gray-600">active learners</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-indigo-600">92%</p>
            <p className="text-gray-600">course completion rate</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-indigo-600">85%</p>
            <p className="text-gray-600">share certificates on LinkedIn</p>
          </div>
        </div>

        {/* Partenaires */}
        <div className="mt-16 text-center">
          <h3 className="text-lg font-semibold mb-6">Our partners and supports:</h3>
          <div className="flex flex-wrap justify-center gap-8 opacity-80">
            <img src="/harvar.jpg" alt="Harvard Online" className="h-10" />
            <img src="/mitx.jpg" alt="MITx" className="h-10" />
            <img src="/learn.jpg" alt="Orange Learn" className="h-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
