"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";
import Timeline from "@/components/Timeline";
import GlassCard from "@/components/GlassCard";

const experiences = [
  {
    role: "Back End Developer",
    company: "Alarth Green Private Limited",
    period: "Aug 2025 – Present",
    description:
      "Architected a multi-tenant RESTful API for a solar energy marketplace. Implemented JWT/OAuth 2.0 authentication and a custom recommendation engine using Node.js and MongoDB. Designed scalable database schemas handling thousands of concurrent connections.",
    metrics: ["Multi-tenant API", "JWT + OAuth 2.0", "Custom Recommendation Engine"],
    tech: ["Node.js", "MongoDB", "Express", "JWT", "OAuth 2.0", "REST APIs"],
  },
  {
    role: "Applied AI Intern",
    company: "CSRBOX & IBM SkillsBuild",
    period: "Dec 2025 – Jan 2026",
    description:
      "Designed practical AI solutions focusing on predictive modeling, intelligent chatbots, and generative models. Worked with real-world datasets and deployed ML pipelines using Python and TensorFlow.",
    metrics: ["Predictive Modeling", "Chatbot Systems", "Generative AI"],
    tech: ["Python", "TensorFlow", "IBM Watson", "Scikit-learn", "NLP"],
  },
  {
    role: "Front-end Web Dev Intern",
    company: "IBM & CSRBOX",
    period: "Jun 2024 – Aug 2024",
    description:
      "Developed responsive, pixel-perfect UI components and landing pages using React and modern web standards. Gained deep expertise in component-driven architecture and design system implementation.",
    metrics: ["Responsive Design", "Component Architecture", "Modern Web Standards"],
    tech: ["React", "HTML5", "CSS3", "JavaScript ES6+"],
  },
];

const education = [
  {
    degree: "B.Tech in Computer Science",
    school: "Gurukula Kangri Vishwavidyalaya",
    period: "2023 – 2027",
    icon: "🎓",
    details: "Focusing on software engineering, algorithms, data structures, and applied AI/ML. Active participant in hackathons and coding competitions.",
  },
  {
    degree: "Science Stream — JNV Alumnus",
    school: "Jawahar Navodaya Vidyalaya",
    period: "Completed",
    icon: "🏫",
    details: "Proud Navodayan. Built a strong analytical foundation in Mathematics, Physics, and Computer Science. National-level talent nurtured here.",
  },
];

const coreValues = [
  { icon: "🧪", title: "Experiment First", description: "I dive deep into new technologies before building — understanding beats guessing.", color: "#38bdf8" },
  { icon: "🏗️", title: "Build From Scratch", description: "No boilerplate. No copy-paste. I architect solutions from the ground up.", color: "#8b5cf6" },
  { icon: "⚡", title: "Ship Fast", description: "Rapid iteration with production-grade quality. Speed with precision, always.", color: "#22d3ee" },
  { icon: "🌐", title: "Full-Stack Mindset", description: "From databases to deployment — I design, build, and ship the entire pipeline.", color: "#c084fc" },
];

const certifications = [
  { name: "IBM Applied AI", issuer: "IBM", year: "2025", color: "#38bdf8" },
  { name: "Cloud Computing Fundamentals", issuer: "NPTEL", year: "2025", color: "#8b5cf6" },
  { name: "Full-Stack Web Development", issuer: "IBM SkillsBuild", year: "2024", color: "#22d3ee" },
  { name: "AI & Machine Learning", issuer: "CSRBOX", year: "2025", color: "#f59e0b" },
  { name: "Data Structures & Algorithms", issuer: "GeeksforGeeks", year: "2024", color: "#22c55e" },
  { name: "React Development", issuer: "Meta", year: "2024", color: "#c084fc" },
];

const techCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    color: "#38bdf8",
    tools: ["Next.js", "React", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    icon: "⚙️",
    color: "#8b5cf6",
    tools: ["Node.js", "Express.js", "REST APIs", "GraphQL", "WebSockets"],
  },
  {
    title: "Database",
    icon: "🗄️",
    color: "#22d3ee",
    tools: ["MongoDB", "PostgreSQL", "Redis", "Mongoose ODM"],
  },
  {
    title: "AI / ML",
    icon: "🤖",
    color: "#f59e0b",
    tools: ["TensorFlow", "Gemini API", "IBM Watson", "Scikit-learn", "NLP", "Python"],
  },
  {
    title: "DevOps",
    icon: "☁️",
    color: "#22c55e",
    tools: ["Docker", "GitHub Actions", "AWS", "Azure", "Vercel", "Nginx", "Cloudflare"],
  },
  {
    title: "Auth & Security",
    icon: "🔐",
    color: "#c084fc",
    tools: ["JWT", "OAuth 2.0", "RBAC", "Bcrypt", "CORS", "Rate Limiting"],
  },
];

