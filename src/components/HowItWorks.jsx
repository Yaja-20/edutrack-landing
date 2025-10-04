function Row({ title, text, img, imgAlt, flip = false }) {
  return (
    <div className={`grid items-center gap-10 md:grid-cols-2 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}>
      {/* Visuel */}
      <div>
        <img
          src={img}
          alt={imgAlt}
          className="w-full max-w-xs mx-auto rounded-2xl border border-gray-200 shadow-sm"
        />
      </div>

      {/* Texte */}
      <div>
        <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">{title}</h3>
        <p className="mt-3 text-gray-600 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how" className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Titre & sous-titre */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold">How EduTrack helps you succeed</h2>
          <p className="mt-3 text-gray-600">
            Three powerful features designed to make your learning journey simple and effective.
          </p>
        </div>

        {/* 3 lignes alternées (comme ta maquette) */}
        <div className="mt-12 space-y-16">
          <Row
            title="Stay on top of your learning"
            text="Your personal dashboard centralizes courses, deadlines and progress charts so you never lose track."
            img="/statfiles.jpg"           // 👈 respecte la casse exactement
            imgAlt="Progress charts and statuses"
          />

          <Row
            flip
            title="Learn what matters to you"
            text="EduTrack’s AI suggests the next best lesson based on your profile, schedule and goals."
            img="/aipics.jpg"
            imgAlt="AI recommendations"
          />

          <Row
            title="Celebrate your progress"
            text="Earn verified certificates for each course and share them instantly on LinkedIn."
            img="/diplomaLinkedIn.jpg"
            imgAlt="Diploma shared on LinkedIn"
          />
        </div>
      </div>
    </section>
  );
}
