"use client";

import { motion } from "framer-motion";

const technologies = [
  { name: "Next.js", color: "#38bdf8" },
  { name: "Node.js", color: "#22c55e" },
  { name: "MongoDB", color: "#22d3ee" },
  { name: "Azure", color: "#38bdf8" },
  { name: "AWS", color: "#f59e0b" },
  { name: "Docker", color: "#38bdf8" },
  { name: "TensorFlow", color: "#f97316" },
  { name: "IBM Watson", color: "#8b5cf6" },
  { name: "PostgreSQL", color: "#38bdf8" },
  { name: "React", color: "#22d3ee" },
  { name: "Python", color: "#22c55e" },
  { name: "JWT", color: "#c084fc" },
  { name: "GitHub Actions", color: "#a78bfa" },
  { name: "Vercel", color: "#f0f0f0" },
  { name: "REST APIs", color: "#38bdf8" },
];

export default function TechOrbit() {
  return (
    <div className="relative w-full overflow-hidden py-6">
      {/* Double row marquee */}
      <div className="flex flex-col gap-4">
        {/* Row 1 */}
        <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee">
            {[...technologies, ...technologies].map((tech, i) => (
              <motion.div
                key={`r1-${i}`}
                whileHover={{ scale: 1.1, y: -4 }}
                className="flex-shrink-0 px-5 py-2.5 rounded-xl glass transition-all duration-300 cursor-default"
                style={{ boxShadow: `0 0 10px ${tech.color}15` }}
              >
                <span className="text-sm font-medium whitespace-nowrap" style={{ color: tech.color }}>
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Row 2 - reverse */}
        <div className="flex overflow-hidden">
          <div className="flex gap-4 animate-marquee" style={{ animationDirection: "reverse", animationDuration: "35s" }}>
            {[...technologies.slice().reverse(), ...technologies.slice().reverse()].map((tech, i) => (
              <motion.div
                key={`r2-${i}`}
                whileHover={{ scale: 1.1, y: -4 }}
                className="flex-shrink-0 px-5 py-2.5 rounded-xl glass transition-all duration-300 cursor-default"
                style={{ boxShadow: `0 0 10px ${tech.color}15` }}
              >
                <span className="text-sm font-medium whitespace-nowrap" style={{ color: tech.color }}>
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Edge fade masks */}
      <div className="absolute inset-y-0 left-0 w-20 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #050505, transparent)' }} />
      <div className="absolute inset-y-0 right-0 w-20 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #050505, transparent)' }} />
    </div>
  );
}
