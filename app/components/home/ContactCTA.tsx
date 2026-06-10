export default function ContactCTA() {
  return (
    <section className="bg-blue-600 text-white py-20 md:py-24">

      <div className="container-enterprise text-center">

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 max-w-4xl mx-auto">
          Let's Build Something Amazing Together
        </h2>

        <p className="text-base md:text-lg lg:text-xl mb-10 max-w-3xl mx-auto leading-relaxed">
          Whether you need AI solutions, Machine Learning systems,
          Data Annotation services, Full Stack Development,
          IT Support, Cybersecurity consulting, Cloud Infrastructure,
          or Automation solutions, I'm ready to help bring your ideas to life.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">

          {/* GMAIL COMPOSE */}

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=karlheinzlouis6@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition duration-300"
          >
            Email Me
          </a>

          {/* WHATSAPP */}

          <a
            href="https://wa.me/254759606629"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition duration-300"
          >
            WhatsApp
          </a>

        </div>

      </div>

    </section>
  );
}