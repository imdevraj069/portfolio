"use client";

import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";

const certificates = [
  {
    title: "Agentic AI Certification",
    issuer: "IBM SkillsBuild",
    category: "AI / ML",
    color: "#38bdf8",
    icon: "🤖",
  },
  {
    title: "Getting Started with Artificial Intelligence",
    issuer: "IBM",
    category: "AI / ML",
    color: "#8b5cf6",
    icon: "🧠",
  },
  {
    title: "Data Analytics: Turning Data into Decisions using Python",
    issuer: "IBM",
    category: "Data Science",
    color: "#22d3ee",
    icon: "📊",
  },
  {
    title: "Technology Job Simulation",
    issuer: "Forage / Deloitte Australia",
    category: "Industry",
    color: "#22c55e",
    icon: "💼",
  },
  {
    title: "Programming in Java",
    issuer: "NPTEL",
    category: "Programming",
    color: "#f59e0b",
    icon: "☕",
  },
  {
    title: "SEO Masterclass",
    issuer: "WsCube Tech",
    category: "Marketing",
    color: "#ef4444",
    icon: "🔍",
  },
  {
    title: "Data Fundamentals",
    issuer: "IBM",
    category: "Data Science",
    color: "#38bdf8",
    icon: "📈",
  },
  {
    title: "Project Management",
    issuer: "IBM",
    category: "Management",
    color: "#8b5cf6",
    icon: "📋",
  },
  {
    title: "Web Development Fundamentals",
    issuer: "IBM",
    category: "Web Dev",
    color: "#22d3ee",
    icon: "🌐",
  },
  {
    title: "Mindfulness",
    issuer: "IBM",
    category: "Soft Skills",
    color: "#c084fc",
    icon: "🧘",
  },
  {
    title: "NationBuilding Case Study Competition",
    issuer: "Unstop",
    category: "Competition",
    color: "#f97316",
    icon: "🏆",
  },
];

export default function CertificatesPage() {
  return (
    <div className="page-container">
      {/* ─── Header ───────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        <SectionReveal>
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--blue)', fontFamily: "'Space Grotesk', monospace" }}>
            {"// certificates.vault"}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Knowledge{" "}
            <span className="gradient-text">Vault</span>
          </h1>
          <p className="text-secondary max-w-2xl">
            Continuous learning is not optional — it&apos;s the foundation. Here are the certifications
            that validate my journey across AI, data, development, and beyond.
          </p>
        </SectionReveal>
      </section>

      {/* ─── Stats bar ────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-10">
        <SectionReveal delay={0.1}>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="glass rounded-xl px-5 py-3">
              <span className="text-2xl font-bold gradient-text" style={{ fontFamily: "'Space Grotesk', monospace" }}>{certificates.length}</span>
              <span className="text-xs text-muted ml-2">Certifications</span>
            </div>
            <div className="glass rounded-xl px-5 py-3">
              <span className="text-2xl font-bold gradient-text-alt" style={{ fontFamily: "'Space Grotesk', monospace" }}>5+</span>
              <span className="text-xs text-muted ml-2">Issuers</span>
            </div>
            <div className="glass rounded-xl px-5 py-3">
              <span className="text-2xl font-bold gradient-text" style={{ fontFamily: "'Space Grotesk', monospace" }}>6+</span>
              <span className="text-xs text-muted ml-2">Domains</span>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ─── Certificate Grid ─────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, i) => (
            <SectionReveal key={i} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-2xl p-6 card-hover cursor-default h-full"
              >
                {/* Icon + Category */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{cert.icon}</span>
                  <span
                    className="text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 rounded-full"
                    style={{
                      color: cert.color,
                      borderColor: `${cert.color}30`,
                      backgroundColor: `${cert.color}08`,
                      border: `1px solid ${cert.color}30`,
                    }}
                  >
                    {cert.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-white mb-2 leading-tight">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <div className="flex items-center gap-2 mt-auto">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: cert.color }}
                  />
                  <span className="text-xs text-muted">{cert.issuer}</span>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
