export default function ResumePage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="py-20 border-b border-white/10">

        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-4">
            Professional Resume
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Karl-Heinz Louis Abiola
          </h1>

          <p className="text-lg text-gray-300 max-w-4xl leading-relaxed">
            AI Engineer • Full Stack Developer • IT Support Specialist •
            System Administrator • Cybersecurity Professional
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition"
            >
              Download CV
            </a>

            <a
              href="https://wa.me/254759606629"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 hover:border-blue-500 px-6 py-3 rounded-xl transition"
            >
              Contact Me
            </a>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section className="py-16">

        <div className="container-enterprise">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white/5 p-6 rounded-3xl text-center">
              <h2 className="text-3xl font-bold text-blue-500">10+</h2>
              <p className="mt-2 text-sm text-gray-400">
                Projects
              </p>
            </div>

            <div className="bg-white/5 p-6 rounded-3xl text-center">
              <h2 className="text-3xl font-bold text-blue-500">25+</h2>
              <p className="mt-2 text-sm text-gray-400">
                Certifications
              </p>
            </div>

            <div className="bg-white/5 p-6 rounded-3xl text-center">
              <h2 className="text-3xl font-bold text-blue-500">AI</h2>
              <p className="mt-2 text-sm text-gray-400">
                Focused Career
              </p>
            </div>

            <div className="bg-white/5 p-6 rounded-3xl text-center">
              <h2 className="text-3xl font-bold text-blue-500">100%</h2>
              <p className="mt-2 text-sm text-gray-400">
                Commitment
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* EXPERIENCE */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Professional Experience
          </h2>

          <div className="bg-white/5 rounded-3xl p-8">

            <h3 className="text-xl font-semibold mb-3">
              AI Data Specialist & Technology Professional
            </h3>

            <p className="text-gray-400 leading-8">
              Experience across AI data annotation, NLP,
              NER, LiDAR annotation, IT support,
              cybersecurity, system administration,
              automation and software development.
            </p>

          </div>

        </div>

      </section>

      {/* EDUCATION */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Education
          </h2>

          <div className="bg-white/5 rounded-3xl p-8">

            <h3 className="text-xl font-semibold mb-3">
              Bachelor of Science in Information Technology
            </h3>

            <p className="text-gray-400">
              Jomo Kenyatta University of Agriculture and Technology
            </p>

          </div>

        </div>

      </section>

      {/* SKILLS */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Core Skills
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {[
              "Artificial Intelligence",
              "Machine Learning",
              "NLP & NER",
              "Data Annotation",
              "Cybersecurity",
              "System Administration",
              "IT Support",
              "Cloud Computing",
              "Full Stack Development",
            ].map((skill) => (
              <div
                key={skill}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 text-gray-300"
              >
                {skill}
              </div>
            ))}

          </div>

        </div>

      </section>

    </main>
  );
}