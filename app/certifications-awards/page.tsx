import Image from "next/image";
import {
  SiGoogle,
  SiCisco,
  SiMeta,
  SiRedhat,
  SiLinux,
  SiKubernetes,
} from "react-icons/si";

import {
  Shield,
  BrainCircuit,
  Network,
  Cloud,
  Server,
  Award,
  MonitorSmartphone,
  Database,
  Workflow,
  Briefcase,
  Building2,
} from "lucide-react";

const earnedCertifications = [
  {
    title: "Microsoft IT Support Specialist",
    issuer: "Microsoft",
    image: "/images/certifications/microsoft.png",
    verify:
      "https://coursera.org/share/fd7a87760faa7a7da7e4d5a07317ab91",
  },

  {
    title: "Google IT Support",
    issuer: "Google",
    image: "/images/certifications/google.png",
    verify:
      "https://coursera.org/share/93f08c26769fbf25c05df9d4ae14c36c",
  },

  {
    title: "Cisco Certified Support Technician (CCST IT Support)",
    issuer: "Cisco",
    image: null,
    verify:
      "https://coursera.org/share/3d74c62cde5ced22cb2ae283dca1d5a3",
  },

  {
    title: "Practical Windows PowerShell Scripting",
    issuer: "Coursera",
    image: null,
    verify:
      "https://coursera.org/share/cb5b5170ce365a927ff9b5d59f718a77",
  },
];

const ongoingCertifications = [
  {
    title: "IBM Cybersecurity Analyst",
    provider: "Coursera",
  },
  {
    title: "Google Data Analytics",
    provider: "Coursera",
  },
  {
    title: "IBM IT Support",
    provider: "Coursera",
  },
  {
    title: "Microsoft Cloud Support Associate",
    provider: "Coursera",
  },
  {
    title: "Healthcare IT Support",
    provider: "Coursera",
  },
  {
    title: "AWS Cloud Solutions Architect",
    provider: "Coursera",
  },
  {
    title: "Understanding Cisco Data Center Foundations",
    provider: "Coursera",
  },
  {
    title: "Microsoft Azure Cloud Administration Basics",
    provider: "Coursera",
  },
  {
    title: "Microsoft AI & ML Engineering",
    provider: "Coursera",
  },
  {
    title: "Microsoft Cybersecurity Analyst",
    provider: "Coursera",
  },
  {
    title: "Google IT Automation with Python",
    provider: "Coursera",
  },
  {
    title: "Confluence Support, Reporting & Analytics",
    provider: "Coursera",
  },
  {
    title: "Microsoft Azure Security Engineer Associate (AZ-500)",
    provider: "Coursera",
  },
  {
    title: "Palo Alto Networks Cybersecurity",
    provider: "Coursera",
  },
  {
    title: "Google Network Security",
    provider: "Coursera",
  },
  {
    title: "Dell Technologies Technical Customer Support Specialist",
    provider: "Coursera",
  },
  {
    title: "Cisco CCNA 200-301",
    provider: "Coursera",
  },
  {
    title: "Google Cybersecurity",
    provider: "Coursera",
  },
  {
    title: "CISSP",
    provider: "Coursera",
  },
  {
    title: "IBM DevOps and Software Engineering",
    provider: "Coursera",
  },
  {
    title: "Microsoft AI & ML Engineering Professional Certificate",
    provider: "Coursera",
  },
  {
    title: "Microsoft Azure for AI & Machine Learning",
    provider: "Coursera",
  },
  {
    title: "Meta Full Stack Developer",
    provider: "Coursera",
  },
];

const futureRoadmap = [
  "CompTIA A+",
  "CompTIA Network+",
  "CompTIA Security+",
  "CompTIA CySA+",
  "CompTIA PenTest+",
  "CompTIA CASP+",
  "Cisco CCNP Enterprise",
  "Cisco DevNet Associate",
  "Cisco CyberOps Associate",
  "Cisco CCIE Enterprise Infrastructure",
  "Certified Ethical Hacker (CEH)",
  "Certified Network Defender (CND)",
  "Certified SOC Analyst (CSA)",
  "Computer Hacking Forensic Investigator (CHFI)",
  "Certified Information Systems Auditor (CISA)",
  "Certified Information Security Manager (CISM)",
  "Certified Information Systems Security Professional (CISSP)",
  "AWS Solutions Architect Associate",
  "AWS Solutions Architect Professional",
  "AWS Security Specialty",
  "Microsoft Azure Administrator (AZ-104)",
  "Microsoft Azure Solutions Architect (AZ-305)",
  "Microsoft Azure Security Engineer",
  "Google Professional Cloud Architect",
  "Red Hat Certified System Administrator (RHCSA)",
  "Red Hat Certified Engineer (RHCE)",
  "Linux Professional Institute LPIC-1",
  "Linux Professional Institute LPIC-2",
  "Kubernetes Administrator (CKA)",
  "Kubernetes Application Developer (CKAD)",
  "PMP Project Management Professional",
  "ITIL Foundation",
  "TOGAF Enterprise Architect",
  "Certified Scrum Master",
  "OpenAI AI Engineering Certifications",
];

