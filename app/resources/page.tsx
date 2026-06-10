const resources = [
  {
    title: "AI Readiness Checklist",
    description:
      "A practical guide for organizations preparing to adopt Artificial Intelligence technologies.",
    type: "AI",
  },
  {
    title: "Website Planning Checklist",
    description:
      "Essential planning framework before building a professional website or application.",
    type: "Development",
  },
  {
    title: "Cybersecurity Best Practices Guide",
    description:
      "Security recommendations for businesses and individuals operating in modern digital environments.",
    type: "Cybersecurity",
  },
  {
    title: "Cloud Migration Planning Guide",
    description:
      "Step-by-step framework for migrating systems and workloads to the cloud.",
    type: "Cloud",
  },
  {
    title: "Digital Transformation Roadmap",
    description:
      "Helping organizations transition from traditional operations to digital-first processes.",
    type: "Business",
  },
  {
    title: "IT Support Excellence Framework",
    description:
      "Best practices for IT support teams, service desks, and enterprise support environments.",
    type: "IT Support",
  },
];

export default function ResourcesPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="py-20 border-b border-white/10">

        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-4">
            Resources
          </p>

          <h1 className="text-4xl md:text-5xl font-bold max-w-4xl leading-tight">
            Free Technology Resources
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-3xl mt-6 leading-relaxed">
            Professional guides, frameworks, checklists and technology
            resources designed to help businesses and professionals
            succeed in a digital-first world.
          </p>

        </div>

      </section>

      {/* RESOURCE CARDS */}

      <section className="py-16">

        <div className="container-enterprise">

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-blue-500 transition duration-300"
              >

                <span className="text-blue-500 text-xs uppercase tracking-widest font-semibold">
                  {resource.type}
                </span>

                <h2 className="text-xl font-bold mt-4 mb-4 leading-snug">
                  {resource.title}
                </h2>

                <p className="text-gray-400 text-sm leading-7 mb-6">
                  {resource.description}
                </p>

                <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-sm font-medium transition">
                  Download Resource
                </button>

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
              Need a Custom Resource?
            </h2>

            <p className="text-gray-400 mb-8">
              I can help create technology roadmaps, implementation plans,
              AI adoption frameworks, cybersecurity recommendations,
              and enterprise IT guidance tailored to your organization.
            </p>

            <a
              href="https://wa.me/254759606629"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
            >
              Request Consultation
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}