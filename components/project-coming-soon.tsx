"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { LuHammer } from "react-icons/lu";

export default function ProjectComingSoon() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgess = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacityProgess = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <motion.div
      ref={ref}
      style={{
        scale: scaleProgess,
        opacity: opacityProgess,
      }}
      className="group mb-3 sm:mb-8 last:mb-0"
    >
      <section className="bg-gray-100 max-w-[42rem] border border-black/5 rounded-lg overflow-hidden relative sm:h-[20rem] dark:text-white dark:bg-white/10">
        <div
          aria-hidden
          className="blur-sm select-none pointer-events-none pt-4 pb-7 px-5 sm:pl-10 sm:pr-2 sm:pt-10 sm:max-w-[50%] flex flex-col h-full"
        >
          <h3 className="text-2xl font-semibold">New project</h3>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
            Defining the details of this project to bring to the portfolio
            soon, with technologies and results worth showcasing.
          </p>
          <ul className="flex flex-wrap mt-4 gap-2 sm:mt-auto" role="list">
            {["Coming soon", "Coming soon", "Coming soon"].map((tag, index) => (
              <li
                className="bg-black/[0.7] px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white rounded-full dark:text-white/70"
                key={index}
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center px-6 bg-gray-100/40 dark:bg-black/30">
          <LuHammer className="text-3xl text-gray-700 dark:text-white/80" />
          <span className="text-xl font-semibold uppercase tracking-wider">
            Coming soon
          </span>
          <p className="max-w-xs text-sm text-gray-700 dark:text-white/70">
            Selecting the next projects to showcase here.
          </p>
        </div>
      </section>
    </motion.div>
  );
}
