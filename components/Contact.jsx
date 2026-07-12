import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl px-8 py-32 text-center"
    >
      <p className="uppercase tracking-[0.3em] text-yellow-400">
        Contact
      </p>

      <h2 className="mt-6 text-6xl font-bold">
        Let`s build something together.
      </h2>

      <p className="mt-8 text-zinc-400">
        I am currently open to internships, freelance work,
        and exciting collaborations.
      </p>

      <div className="mt-12 flex justify-center gap-8 text-3xl">

        <a href="amitmtv035@gmail.com">
          <FaEnvelope />
        </a>

        <a href="https://github.com/Amit-MTV">
          <FaGithub />
        </a>

        <a href="https://www.linkedin.com/in/amit-r-3a6475385/">
          <FaLinkedin />
        </a>

      </div>
    </section>
  );
}