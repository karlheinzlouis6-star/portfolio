import {
  BrainCircuit,
  Code2,
  DatabaseZap,
  ShieldCheck,
  Headset,
  ServerCog,
  CloudCog,
  Bot,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "AI Solutions",
    icon: BrainCircuit,
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
    description:
      "Design and development of AI-powered systems, machine learning applications, NLP solutions, intelligent assistants, and business automation platforms.",
  },
  {
    title: "Full Stack Development",
    icon: Code2,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
    description:
      "Modern websites, enterprise web applications, SaaS platforms, APIs, dashboards, and scalable digital products built using modern technologies.",
  },
  {
    title: "Data Annotation & Labeling",
    icon: DatabaseZap,
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
    description:
      "High-quality image annotation, LiDAR labeling, NLP datasets, NER annotation, GenAI training data preparation, and quality assurance.",
  },
  {
    title: "Cybersecurity",
    icon: ShieldCheck,
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/20",
    description:
      "Security assessments, vulnerability management, network protection, cyber awareness, risk mitigation, and secure system architecture.",
  },
  {
    title: "IT Support",
    icon: Headset,
    color: "text-cyan-400",
    bg: "bg-cyan-500/10 border-cyan-500/20",
    description:
      "Technical troubleshooting, help desk support, device management, user support, enterprise IT operations, and productivity solutions.",
  },
  {
    title: "System Administration",
    icon: ServerCog,
    color: "text-green-400",
    bg: "bg-green-500/10 border-green-500/20",
    description:
      "Windows and Linux administration, server management, Active Directory, virtualization, infrastructure monitoring, and maintenance.",
  },
  {
    title: "Cloud Solutions",
    icon: CloudCog,
    color: "text-sky-400",
    bg: "bg-sky-500/10 border-sky-500/20",
    description:
      "Cloud architecture, Microsoft Azure, AWS services, cloud migration, deployment strategies, and scalable infrastructure management.",
  },
  {
    title: "Automation",
    icon: Bot,
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
    description:
      "Workflow automation, scripting, PowerShell solutions, process optimization, AI-driven automation, and operational efficiency.",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-black text-white">

      {/* HERO */}

      <section className="pt-16 pb-12 border-b border-white/10">
        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-3">
            Professional Services
          </p>

          <h1 className="text-3xl md:text-5xl font-bold max-w-4xl leading-tight">
            Technology Solutions Designed For Growth,
            Innovation & Digital Transformation
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-3xl mt-5 leading-relaxed">
            I provide enterprise-grade technology solutions across
            Artificial Intelligence, Software Engineering,
            Cybersecurity, Cloud Infrastructure, Data Services,
            and IT Operations.
          </p>

        </div>
      </section>

      {/* SERVICES */}

      <section className="py-14">
        <div className="container-enterprise">

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="enterprise-card p-6 min-h-[340px] flex flex-col hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] transition-all duration-300"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl border flex items-center justify-center mb-6 ${service.bg}`}
                  >
                    <Icon
                      size={30}
                      className={service.color}
                    />
                  </div>

                  <h2 className="text-xl font-bold mb-4">
                    {service.title}
                  </h2>

                  <p className="text-gray-400 text-sm leading-7 flex-grow">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-blue-500 font-medium">
                    Learn More
                    <ArrowRight size={16} />
                  </div>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* WHY WORK WITH ME */}

      <section className="py-16 border-t border-white/10">
        <div className="container-enterprise">

          <div className="text-center mb-12">

            <h2 className="text-3xl md:text-4xl font-bold">
              Why Work With Me?
            </h2>

            <p className="text-gray-400 mt-4 max-w-3xl mx-auto">
              Combining technical expertise, continuous learning,
              and practical problem-solving to deliver measurable value.
            </p>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="enterprise-card p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                10+
              </h3>
              <p className="mt-2 text-sm">
                Projects Delivered
              </p>
            </div>

            <div className="enterprise-card p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                25+
              </h3>
              <p className="mt-2 text-sm">
                Certifications
              </p>
            </div>

            <div className="enterprise-card p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                AI
              </h3>
              <p className="mt-2 text-sm">
                Innovation Focus
              </p>
            </div>

            <div className="enterprise-card p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                100%
              </h3>
              <p className="mt-2 text-sm">
                Commitment
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}

      <section className="pt-12 pb-20">
        <div className="container-enterprise text-center">

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Ready To Start Your Next Project?
          </h2>

          <p className="text-gray-400 text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how technology can help achieve
            your business goals.
          </p>

          <a
            href="https://wa.me/254759606629"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
          >
            Schedule a Consultation
          </a>

        </div>
      </section>

    </main>
  );
}