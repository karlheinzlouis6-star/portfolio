import {
  Mail,
  MessageCircle,
  Send,
  BrainCircuit,
  Shield,
  Server,
  Code2,
  Database,
  Briefcase,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function ContactPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="py-20 border-b border-white/10">

        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-4">
            Contact
          </p>

          <h1 className="text-4xl md:text-5xl font-bold max-w-4xl leading-tight">
            Let's Build Something Exceptional Together
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-3xl mt-6 leading-relaxed">
            Whether you're looking for AI solutions, software development,
            cybersecurity expertise, IT support, system administration,
            or technology consulting, let's discuss your project.
          </p>

        </div>

      </section>

      {/* CONTACT CARDS */}

<section className="py-16">

  <div className="container-enterprise">

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

      <a
        href="https://wa.me/254759606629"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-green-500 hover:-translate-y-1 transition-all duration-300"
      >
        <MessageCircle
          size={40}
          className="text-green-500 mb-4"
        />

        <h3 className="text-xl font-semibold mb-2">
          WhatsApp
        </h3>

        <p className="text-sm text-gray-400">
          +254 759 606 629
        </p>

      </a>

      <a
        href="mailto:karlheinzlouis6@gmail.com"
        className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
      >
        <Mail
          size={40}
          className="text-blue-500 mb-4"
        />

        <h3 className="text-xl font-semibold mb-2">
          Email
        </h3>

        <p className="text-sm text-gray-400 break-all">
          karlheinzlouis6@gmail.com
        </p>

      </a>

      <a
        href="https://github.com/karlheinzlouis6-star"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-purple-500 hover:-translate-y-1 transition-all duration-300"
      >
        <FaGithub
          size={40}
          className="text-purple-500 mb-4"
        />

        <h3 className="text-xl font-semibold mb-2">
          GitHub
        </h3>

        <p className="text-sm text-gray-400">
          View Projects
        </p>

      </a>

      <a
        href="https://linkedin.com/in/karl-heinz-abiola-6163b9221"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-cyan-500 hover:-translate-y-1 transition-all duration-300"
      >
        <FaLinkedin
          size={40}
          className="text-cyan-500 mb-4"
        />

        <h3 className="text-xl font-semibold mb-2">
          LinkedIn
        </h3>

        <p className="text-sm text-gray-400">
          Professional Network
        </p>

      </a>

    </div>

  </div>

</section>

      {/* CONTACT FORM */}

      <section className="py-16 border-t border-white/10">

  <div className="container-enterprise">

    <div className="max-w-4xl mx-auto text-center">

      <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Let's Connect
      </h2>

      <p className="text-gray-400 text-lg leading-relaxed mb-10">
        I'm always open to discussing technology projects,
        AI solutions, software development opportunities,
        cybersecurity initiatives, and professional collaborations.
      </p>

      <div className="flex flex-wrap justify-center gap-5">

        <a
          href="mailto:karlheinzlouis6@gmail.com"
          className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
        >
          Email Me
        </a>

        <a
          href="https://wa.me/254759606629"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-semibold transition"
        >
          WhatsApp Me
        </a>

      </div>

    </div>

  </div>

</section>

      {/* AVAILABILITY */}

<section className="py-16 border-t border-white/10">

  <div className="container-enterprise">

    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
      Currently Available For
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <BrainCircuit className="text-blue-500 mb-3" size={28} />
        <h3 className="font-semibold">
          AI & Machine Learning Projects
        </h3>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <Code2 className="text-green-500 mb-3" size={28} />
        <h3 className="font-semibold">
          Full Stack Development
        </h3>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <Database className="text-purple-500 mb-3" size={28} />
        <h3 className="font-semibold">
          Data Annotation & NLP
        </h3>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <Server className="text-orange-500 mb-3" size={28} />
        <h3 className="font-semibold">
          IT Support & Administration
        </h3>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <Shield className="text-red-500 mb-3" size={28} />
        <h3 className="font-semibold">
          Cybersecurity Projects
        </h3>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
        <Briefcase className="text-cyan-500 mb-3" size={28} />
        <h3 className="font-semibold">
          Remote & Hybrid Opportunities
        </h3>
      </div>

    </div>

  </div>

</section>

      {/* CTA */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="text-center max-w-3xl mx-auto">

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready To Discuss Your Project?
            </h2>

            <p className="text-gray-400 text-base md:text-lg mb-8">
              I am available for AI projects, software development,
              cybersecurity consulting, IT support,
              cloud solutions and technology partnerships.
            </p>

            <a
              href="https://wa.me/254759606629"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-semibold transition"
            >
              Chat on WhatsApp
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}