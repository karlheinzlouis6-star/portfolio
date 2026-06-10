import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Project Collaborator",
    role: "Software Development Partner",
    review:
      "Karl-Heinz consistently demonstrated strong technical problem-solving skills and professionalism throughout our collaboration. His attention to detail and commitment to quality delivery stood out.",
  },

  {
    name: "Technology Team Member",
    role: "Systems Support Project",
    review:
      "Working alongside Karl-Heinz was an excellent experience. He quickly adapts to new technologies, communicates effectively, and always seeks efficient solutions.",
  },

  {
    name: "Community Leadership Review",
    role: "Youth Association Collaboration",
    review:
      "Karl-Heinz showed remarkable leadership, organizational ability, and dedication while supporting community initiatives and technology-driven projects.",
  },

  {
    name: "AI Project Contributor",
    role: "Machine Learning Collaboration",
    review:
      "His understanding of AI systems, data workflows, and software development makes him a valuable contributor to technical projects.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#050505] text-white py-20 md:py-24">

      <div className="container-enterprise">

        <div className="text-center mb-16">

          <p className="text-blue-500 uppercase tracking-[4px] text-sm font-semibold">
            Testimonials
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4">
            Trusted Collaboration
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
            Feedback from project collaborations,
            leadership initiatives, AI projects,
            and technology-focused engagements.
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-6">

          {testimonials.map((item) => (
            <div
              key={item.review}
              className="enterprise-card p-8"
            >

              <div className="flex items-center justify-between mb-6">

                <Quote
                  size={34}
                  className="text-blue-500"
                />

                <div className="flex gap-1">

                  <Star size={16} className="text-blue-500 fill-blue-500" />
                  <Star size={16} className="text-blue-500 fill-blue-500" />
                  <Star size={16} className="text-blue-500 fill-blue-500" />
                  <Star size={16} className="text-blue-500 fill-blue-500" />
                  <Star size={16} className="text-blue-500 fill-blue-500" />

                </div>

              </div>

              <p className="text-gray-300 leading-8 mb-8">
                {item.review}
              </p>

              <div className="border-t border-white/10 pt-5">

                <h3 className="font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  {item.role}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}