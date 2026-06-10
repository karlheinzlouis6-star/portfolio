import SITE from "../constants/site";

export default function AboutPage() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}

      <section className="py-16 lg:py-24 border-b border-white/10">

        <div className="container-enterprise">

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* LEFT */}

            <div>

              <p className="uppercase tracking-[4px] text-blue-500 text-sm font-semibold mb-4">
                About Me
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                Karl-Heinz Louis Abiola
              </h1>

              <p className="text-blue-500 text-lg font-medium mb-6">
                AI Engineer • Full Stack Developer • System Administrator
              </p>

              <p className="text-gray-400 text-base md:text-lg leading-8 max-w-2xl">
                Technology professional focused on Artificial Intelligence,
                Software Engineering, IT Infrastructure, Cybersecurity,
                Data Annotation and Enterprise Technology Solutions.

                I help organizations build intelligent software,
                scalable digital systems, secure infrastructure,
                and modern technology solutions that accelerate
                innovation and business growth.
              </p>

            </div>

            {/* RIGHT */}

            <div>

              <div className="overflow-hidden rounded-3xl border border-white/10 max-w-lg ml-auto">

                <img
                  src="/profile.jpg"
                  alt="Karl-Heinz Louis Abiola"
                  className="w-full h-auto object-cover"
                />

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* JOURNEY */}

      <section className="py-20">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            My Journey Into Technology
          </h2>

          <p className="text-gray-400 text-base md:text-lg leading-8 max-w-5xl">
            My journey into technology began with a passion for solving
            real-world problems through innovation and digital systems.

            Over the years, I have built expertise in Artificial
            Intelligence, Software Development, IT Support,
            Cybersecurity, Data Annotation, Machine Learning,
            Cloud Technologies and System Administration.

            I continuously invest in professional growth through
            certifications from Microsoft, Google, Cisco, IBM,
            AWS and other global technology leaders.
          </p>

        </div>

      </section>

      {/* MISSION VISION */}

      <section className="py-20 border-t border-white/10">

        <div className="container-enterprise">

          <div className="grid md:grid-cols-2 gap-8">

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

              <h3 className="text-2xl font-bold mb-4">
                Mission
              </h3>

              <p className="text-gray-400 leading-8">
                To create innovative software solutions,
                intelligent AI systems and secure digital
                infrastructures that empower businesses,
                organizations and communities.
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

              <h3 className="text-2xl font-bold mb-4">
                Vision
              </h3>

              <p className="text-gray-400 leading-8">
                To become a globally recognized technology
                leader delivering transformative digital
                experiences through innovation, excellence
                and continuous learning.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CORE VALUES */}

      <section className="py-20 border-t border-white/10">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Core Values
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              "Innovation",
              "Integrity",
              "Excellence",
              "Continuous Learning",
            ].map((value) => (
              <div
                key={value}
                className="bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <h3 className="text-lg font-semibold">
                  {value}
                </h3>
              </div>
            ))}

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="py-20 border-t border-white/10">

        <div className="container-enterprise">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white/5 rounded-3xl p-8 text-center">
              <h3 className="text-4xl font-bold text-blue-500">
                {SITE.stats.projects}
              </h3>
              <p className="mt-3 text-gray-400">
                Projects
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-8 text-center">
              <h3 className="text-4xl font-bold text-blue-500">
                {SITE.stats.technologies}
              </h3>
              <p className="mt-3 text-gray-400">
                Technologies
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-8 text-center">
              <h3 className="text-4xl font-bold text-blue-500">
                {SITE.stats.certifications}
              </h3>
              <p className="mt-3 text-gray-400">
                Certifications
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-8 text-center">
              <h3 className="text-4xl font-bold text-blue-500">
                {SITE.stats.commitment}
              </h3>
              <p className="mt-3 text-gray-400">
                Commitment
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}