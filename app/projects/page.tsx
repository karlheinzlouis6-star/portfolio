import {
  BrainCircuit,
  Code2,
  DatabaseZap,
  Headset,
  ServerCog,
  ShieldCheck,
} from "lucide-react";

const projects = [
  {
    category: "Artificial Intelligence",
    icon: BrainCircuit,
    color: "text-violet-400",
    title: "KHL AI Assistant",
    description:
      "An intelligent AI assistant designed to automate interactions, improve productivity, and provide smart business support.",
    technologies: ["OpenAI", "Python", "NLP", "Machine Learning"],
  },

  {
    category: "Web Development",
    icon: Code2,
    color: "text-blue-400",
    title: "Mumias Constituency Website",
    description:
      "A modern digital platform providing public information, engagement, and service accessibility.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },

  {
    category: "Data Annotation",
    icon: DatabaseZap,
    color: "text-amber-400",
    title: "Enterprise Data Labeling Projects",
    description:
      "High-quality annotation projects involving LiDAR, NER, NLP datasets, GenAI training datasets, and quality assurance workflows.",
    technologies: ["LiDAR", "NLP", "NER", "QA"],
  },

  {
    category: "IT Support",
    icon: Headset,
    color: "text-cyan-400",
    title: "Enterprise IT Support Portfolio",
    description:
      "User support, troubleshooting, hardware deployment, software maintenance, and operational support systems.",
    technologies: ["Windows", "Microsoft 365", "Networking"],
  },

  {
    category: "System Administration",
    icon: ServerCog,
    color: "text-green-400",
    title: "Infrastructure Management",
    description:
      "Administration of Windows and Linux systems, Active Directory management, virtualization, and monitoring.",
    technologies: ["Windows Server", "Linux", "Azure"],
  },

  {
    category: "Cybersecurity",
    icon: ShieldCheck,
    color: "text-red-400",
    title: "Security Assessment Projects",
    description:
      "Security reviews, risk assessments, vulnerability analysis, and secure infrastructure recommendations.",
    technologies: ["Cybersecurity", "SIEM", "Risk Management"],
  },
];

export default function ProjectsPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="pt-16 pb-12 border-b border-white/10">

        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-4">
            Portfolio
          </p>

          <h1 className="text-4xl md:text-5xl font-bold max-w-4xl leading-tight">
            Technology Projects,
            AI Systems & Digital Solutions
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-3xl mt-6 leading-relaxed">
            A showcase of software engineering, artificial intelligence,
            data services, IT operations, cybersecurity,
            and infrastructure projects.
          </p>

        </div>

      </section>

      {/* PROJECTS */}

      <section className="py-20">

        <div className="container-enterprise">

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

            {projects.map((project) => {
              const Icon = project.icon;

              return (
                <div
                  key={project.title}
                  className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
                >

                  {/* ICON AREA */}

                  <div className="h-44 bg-gradient-to-br from-white/[0.03] to-blue-500/10 flex items-center justify-center border-b border-white/10">

                    <Icon
                      size={80}
                      className={project.color}
                    />

                  </div>

                  {/* CONTENT */}

                  <div className="p-6">

                    <div className="flex items-center justify-between mb-4">

                      <p className="text-blue-500 text-xs uppercase tracking-widest font-semibold">
                        {project.category}
                      </p>

                      <span className="text-xs px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                        Active
                      </span>

                    </div>

                    <h2 className="text-xl font-bold mb-4 leading-snug">
                      {project.title}
                    </h2>

                    <p className="text-gray-400 text-sm leading-7 mb-6">
                      {project.description}
                    </p>

                    {/* TECH STACK */}

                    <div className="flex flex-wrap gap-2">

                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300"
                        >
                          {tech}
                        </span>
                      ))}

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* RESULTS */}

      <section className="py-20 border-t border-white/10">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Project Impact
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="enterprise-card p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                10+
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                Projects Completed
              </p>
            </div>

            <div className="enterprise-card p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                AI
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                Intelligent Solutions
              </p>
            </div>

            <div className="enterprise-card p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                25+
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                Certifications
              </p>
            </div>

            <div className="enterprise-card p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                100%
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                Commitment
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}