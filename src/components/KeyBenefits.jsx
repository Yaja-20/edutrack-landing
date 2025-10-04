export default function KeyBenefits() {
  return (
    <section id="benefits" className="bg-grayCustom py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Titre principal */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
            <span className="block">Learn smarter.</span>
            <span className="block">Stay motivated.</span>
            <span className="block">Get certified.</span>
          </h2>
          <p className="mt-3 text-gray-600 text-lg">
            Three ways EduTrack helps you progress from day one.
          </p>
        </div>

        {/* 3 cartes */}
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          
          {/* Card 1 */}
          <article className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-semibold">Track your progress</h3>
            <p className="mt-1 text-gray-500 text-sm">See your learning at a glance.</p>

            <img src="/graph.jpg" alt="progress chart" className="mt-4 rounded-lg" />

            <p className="mt-4 text-gray-600">
              Visual dashboards, streaks and weekly reports keep you on track.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 justify-center">
  {["Daily streaks","Course milestones","Weekly report email"].map((b, i) => (
    <span 
      key={b} 
      className={`w-28 h-28 flex items-center justify-center text-center rounded-full text-white text-xs font-semibold leading-tight ${
        i === 0 ? "bg-green-500" : i === 1 ? "bg-green-400" : "bg-green-600"
      }`}
    >
      {b}
    </span>
  ))}
</div>
          </article>

          {/* Card 2 */}
          <article className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-semibold">Personalized learning</h3>
            <p className="mt-1 text-gray-500 text-sm">Lessons that adapt to you.</p>

            <img src="/iascreen.jpg" alt="AI screen" className="mt-4 rounded-lg" />

            <p className="mt-4 text-gray-600">
              AI recommends the next best step based on your goals and schedule.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              {["Adaptive difficulty","Smart reminders","Goal-based roadmap"].map((b, i) => (
                <span 
                  key={b} 
                  className={`w-28 h-28 flex items-center justify-center text-center rounded-full text-white text-xs font-semibold leading-tight ${
                    i === 0 ? "bg-indigo-400" : i === 1 ? "bg-indigo-500" : "bg-indigo-600"
                  }`}
                >
                  {b}
                </span>
              ))}
            </div>
          </article>

          {/* Card 3 */}
          <article className="bg-white rounded-2xl shadow-md p-6">
            <h3 className="text-xl font-semibold">Certification &amp; career boost</h3>
            <p className="mt-1 text-gray-500 text-sm">Prove your skills.</p>

            <img src="/diplome.jpg" alt="certificate" className="mt-4 rounded-lg" />

            <p className="mt-4 text-gray-600">
              Earn verifiable certificates and share them on LinkedIn in one click.
            </p>

            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              {["Verified badges","Downloadable certificates","Portfolio-ready projects"].map((b, i) => (
                <span 
                  key={b} 
                  className={`w-28 h-28 flex items-center justify-center text-center rounded-full text-white text-xs font-semibold leading-tight ${
                    i === 0 ? "bg-yellow-400" : i === 1 ? "bg-orange-400" : "bg-pink-400"
                  }`}
                >
                  {b}
                </span>
              ))}
            </div>
          </article>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="#start" className="inline-block px-6 py-3 rounded-xl bg-black text-white font-semibold">
            Start for free
          </a>
        </div>
      </div>
    </section>
  );
}
