import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center">

      <div className="container-enterprise py-16 md:py-24">

        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* LEFT SIDE */}

          <div>

            <p className="uppercase tracking-[3px] text-blue-500 text-xs md:text-sm font-semibold mb-4">
              AI • MACHINE LEARNING • IT SUPPORT • CYBERSECURITY
            </p>

            <p className="text-gray-400 text-base md:text-lg mb-4">
              Karl-Heinz Louis Abiola
            </p>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight">
              Building Intelligent Software
              <span className="block text-blue-500">
                & AI Solutions
              </span>
            </h1>

            <p className="text-base md:text-xl text-gray-300 mt-6 leading-relaxed max-w-3xl">
              AI Engineering • Data Annotation • Machine Learning •
              Full Stack Development • Cybersecurity • Cloud Infrastructure •
              System Administration • IT Support
            </p>

            <p className="text-gray-400 text-sm md:text-lg mt-6 leading-8 max-w-2xl">
              Helping organizations build scalable software,
              intelligent AI systems, secure infrastructure,
              cloud solutions and modern digital experiences
              that accelerate innovation, efficiency and growth.
            </p>

            {/* BUTTONS */}

            <div className="flex flex-wrap gap-3 md:gap-4 mt-8">

              <Link
                href="/projects"
                className="btn-primary"
              >
                View Portfolio
              </Link>

              <Link
                href="/certifications-awards"
                className="btn-secondary"
              >
                Certifications
              </Link>

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=karlheinzlouis6@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Email Me
              </a>

            </div>

            {/* STATS */}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">

              <div className="enterprise-card p-4 text-center">

                <h3 className="text-2xl md:text-3xl font-bold text-blue-500">
                  10+
                </h3>

                <p className="text-xs md:text-sm text-gray-400 mt-2">
                  Projects
                </p>

              </div>

              <div className="enterprise-card p-4 text-center">

                <h3 className="text-2xl md:text-3xl font-bold text-blue-500">
                  25+
                </h3>

                <p className="text-xs md:text-sm text-gray-400 mt-2">
                  Certifications
                </p>

              </div>

              <div className="enterprise-card p-4 text-center">

                <h3 className="text-2xl md:text-3xl font-bold text-blue-500">
                  AI
                </h3>

                <p className="text-xs md:text-sm text-gray-400 mt-2">
                  Focused
                </p>

              </div>

              <div className="enterprise-card p-4 text-center">

                <h3 className="text-2xl md:text-3xl font-bold text-blue-500">
                  100%
                </h3>

                <p className="text-xs md:text-sm text-gray-400 mt-2">
                  Commitment
                </p>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="flex justify-center lg:justify-end order-first lg:order-last">

            <div className="relative">

              <div className="absolute inset-0 bg-blue-600 blur-[120px] opacity-20 rounded-full" />

              <Image
                src="/images/profile/profile.png"
                alt="Karl-Heinz Louis Abiola"
                width={580}
                height={580}
                priority
                className="relative rounded-full border border-blue-500/20 object-cover shadow-2xl w-[260px] sm:w-[320px] md:w-[420px] lg:w-[520px] xl:w-[580px] h-auto"
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}