import Link from "next/link";

const certifications = [
  {
    title: "Bachelor of Science in Information Technology",
    issuer: "Jomo Kenyatta University of Agriculture and Technology",
    status: "Completed",
    link: "#",
  },

  {
    title: "Microsoft IT Support Specialist",
    issuer: "Microsoft",
    status: "Completed",
    link: "https://coursera.org/share/fd7a87760faa7a7da7e4d5a07317ab91",
  },

  {
    title: "Google IT Support",
    issuer: "Google",
    status: "Completed",
    link: "https://coursera.org/share/93f08c26769fbf25c05df9d4ae14c36c",
  },

  {
    title: "Cisco Certified Support Technician IT Support (100-140)",
    issuer: "Cisco",
    status: "Completed",
    link: "https://coursera.org/share/3d74c62cde5ced22cb2ae283dca1d5a3",
  },

  {
    title: "Practical Windows PowerShell Scripting",
    issuer: "Microsoft",
    status: "Completed",
    link: "https://coursera.org/share/cb5b5170ce365a927ff9b5d59f718a77",
  },

  {
    title: "IBM Cybersecurity Analyst",
    issuer: "IBM",
    status: "In Progress",
    link: "#",
  },
];

export default function CertificationsPreview() {
  return (
    <section className="bg-black text-white py-20 md:py-24">

      <div className="container-enterprise">

        <div className="text-center mb-14 md:mb-16">

          <p className="text-blue-500 uppercase tracking-[3px] text-sm font-semibold">
            Credentials
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4">
            Certifications & Awards
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">
            Academic achievements, industry certifications,
            and continuous professional development across
            Artificial Intelligence, Cybersecurity,
            Cloud Computing, IT Support,
            Software Engineering and System Administration.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="enterprise-card p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5">

                <span className="text-3xl">
                  🎓
                </span>

                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium ${
                    cert.status === "Completed"
                      ? "bg-green-500/20 text-green-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {cert.status}
                </span>

              </div>

              <h3 className="text-lg md:text-xl font-bold leading-snug mb-3">
                {cert.title}
              </h3>

              <p className="text-gray-400 mb-6 flex-grow">
                {cert.issuer}
              </p>

              {cert.link !== "#" && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 font-semibold hover:text-blue-400 transition"
                >
                  View Credential →
                </a>
              )}
            </div>
          ))}

        </div>

        <div className="mt-14 text-center">

          <Link
            href="/certifications-awards"
            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
          >
            View Full Certification Portfolio
          </Link>

        </div>

      </div>

    </section>
  );
}