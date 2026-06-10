const posts = [
  {
    category: "Artificial Intelligence",
    title: "How AI Is Transforming Modern Businesses",
    excerpt:
      "Exploring how Artificial Intelligence is revolutionizing business operations, automation, and decision-making.",
  },
  {
    category: "Cybersecurity",
    title: "Top Cybersecurity Threats Organizations Face Today",
    excerpt:
      "A look at modern cybersecurity risks and strategies organizations can implement to improve security.",
  },
  {
    category: "Cloud Computing",
    title: "Why Businesses Are Moving to the Cloud",
    excerpt:
      "Understanding the benefits of cloud adoption, scalability, and infrastructure modernization.",
  },
  {
    category: "Web Development",
    title: "Building Scalable Applications with Next.js",
    excerpt:
      "Best practices for creating modern, fast, and scalable web applications using Next.js.",
  },
  {
    category: "IT Support",
    title: "The Importance of Reliable IT Support",
    excerpt:
      "How strong IT support improves productivity, security, and business continuity.",
  },
  {
    category: "Machine Learning",
    title: "Machine Learning Applications in Real-World Systems",
    excerpt:
      "Examples of machine learning solving practical business and technology challenges.",
  },
];

export default function BlogPage() {
  return (
    <main className="bg-black text-white min-h-screen">

      {/* HERO */}

      <section className="py-20 border-b border-white/10">

        <div className="container-enterprise">

          <p className="uppercase tracking-[3px] text-blue-500 text-sm font-semibold mb-4">
            Blog
          </p>

          <h1 className="text-4xl md:text-5xl font-bold max-w-4xl leading-tight">
            Insights, Technology & Innovation
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-3xl mt-6 leading-relaxed">
            Articles, tutorials, cybersecurity insights,
            AI developments, cloud computing trends,
            software engineering practices, and technology leadership.
          </p>

        </div>

      </section>

      {/* BLOG POSTS */}

      <section className="py-16">

        <div className="container-enterprise">

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">

            {posts.map((post, index) => (
              <article
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:border-blue-500 transition duration-300"
              >

                <span className="text-blue-500 text-xs uppercase tracking-widest font-semibold">
                  {post.category}
                </span>

                <h2 className="text-xl font-bold mt-4 mb-4 leading-snug">
                  {post.title}
                </h2>

                <p className="text-gray-400 text-sm leading-7 mb-6">
                  {post.excerpt}
                </p>

                <button className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl text-sm font-medium transition">
                  Read More
                </button>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-16 border-t border-white/10">

        <div className="container-enterprise">

          <div className="text-center max-w-3xl mx-auto">

            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Interested In Technology Insights?
            </h2>

            <p className="text-gray-400 mb-8">
              Follow my journey in Artificial Intelligence,
              Cybersecurity, Cloud Computing, Software Engineering,
              IT Support, and Digital Transformation.
            </p>

            <a
              href="https://www.linkedin.com/in/karl-heinz-abiola-6163b9221"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition"
            >
              Connect on LinkedIn
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}