import Image from "next/image";

const projects = [
  {
    title: "Forex AI Prediction Engine",
    category: "Artificial Intelligence",
    description:
      "An intelligent market analysis system that assists traders by providing AI-driven insights and predictive analytics.",
    stack: ["Python", "Machine Learning", "FastAPI"],
    image: "/projects/forex-ai.jpg",
  },

  {
    title: "Mumias Constituency Website",
    category: "Web Development",
    description:
      "A modern constituency platform providing information, services, and digital engagement for citizens.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    image: "/projects/mumias.jpg",
  },

  {
    title: "KHL AI Platform",
    category: "AI Solutions",
    description:
      "A centralized AI platform integrating automation, NLP capabilities, and intelligent workflows.",
    stack: ["OpenAI", "Python", "React"],
    image: "/projects/khl-ai.jpg",
  },

  {
    title: "Personal AI Assistant",
    category: "Automation",
    description:
      "An AI-powered assistant designed to streamline workflows, automate tasks, and improve productivity.",
    stack: ["OpenAI", "Next.js", "Node.js"],
    image: "/projects/assistant.jpg",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-[#050505] text-white py-20 md:py-24">

      <div className="container-enterprise">

        <div className="text-center mb-16">

          <p className="text-blue-500 uppercase tracking-[4px] text-sm font-semibold">
            Portfolio
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4">
            Featured Projects
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
            A selection of software, AI, automation, and digital
            transformation projects demonstrating technical expertise
            and business impact.
          </p>

        </div>

        <div className="space-y-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="border border-white/10 bg-white/5 rounded-3xl p-6 lg:p-10 hover:border-blue-500 transition duration-300"
            >

              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

                {/* LEFT */}

                <div>

                  <p className="text-blue-500 text-sm font-medium mb-3">
                    {project.category}
                  </p>

                  <h3 className="text-2xl lg:text-3xl font-bold mb-5">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-8">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mb-8">

                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                  <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-medium transition">
                    View Case Study
                  </button>

                </div>

                {/* RIGHT */}

                <div className="relative h-[250px] md:h-[320px] rounded-3xl overflow-hidden border border-white/10">

                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}