const funFacts = [
  { emoji: "☕", text: "Fueled by chai, not coffee" },
  { emoji: "🌙", text: "Best code written after midnight" },
  { emoji: "🎯", text: "Zero-bug tolerance (in dreams)" },
  { emoji: "📖", text: "Documentation enthusiast" },
  { emoji: "🎮", text: "Debugging is my puzzle game" },
  { emoji: "🚀", text: "Ship it, then optimize" },
];

export default function AboutPage() {
  const [activeTechTab, setActiveTechTab] = useState(0);

  return (
    <div className="page-container bg-grid">
      {/* ─── Hero Header ────────────────────────────────────── */}
      <section className="relative max-w-6xl mx-auto px-6 pt-12 pb-16">
        <SectionReveal>
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--blue)', fontFamily: "'Space Grotesk', monospace" }}>
            {"// about.devraj"}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            The Builder&apos;s{" "}
            <span className="gradient-text">Manifesto</span>
          </h1>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="grid md:grid-cols-[2fr,1fr] gap-6">
            <div className="glass rounded-2xl p-8 md:p-10">
              <p className="text-base md:text-lg leading-relaxed text-secondary">
                I&apos;m <span className="text-white font-semibold">Dev Raj</span>, a B.Tech Computer Science student at{" "}
                <span style={{ color: 'var(--blue)' }}>Gurukula Kangri Vishwavidyalaya (2023-2027)</span> and a proud{" "}
                <span style={{ color: 'var(--violet)' }}>JNV Alumnus</span>.
                I don&apos;t just write code — I experience new technologies to build{" "}
                <span className="text-white font-medium">unique, productive solutions from scratch</span>.
              </p>
              <p className="text-base leading-relaxed text-secondary mt-4">
                With <span className="text-white font-medium">3+ industry roles</span> and{" "}
                <span className="text-white font-medium">5+ production systems</span> under my belt,
                I specialize in full-stack web development and applied AI — turning complex problems into
                <span className="gradient-text font-medium"> scalable digital experiences</span>.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <motion.a
                  href="/DevRaj_Resume.pdf"
                  download
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-blue-violet text-white font-medium text-sm btn-glow transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download Resume
                </motion.a>
                <Link href="/collaborate">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-5 py-2.5 rounded-xl glass text-white font-medium text-sm card-hover transition-all cursor-pointer"
                  >
                    Let&apos;s Collaborate →
                  </motion.button>
                </Link>
              </div>
            </div>

            {/* Quick Stats Card */}
            <div className="glass rounded-2xl p-6 flex flex-col justify-between">
              <h3 className="text-sm font-semibold text-white mb-4" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                {"// quick_stats"}
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Production Apps", value: "5+", icon: "🚀" },
                  { label: "Users Served", value: "10K+", icon: "👥" },
                  { label: "Industry Roles", value: "3+", icon: "💼" },
                  { label: "Certifications", value: "11+", icon: "📜" },
                  { label: "Technologies", value: "30+", icon: "⚡" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-center justify-between py-2"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{stat.icon}</span>
                      <span className="text-xs text-muted">{stat.label}</span>
                    </div>
                    <span className="text-sm font-bold gradient-text" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                      {stat.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ─── Core Values (Animated Cards) ─────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-[1px]" style={{ backgroundColor: 'var(--blue)' }} />
            <h2 className="text-2xl font-bold text-white">
              Core <span className="gradient-text">Values</span>
            </h2>
          </div>
        </SectionReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreValues.map((val, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.03 }}
                className="glass rounded-2xl p-6 card-hover group h-full relative overflow-hidden"
              >
                {/* Accent glow */}
                <div
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                  style={{ backgroundColor: val.color }}
                />
                <div className="relative z-10">
                  <div className="text-3xl mb-4">{val.icon}</div>
                  <h3 className="text-base font-semibold text-white mb-2">{val.title}</h3>
                  <p className="text-sm text-secondary leading-relaxed">{val.description}</p>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* ─── Tech Stack (Interactive Tabs) ────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-[1px]" style={{ backgroundColor: 'var(--violet)' }} />
            <h2 className="text-2xl font-bold text-white">
              Technology <span className="gradient-text">Arsenal</span>
            </h2>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="glass rounded-2xl p-6 md:p-8">
            {/* Tab buttons */}
            <div className="flex flex-wrap gap-2 mb-8">
              {techCategories.map((cat, i) => (
                <motion.button
                  key={i}
                  onClick={() => setActiveTechTab(i)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer"
                  style={{
                    backgroundColor: activeTechTab === i ? `${cat.color}18` : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${activeTechTab === i ? `${cat.color}40` : 'rgba(255,255,255,0.06)'}`,
                    color: activeTechTab === i ? cat.color : 'var(--text-secondary)',
                  }}
                >
                  <span className="mr-1.5">{cat.icon}</span>
                  {cat.title}
                </motion.button>
              ))}
            </div>

            {/* Active tab content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTechTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
              >
                {techCategories[activeTechTab].tools.map((tool, j) => (
                  <motion.div
                    key={tool}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: j * 0.05 }}
                    whileHover={{ scale: 1.05, y: -3 }}
                    className="flex items-center justify-center px-4 py-3 rounded-xl text-sm font-medium text-white"
                    style={{
                      backgroundColor: `${techCategories[activeTechTab].color}08`,
                      border: `1px solid ${techCategories[activeTechTab].color}20`,
                    }}
                  >
                    {tool}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </SectionReveal>
      </section>

      {/* ─── Experience Timeline ──────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-[1px]" style={{ backgroundColor: 'var(--violet)' }} />
            <p className="text-xs uppercase tracking-[0.3em]" style={{ color: 'var(--violet)', fontFamily: "'Space Grotesk', monospace" }}>
              {"// experience"}
            </p>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-10 ml-11">
            Where I&apos;ve <span className="gradient-text">Built Impact</span>
          </h2>
        </SectionReveal>

        <Timeline items={experiences} />
      </section>

      {/* ─── Education ────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-[1px]" style={{ backgroundColor: 'var(--cyan)' }} />
            <p className="text-xs uppercase tracking-[0.3em]" style={{ color: 'var(--cyan)', fontFamily: "'Space Grotesk', monospace" }}>
              {"// education"}
            </p>
          </div>
          <h2 className="text-2xl font-bold text-white mb-8 ml-11">
            Academic <span className="gradient-text">Foundation</span>
          </h2>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {education.map((edu, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <GlassCard className="p-6 h-full">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{edu.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-white">{edu.degree}</h3>
                    <p className="text-sm mt-1" style={{ color: 'var(--blue)' }}>{edu.school}</p>
                    <p className="text-xs text-muted mt-1 mb-3" style={{ fontFamily: "'Space Grotesk', monospace" }}>{edu.period}</p>
                    <p className="text-xs text-secondary leading-relaxed">{edu.details}</p>
                  </div>
                </div>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* ─── Certifications ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-[1px]" style={{ backgroundColor: 'var(--cyan)' }} />
            <h2 className="text-2xl font-bold text-white">
              Certifications <span className="gradient-text">& Awards</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <SectionReveal key={i} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass rounded-2xl p-5 card-hover group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
                    style={{ backgroundColor: `${cert.color}15`, color: cert.color }}
                  >
                    📜
                  </div>
                  <span className="text-[10px] font-medium text-muted" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                    {cert.year}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-white mb-1">{cert.name}</h3>
                <p className="text-xs" style={{ color: cert.color }}>{cert.issuer}</p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* ─── Fun Facts ────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-[1px]" style={{ backgroundColor: '#f59e0b' }} />
            <h2 className="text-2xl font-bold text-white">
              Fun <span className="gradient-text">Facts</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {funFacts.map((fact, i) => (
            <SectionReveal key={i} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6, rotate: [-1, 1, 0] }}
                className="glass rounded-2xl p-4 text-center card-hover"
              >
                <div className="text-2xl mb-2">{fact.emoji}</div>
                <p className="text-[11px] text-secondary leading-tight">{fact.text}</p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* ─── CTA Banner ───────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="glass rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom right, rgba(56,189,248,0.05), transparent, rgba(139,92,246,0.05))' }} />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Like what you see? Let&apos;s{" "}
                <span className="gradient-text">build together</span>.
              </h2>
              <p className="text-secondary max-w-lg mx-auto mb-8 text-sm">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of something exceptional.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <Link href="/collaborate">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3.5 rounded-xl bg-gradient-blue-violet text-white font-semibold text-sm btn-glow transition-shadow cursor-pointer"
                  >
                    Start a Conversation →
                  </motion.button>
                </Link>
                <motion.a
                  href="/DevRaj_Resume.pdf"
                  download
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl glass text-white font-medium text-sm card-hover transition-all cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download Resume
                </motion.a>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}
