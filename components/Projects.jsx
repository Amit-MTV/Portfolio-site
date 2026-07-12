const projects = [
  {
    number: "01",
    title: "Miskara---D2C Challenge",
    category: "Luxury Fragrance Brand",
    description:
      "Built the complete digital presence for a premium Arabian fragrance brand, including branding, Shopify, Meta Ads, and product marketing.",
    tech: ["Shopify", "Meta Ads", "Branding", "Photoshop"],
  },
  {
    number: "02",
    title: "Expense Tracker---JS Capstone Project",
    category: "Full Stack Application",
    description:
      "A secure expense management application with authentication, REST APIs, and MongoDB database integration.",
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    github: "#",
    demo: "#",
  },

  {
    number: "03",
    title: "Smart Agriculture System---IoT Project",
    category: "Embedded Systems & IoT",
    description:
      "Designed and developed a smart agriculture monitoring system using IoT sensors and embedded systems.",
    tech: ["Arduino", "Sensors", "Embedded C"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-8 py-32"
    >
      <p className="uppercase tracking-[0.3em] text-yellow-400 mb-6">
        Selected Work
      </p>

      <h2 className="text-5xl font-bold mb-20">
        Projects I`ve built.
      </h2>

      <div className="space-y-10">
        {projects.map((project) => (
          <div
            key={project.number}
            className="rounded-3xl border border-white/10 bg-white/5 p-10 transition hover:border-yellow-400"
          >
            <div className="flex flex-col lg:flex-row lg:justify-between gap-10">

              <div className="lg:w-2/3">
                <p className="text-yellow-400 text-sm mb-2">
                  {project.number}
                </p>

                <h3 className="text-4xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-2 text-zinc-500">
                  {project.category}
                </p>

                <p className="mt-6 text-zinc-300 leading-8">
                  {project.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 px-4 py-2 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 justify-center">

             

              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}