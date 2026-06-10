import {
  Briefcase,
  BrainCircuit,
  Database,
  Headset,
  Users,
  Globe,
  CheckCircle2,
  MapPin,
  Laptop,
} from "lucide-react";

const opportunities = [
  {
    title: "Full-Time Technology Opportunities",
    type: "Employment",
    icon: Briefcase,
    description:
      "Open to full-time opportunities in Artificial Intelligence, Machine Learning, Software Engineering, IT Support, System Administration, Cloud Computing, Cybersecurity and Enterprise Technology.",
  },

  {
    title: "AI & Machine Learning Projects",
    type: "AI / ML",
    icon: BrainCircuit,
    description:
      "Available to contribute to Artificial Intelligence, Machine Learning, NLP, Generative AI, intelligent automation platforms and AI-powered business solutions.",
  },

  {
    title: "Data Annotation & Labeling",
    type: "Data Services",
    icon: Database,
    description:
      "Experienced in LiDAR Annotation, NLP Annotation, NER, Data Labeling, GenAI datasets, Quality Assurance and AI training data preparation.",
  },

  {
    title: "IT Support & Technical Operations",
    type: "IT Support",
    icon: Headset,
    description:
      "Available for IT Support, Technical Support, Help Desk Operations, User Support, Microsoft 365 Administration and Enterprise IT environments.",
  },

  {
    title: "Technology Collaborations",
    type: "Collaboration",
    icon: Users,
    description:
      "Interested in collaborating with startups, organizations, researchers and technology teams building innovative digital products and solutions.",
  },

  {
    title: "Remote & International Opportunities",
    type: "Remote Work",
    icon: Globe,
    description:
      "Available for remote positions, global collaborations, distributed teams and international technology projects.",
  },
];
export default function OpportunitiesPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="pt-32 pb-20 border-b border-white/10">

        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-4">
            Opportunities & Collaboration
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold max-w-5xl leading-tight">
            Open To Professional Opportunities
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-3xl mt-6 leading-relaxed">
            Actively seeking opportunities in Artificial Intelligence,
            Machine Learning, Software Engineering, Data Annotation,
            Cybersecurity, Cloud Computing, IT Support,
            System Administration and Digital Transformation.
          </p>

        </div>

      </section>

            {/* OPPORTUNITIES */}

      <section className="py-16">

        <div className="container-enterprise">

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">

            {opportunities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
                >

                  <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-5">
                    <Icon
                      size={28}
                      className="text-blue-500"
                    />
                  </div>

                  <span className="text-blue-500 text-xs uppercase tracking-widest font-semibold">
                    {item.type}
                  </span>

                  <h2 className="text-xl font-bold mt-4 mb-4 leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-gray-400 text-sm leading-7 mb-6">
                    {item.description}
                  </p>

                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=karlheinzlouis6@gmail.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-sm font-medium transition"
                  >
                    Contact Me
                  </a>

                </div>
              );
            })}

          </div>

        </div>

      </section>
            {/* PROFESSIONAL STATS */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white/5 rounded-3xl p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                25+
              </h3>
              <p className="text-gray-400 mt-2">
                Certifications
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                10+
              </h3>
              <p className="text-gray-400 mt-2">
                Projects
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                AI
              </h3>
              <p className="text-gray-400 mt-2">
                Focused
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-6 text-center">
              <h3 className="text-3xl font-bold text-green-400">
                Remote
              </h3>
              <p className="text-gray-400 mt-2">
                Available
              </p>
            </div>

          </div>

        </div>

      </section>
            {/* AVAILABILITY */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="bg-green-500/10 border border-green-500/20 rounded-3xl p-6 mb-12">

            <div className="flex items-center justify-between flex-wrap gap-4">

              <div className="flex items-center gap-3">

                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />

                <span className="font-semibold text-green-400">
                  Currently Available For Opportunities
                </span>

              </div>

              <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                Open To Work
              </span>

            </div>

          </div>

          <div className="grid md:grid-cols-3 gap-5">

            <div className="bg-green-500/10 border border-green-500/20 rounded-3xl p-5 text-center">
              <CheckCircle2
                className="mx-auto text-green-400 mb-3"
                size={32}
              />
              <h3 className="font-semibold">
                Available Now
              </h3>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 text-center">
              <Laptop
                className="mx-auto text-blue-500 mb-3"
                size={32}
              />
              <h3 className="font-semibold">
                Remote & Hybrid
              </h3>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 text-center">
              <MapPin
                className="mx-auto text-cyan-500 mb-3"
                size={32}
              />
              <h3 className="font-semibold">
                Nairobi, Kenya
              </h3>
            </div>

          </div>

        </div>

      </section>
            {/* AREAS OF INTEREST */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="text-center max-w-4xl mx-auto">

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Areas Of Professional Interest
            </h2>

            <p className="text-gray-400 leading-8 text-base md:text-lg">
              Particularly interested in opportunities involving
              Artificial Intelligence (AI), Machine Learning (ML),
              Data Annotation, Data Labeling, Natural Language Processing (NLP),
              Generative AI, Full Stack Development,
              IT Support, Technical Support,
              System Administration, Cloud Computing,
              Cybersecurity, IT Operations,
              Digital Transformation, Enterprise Technology,
              Automation, Infrastructure Management
              and innovative technology-driven solutions.
            </p>

          </div>

        </div>

      </section>
            {/* CTA */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="text-center max-w-3xl mx-auto">

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Connect
            </h2>

            <p className="text-gray-400 mb-8 text-base md:text-lg">
              Whether you are recruiting, hiring,
              seeking a collaborator, launching a project,
              or looking for technology expertise,
              I would be glad to discuss how I can contribute.
            </p>

            <div className="flex flex-wrap justify-center gap-4">

              <a
                href="https://wa.me/254759606629"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-semibold transition"
              >
                WhatsApp
              </a>

              <a
                href="mailto:karlheinzlouis6@gmail.com"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
              >
                Email Me
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}