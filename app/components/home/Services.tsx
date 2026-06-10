import {
  BrainCircuit,
  Code2,
  Database,
  ShieldCheck,
  Headset,
  ServerCog,
  Cloud,
  Workflow,
} from "lucide-react";

const services = [
  {
    icon: BrainCircuit,
    title: "AI Solutions",
    description:
      "Design and development of AI-powered systems, machine learning applications, NLP solutions, intelligent assistants, and business automation platforms.",
  },
  {
    icon: Code2,
    title: "Full Stack Development",
    description:
      "Modern websites, enterprise web applications, SaaS platforms, APIs, dashboards, and scalable digital products built using modern technologies.",
  },
  {
    icon: Database,
    title: "Data Annotation & Labeling",
    description:
      "High-quality image annotation, LiDAR labeling, NLP datasets, NER annotation, GenAI training data preparation, and quality assurance.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Security assessments, vulnerability management, network protection, cyber awareness, risk mitigation, and secure system architecture.",
  },
  {
    icon: Headset,
    title: "IT Support",
    description:
      "Technical troubleshooting, help desk support, device management, user support, enterprise IT operations, and productivity solutions.",
  },
  {
    icon: ServerCog,
    title: "System Administration",
    description:
      "Windows and Linux administration, server management, Active Directory, virtualization, infrastructure monitoring, and maintenance.",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description:
      "Cloud architecture, Microsoft Azure, AWS services, cloud migration, deployment strategies, and scalable infrastructure management.",
  },
  {
    icon: Workflow,
    title: "Automation",
    description:
      "Workflow automation, scripting, PowerShell solutions, process optimization, AI-driven automation, and operational efficiency.",
  },
];

export default function Services() {
  return (
    <section className="bg-black text-white py-20 md:py-24">

      <div className="container-enterprise">

        <div className="text-center mb-16">

          <p className="text-blue-500 uppercase tracking-[4px] text-sm font-semibold">
            Services
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4">
            Technology Solutions & Services
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
            Delivering innovative digital solutions,
            AI technologies, cybersecurity services,
            and enterprise-grade software systems.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="enterprise-card p-6 min-h-[320px]"
              >
                <div className="mb-5">

                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">

                    <Icon
                      size={28}
                      className="text-blue-500"
                    />

                  </div>

                </div>

                <h3 className="text-xl font-bold mb-4 leading-snug">
                  {service.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}