function CertificationIcon({
  cert,
}: {
  cert: string;
}) {
  if (cert.includes("Microsoft")) {
  return (
    <MonitorSmartphone
      size={30}
      className="text-blue-500"
    />
  );
}

  if (cert.includes("Google"))
    return <SiGoogle className="text-red-500 text-3xl" />;

  if (cert.includes("Cisco"))
    return <SiCisco className="text-cyan-400 text-3xl" />;

  if (cert.includes("IBM")) {
  return (
    <Database
      size={30}
      className="text-blue-400"
    />
  );
}

  if (cert.includes("AWS")) {
  return (
    <Cloud
      size={30}
      className="text-orange-400"
    />
  );
}

  if (cert.includes("Meta"))
    return <SiMeta className="text-blue-500 text-3xl" />;

  if (cert.includes("Red Hat"))
    return <SiRedhat className="text-red-500 text-3xl" />;

  if (cert.includes("Linux"))
    return <SiLinux className="text-yellow-400 text-3xl" />;

  if (cert.includes("Kubernetes"))
    return <SiKubernetes className="text-blue-500 text-3xl" />;

  if (
    cert.includes("CISSP") ||
    cert.includes("CISA") ||
    cert.includes("CISM") ||
    cert.includes("CEH") ||
    cert.includes("CSA") ||
    cert.includes("CHFI") ||
    cert.includes("CND")
  ) {
    return (
      <Shield
        size={30}
        className="text-green-400"
      />
    );
  }

  if (cert.includes("CompTIA")) {
    return (
      <Award
        size={30}
        className="text-purple-400"
      />
    );
  }

  if (
    cert.includes("AI") ||
    cert.includes("Machine Learning")
  ) {
    return (
      <BrainCircuit
        size={30}
        className="text-violet-400"
      />
    );
  }

  if (
    cert.includes("Azure") ||
    cert.includes("Cloud")
  ) {
    return (
      <Cloud
        size={30}
        className="text-sky-400"
      />
    );
  }

  if (cert.includes("Network")) {
    return (
      <Network
        size={30}
        className="text-cyan-400"
      />
    );
  }

  return (
    <Server
      size={30}
      className="text-gray-400"
    />
  );
}
function RoadmapIcon({ cert }: { cert: string }) {
  if (cert.includes("CompTIA")) {
  return (
    <div className="p-2 rounded-xl bg-purple-500/10">
      <Award size={30} className="text-purple-400" />
    </div>
  );
}

  if (cert.includes("Cisco")) {
  return (
    <div className="p-2 rounded-xl bg-cyan-500/10">
      <SiCisco className="text-cyan-400 text-3xl" />
    </div>
  );
}

  if (cert.includes("AWS")) {
    return <Cloud size={30} className="text-orange-400" />;
  }

  if (cert.includes("Azure")) {
    return <MonitorSmartphone size={30} className="text-blue-500" />;
  }

  if (cert.includes("Google")) {
    return <SiGoogle className="text-red-500 text-3xl" />;
  }

  if (cert.includes("Red Hat")) {
    return <SiRedhat className="text-red-500 text-3xl" />;
  }

  if (cert.includes("Linux")) {
    return <SiLinux className="text-yellow-400 text-3xl" />;
  }

  if (cert.includes("Kubernetes")) {
    return <SiKubernetes className="text-blue-500 text-3xl" />;
  }

  if (
    cert.includes("CISSP") ||
    cert.includes("CISA") ||
    cert.includes("CISM") ||
    cert.includes("CEH") ||
    cert.includes("CSA") ||
    cert.includes("CHFI") ||
    cert.includes("CND")
  ) {
    return <Shield size={30} className="text-green-400" />;
  }

  if (cert.includes("PMP")) {
    return <Briefcase size={30} className="text-yellow-400" />;
  }

  if (cert.includes("ITIL")) {
    return <Workflow size={30} className="text-indigo-400" />;
  }

  if (cert.includes("TOGAF")) {
    return <Building2 size={30} className="text-cyan-400" />;
  }

  if (cert.includes("Scrum")) {
    return <Workflow size={30} className="text-pink-400" />;
  }

  if (cert.includes("OpenAI")) {
    return <BrainCircuit size={30} className="text-violet-400" />;
  }

  return <Award size={30} className="text-gray-400" />;
}
export default function CertificationsPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="py-20 border-b border-white/10">

        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-4">
            Certifications & Learning
          </p>

          <h1 className="text-4xl md:text-5xl font-bold max-w-4xl leading-tight">
            Professional Qualifications,
            Certifications & Career Roadmap
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-3xl mt-6 leading-relaxed">
            Continuous learning, professional development and
            industry-recognized certifications remain central
            to my growth as a technology professional.
          </p>

        </div>

      </section>

      {/* EDUCATION */}

      <section className="py-16">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Academic Qualification
          </h2>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

            <h3 className="text-xl font-semibold mb-3">
              Bachelor of Science in Information Technology
            </h3>

            <p className="text-gray-400">
              Jomo Kenyatta University of Agriculture and Technology (JKUAT)
            </p>

          </div>

        </div>

      </section>

      {/* COMPLETED */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Earned Certifications
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {earnedCertifications.map((cert) => (
  <div
    key={cert.title}
    
    className="bg-green-950/20 border border-green-500/20 rounded-2xl p-6 hover:border-green-400 transition duration-300"
  >
    <div className="flex items-start gap-4">

      {/* MICROSOFT & GOOGLE BADGES */}

      {cert.image ? (
        <Image
          src={cert.image}
          alt={cert.issuer}
          width={56}
          height={56}
          className="rounded-lg object-contain"
        />
      ) : (
        <CertificationIcon cert={cert.title} />
      )}

      <div className="flex-1">

  <h3 className="font-bold text-white leading-snug">
    {cert.title}
  </h3>

  <p className="text-gray-400 text-sm mt-1">
    {cert.issuer}
  </p>

  <p className="text-green-400 text-sm mt-2">
    Completed
  </p>

  <a
    href={cert.verify}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex mt-4 text-blue-400 hover:text-blue-300 text-sm font-medium"
        >
          Verify Credential →
        </a>

      </div>

    </div>
  </div>
))}

          </div>

        </div>

      </section>

      {/* ONGOING */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Currently Pursuing
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {ongoingCertifications.map((cert) => (
  <div
    key={cert.title}
    className="bg-blue-950/30 border border-blue-500/20 rounded-2xl p-5 hover:border-blue-400 transition duration-300"
  >
    <div className="flex items-start gap-4">

      <Image
        src="/images/certifications/coursera.png"
        alt="Coursera"
        width={48}
        height={48}
        className="rounded-lg object-contain"
      />

      <div className="flex-1">

        <h3 className="font-semibold text-white leading-snug">
          {cert.title}
        </h3>

        <p className="text-gray-400 text-sm mt-1">
          {cert.provider}
        </p>

        <span className="inline-flex mt-3 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-semibold">
          IN PROGRESS
        </span>

      </div>

    </div>
  </div>
))}

          </div>

        </div>

      </section>

      {/* ROADMAP */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-12">

  <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-4 text-center">
    <h3 className="text-2xl font-bold text-purple-400">6</h3>
    <p className="text-xs text-gray-400 mt-1">CompTIA</p>
  </div>

  <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-4 text-center">
    <h3 className="text-2xl font-bold text-cyan-400">4</h3>
    <p className="text-xs text-gray-400 mt-1">Cisco</p>
  </div>

  <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4 text-center">
    <h3 className="text-2xl font-bold text-green-400">7</h3>
    <p className="text-xs text-gray-400 mt-1">Security</p>
  </div>

  <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-4 text-center">
    <h3 className="text-2xl font-bold text-orange-400">3</h3>
    <p className="text-xs text-gray-400 mt-1">AWS</p>
  </div>

  <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 text-center">
    <h3 className="text-2xl font-bold text-blue-400">3</h3>
    <p className="text-xs text-gray-400 mt-1">Azure</p>
  </div>

  <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 text-center">
    <h3 className="text-2xl font-bold text-red-400">2</h3>
    <p className="text-xs text-gray-400 mt-1">Red Hat</p>
  </div>

  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4 text-center">
    <h3 className="text-2xl font-bold text-yellow-400">2</h3>
    <p className="text-xs text-gray-400 mt-1">Linux</p>
  </div>

  <div className="bg-sky-500/10 border border-sky-500/20 rounded-2xl p-4 text-center">
    <h3 className="text-2xl font-bold text-sky-400">2</h3>
    <p className="text-xs text-gray-400 mt-1">Kubernetes</p>
  </div>

</div>

          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Global Certification Roadmap
          </h2>

          <p className="text-gray-400 mb-10 max-w-3xl">
            Strategic certifications planned to strengthen expertise
            in Cloud Computing, Cybersecurity, Artificial Intelligence,
            Enterprise Architecture, DevOps and Infrastructure Engineering.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {futureRoadmap.map((cert) => (
  <div
    key={cert}
    className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
  >
    <div className="flex items-start gap-4">

      <RoadmapIcon cert={cert} />

      <div className="flex-1">

        <h3 className="font-semibold text-white leading-snug">
          {cert}
        </h3>

        <span className="inline-flex mt-3 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-400 text-xs font-semibold tracking-wide">
  PLANNED
</span>

      </div>

    </div>
  </div>
))}

          </div>

        </div>

      </section>

      {/* SUMMARY */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white/5 rounded-3xl p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                4
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                Earned Certifications
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                20+
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                In Progress
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                35+
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                Future Targets
              </p>
            </div>

            <div className="bg-white/5 rounded-3xl p-6 text-center">
              <h3 className="text-3xl font-bold text-blue-500">
                Lifelong
              </h3>
              <p className="mt-2 text-sm text-gray-400">
                Learning Mindset
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}