export default function About() {
  return (
    <section
      id="about"
      className="mx-auto flex min-h-screen max-w-7xl items-center px-8"
    >
      <div className="grid gap-20 md:grid-cols-2">
        <div>
          <p className="mb-4 uppercase tracking-[0.3em] text-yellow-400">
            About
          </p>

          <h2 className="text-5xl font-bold">
            Diagnoising, Fixing, Solving and Building.
          </h2>
        </div>

        <div className="space-y-6 text-lg leading-8 text-zinc-400">
          <p>
            I am Amit R, Robotics and IoT guy with a passion for backend
            systems, AI-powered solutions, and creating products that people
            genuinely enjoy using.
          </p>

          <p>
            My work ranges from full-stack web applications to branding,
            e-commerce, and IoT projects, always with a focus on clean design
            and practical solutions.
          </p>
        </div>
      </div>
    </section>
  );
}