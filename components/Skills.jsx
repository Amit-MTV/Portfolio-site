const skills = [
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "MongoDB",
  "Tailwind CSS",
  "Git",
  "REST APIs",
  "C",
  "Java",
    "Python",
    "Photoshop",
    "Premiere Pro",
 "Figma",
 "Canva",
 "IoT",
 "HTML",
 "CSS",
 "Embedded C",
 "Notion",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto flex min-h-screen max-w-7xl items-center px-8"
    >
      <div className="w-full">
        <p className="uppercase tracking-[0.3em] text-yellow-400 mb-6">
          Skills
        </p>

        <h2 className="text-5xl font-bold mb-12">
          Technologies I work with.
        </h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="rounded-full border border-white/10 px-6 py-3 text-lg hover:border-yellow-400 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}