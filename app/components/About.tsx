"use client";
import { useInView } from "../hooks/useInView";

export default function About() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-gray-800">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto fade-in-up ${isInView ? "in-view" : ""}`}
      >
        <h2 className="text-4xl font-bold mb-8 text-center text-gray-900 dark:text-white">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
              I'm a passionate full-stack developer with 5+ years of experience
              building modern web applications. I specialize in React, Next.js,
              and TypeScript.
            </p>
            <p className="text-lg text-gray-700 dark:text-gray-300">
              I love creating beautiful, functional, and user-friendly
              experiences. When I'm not coding, you can find me exploring new
              technologies or contributing to open-source projects.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "Tailwind CSS",
                "MongoDB",
                "PostgreSQL",
                "Git",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
