export default function Hero() {
  return (
    <section id="hero" className="bg-black text-white">
      {/* Bandeau supérieur */}
      <div className="containered pt-6 pb-8">
        <div className="flex items-center justify-between">
          {/* Logo / nom */}
          <div className="text-3xl md:text-4xl font-extrabold tracking-wide">
            <span className="bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,255,0,0.25)]">
              EduTrack
            </span>
          </div>

          {/* Icônes placeholder */}
          <div className="hidden sm:flex items-center gap-3 text-white/80">
            <span className="h-9 w-9 rounded-md border border-white/30 grid place-items-center">↶</span>
            <span className="h-9 w-9 rounded-md border border-white/30 grid place-items-center">↷</span>
            <span className="h-9 w-9 rounded-md border border-white/30 grid place-items-center">▦</span>
          </div>
        </div>

        {/* Slogan */}
        <p className="mt-4 text-center italic text-white/90">
          Because education is the beginning of a life change
        </p>

        {/* Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href="#start"
            className="px-5 py-2 rounded-full bg-emerald-500 text-black font-semibold shadow-[0_3px_0_0_rgba(0,0,0,0.35)]"
          >
            Start a new course
          </a>
          <a
            href="#progress"
            className="px-5 py-2 rounded-full bg-indigo-600 text-white font-semibold shadow-[0_3px_0_0_rgba(0,0,0,0.35)]"
          >
            Track your progress
          </a>
          <a
            href="#personalized"
            className="px-5 py-2 rounded-full bg-fuchsia-700 text-white font-semibold shadow-[0_3px_0_0_rgba(0,0,0,0.35)]"
          >
            Personalized courses
          </a>
        </div>

        {/* ✅ Bouton vers le portfolio */}
        <div className="mt-8 text-center">
          <a
            href="https://yannis-portfolio-ux-ui.netlify.app/"
            target="_blank"
            rel="noreferrer"
            className="inline-block px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            Voir mes autres projet sur mon portfolio
          </a>
        </div>
      </div>

      {/* Image “SUCCESS” */}
      <div className="bg-black">
        <div className="w-full">
          <div className="overflow-hidden rounded-md">
            <img
              src="/success.jpg" // 👈 correspond à ton fichier dans /public
              alt="Success — go get it"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
