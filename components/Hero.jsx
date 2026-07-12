"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-8">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/10 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 uppercase tracking-[0.45em] text-yellow-400 text-sm"
        >
          Developing...
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-7xl font-black leading-[0.9] md:text-9xl xl:text-[11rem]"
        >
          AMIT R
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 max-w-xl text-lg text-zinc-400"
        >
           I build IoT & Robotics, Tech solutions, and transforming
          digital experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex gap-4"
        >
         <a
  href="#projects"
  className="rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105 inline-flex items-center justify-center"
>
  View Projects
</a>

          <a
  href="/resume.pdf"
  target="_blank"
  className="rounded-full border border-zinc-700 px-8 py-4 transition hover:border-white inline-flex items-center justify-center"
>
  Resume
</a>
        </motion.div>
      </div>
    </section>
  );
}