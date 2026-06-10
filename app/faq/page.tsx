export default function FAQPage() {
  const faqs = [
    {
      question: "How much does a website cost?",
      answer:
        "The cost depends on project requirements, features, integrations, and complexity. Every project receives a custom quotation.",
    },
    {
      question: "How long does development take?",
      answer:
        "Most projects take between 2 and 12 weeks depending on scope and technical requirements.",
    },
    {
      question: "Do you build AI systems?",
      answer:
        "Yes. I build AI-powered applications, intelligent automation solutions, NLP systems, machine learning integrations, and custom AI tools.",
    },
    {
      question: "Do you provide hosting and deployment?",
      answer:
        "Yes. I assist with cloud deployment, hosting configuration, server management, and production support.",
    },
    {
      question: "Do you offer cybersecurity services?",
      answer:
        "Yes. Services include security assessments, system hardening, security best practices, and cybersecurity consulting.",
    },
    {
      question: "Can you support enterprise IT environments?",
      answer:
        "Yes. My background includes IT support, system administration, cloud technologies, and enterprise infrastructure.",
    },
  ];

  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="py-20 border-b border-white/10">

        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-4">
            Frequently Asked Questions
          </p>

          <h1 className="text-4xl md:text-5xl font-bold max-w-4xl leading-tight">
            Answers To Common Questions
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-3xl mt-6 leading-relaxed">
            Learn more about my services, development process,
            AI solutions, cybersecurity expertise, cloud services,
            and technology consulting.
          </p>

        </div>

      </section>

      {/* FAQ LIST */}

      <section className="py-16">

        <div className="container-enterprise max-w-5xl">

          <div className="space-y-5">

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500 transition"
              >

                <h2 className="text-lg md:text-xl font-semibold mb-3">
                  {faq.question}
                </h2>

                <p className="text-sm md:text-base text-gray-400 leading-7">
                  {faq.answer}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="text-center max-w-3xl mx-auto">

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Still Have Questions?
            </h2>

            <p className="text-gray-400 mb-8">
              Feel free to reach out for project discussions,
              consulting opportunities, collaborations,
              or technical support inquiries.
            </p>

            <a
              href="https://wa.me/254759606629"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
            >
              Contact Me
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}