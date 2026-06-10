import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Server,
  Cloud,
  Container,
  Terminal,
  Boxes,
  Bot,
  FileCode,
  Workflow,
} from "lucide-react";

const technologies = [
  {
    name: "Python",
    icon: FileCode,
  },
  {
    name: "Next.js",
    icon: Code2,
  },
  {
    name: "React",
    icon: Boxes,
  },
  {
    name: "TypeScript",
    icon: Code2,
  },
  {
    name: "FastAPI",
    icon: Workflow,
  },
  {
    name: "Node.js",
    icon: Server,
  },
  {
    name: "Docker",
    icon: Container,
  },
  {
    name: "Linux",
    icon: Terminal,
  },
  {
    name: "PostgreSQL",
    icon: Database,
  },
  {
    name: "MongoDB",
    icon: Database,
  },
  {
    name: "OpenAI",
    icon: Bot,
  },
  {
    name: "Machine Learning",
    icon: BrainCircuit,
  },
];

export default function Technologies() {
  return (
    <section className="bg-[#050505] text-white py-20 md:py-24">

      <div className="container-enterprise">

        <div className="text-center mb-16">

          <p className="text-blue-500 uppercase tracking-[4px] text-sm font-semibold">
            Technologies
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4">
            Technologies I Work With
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
            Modern technologies powering scalable software,
            AI systems, cybersecurity solutions,
            cloud infrastructure and enterprise digital products.
          </p>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">

          {technologies.map((tech) => {
            const Icon = tech.icon;

            return (
              <div
                key={tech.name}
                className="enterprise-card p-6 hover:border-blue-500 transition duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-5">

                  <Icon
                    size={28}
                    className="text-blue-500"
                  />

                </div>

                <h3 className="text-lg font-semibold">
                  {tech.name}
                </h3>

              </div>
            );
          })}

        </div>

        {/* EXTRA TECH STACK */}

        <div className="mt-16 text-center">

          <p className="text-gray-500 text-sm uppercase tracking-wider mb-6">
            Additional Technologies
          </p>

          <div className="flex flex-wrap justify-center gap-3">

            {[
              "Azure",
              "AWS",
              "PowerShell",
              "Git",
              "GitHub",
              "NLP",
              "NER",
              "Generative AI",
              "Cybersecurity",
              "IT Support",
              "Active Directory",
              "Microsoft 365",
            ].map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300"
              >
                {item}
              </span>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
}