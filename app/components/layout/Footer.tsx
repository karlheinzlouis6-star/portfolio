import Link from "next/link";

import {
  FaWhatsapp,
  FaGithub,
  FaLinkedin,
  FaGoogle,
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/10">

      <div className="container-enterprise py-20">

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-12">

          {/* ABOUT */}

          <div>

            <h2 className="text-2xl font-bold text-white mb-5">
              Karl-Heinz Louis Abiola
            </h2>

            <p className="text-gray-400 leading-8">
              AI Engineer, Full Stack Developer,
              System Administrator, IT Support Specialist,
              Cybersecurity Professional and Technology Innovator
              focused on building intelligent digital solutions.
            </p>

          </div>

          {/* NAVIGATION */}

          <div>

            <h3 className="text-lg font-semibold text-white mb-5">
              Navigation
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">

              <Link href="/" className="hover:text-blue-500 transition">
                Home
              </Link>

              <Link href="/about" className="hover:text-blue-500 transition">
                About
              </Link>

              <Link href="/services" className="hover:text-blue-500 transition">
                Services
              </Link>

              <Link href="/projects" className="hover:text-blue-500 transition">
                Projects
              </Link>

              <Link href="/resume" className="hover:text-blue-500 transition">
                Resume
              </Link>

              <Link
                href="/certifications-awards"
                className="hover:text-blue-500 transition"
              >
                Certifications
              </Link>

              <Link href="/contact" className="hover:text-blue-500 transition">
                Contact
              </Link>

            </div>

          </div>

          {/* RESOURCES */}

          <div>

            <h3 className="text-lg font-semibold text-white mb-5">
              Resources
            </h3>

            <div className="flex flex-col gap-3 text-gray-400">

              <Link href="/blog" className="hover:text-blue-500 transition">
                Blog
              </Link>

              <Link href="/resources" className="hover:text-blue-500 transition">
                Resources
              </Link>

              <Link href="/faq" className="hover:text-blue-500 transition">
                FAQ
              </Link>

              <Link href="/careers" className="hover:text-blue-500 transition">
                Opportunities
              </Link>

            </div>

          </div>

          {/* CONNECT */}

          <div>

            <h3 className="text-lg font-semibold text-white mb-5">
              Connect
            </h3>

            <div className="flex flex-col gap-4">

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=karlheinzlouis6@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-red-500 transition"
              >
                <FaGoogle size={20} />
                Gmail
              </a>

              <a
                href="https://wa.me/254759606629"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-green-500 transition"
              >
                <FaWhatsapp size={20} />
                WhatsApp
              </a>

              <a
                href="https://github.com/karlheinzlouis6-star"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition"
              >
                <FaGithub size={20} />
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/karl-heinz-abiola-6163b9221"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-500 transition"
              >
                <FaLinkedin size={20} />
                LinkedIn
              </a>

              <a
                href="https://x.com/karlheinzlouis6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition"
              >
                <FaXTwitter size={20} />
                X (Twitter)
              </a>

            </div>

          </div>

        </div>

        {/* STATS */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-16">

          <div className="enterprise-card p-6 text-center">
            <h4 className="text-3xl font-bold text-blue-500">
              10+
            </h4>
            <p className="text-gray-400 mt-2 text-sm">
              Projects Delivered
            </p>
          </div>

          <div className="enterprise-card p-6 text-center">
            <h4 className="text-3xl font-bold text-blue-500">
              25+
            </h4>
            <p className="text-gray-400 mt-2 text-sm">
              Certifications
            </p>
          </div>

          <div className="enterprise-card p-6 text-center">
            <h4 className="text-3xl font-bold text-blue-500">
              AI
            </h4>
            <p className="text-gray-400 mt-2 text-sm">
              Innovation Focus
            </p>
          </div>

          <div className="enterprise-card p-6 text-center">
            <h4 className="text-3xl font-bold text-blue-500">
              100%
            </h4>
            <p className="text-gray-400 mt-2 text-sm">
              Commitment
            </p>
          </div>

        </div>

      </div>

      {/* COPYRIGHT */}

      <div className="border-t border-white/10">

        <div className="container-enterprise py-8">

          <p className="text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Karl-Heinz Louis Abiola.
            All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
}