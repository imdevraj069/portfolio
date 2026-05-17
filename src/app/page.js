"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ParticleBackground from "@/components/ParticleBackground";
import TypewriterText from "@/components/TypewriterText";
import TechOrbit from "@/components/TechOrbit";
import SectionReveal from "@/components/SectionReveal";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import GlassCard from "@/components/GlassCard";
import { projects } from "@/data/projects";

const stats = [
  { value: "10K+", label: "Users Served" },
  { value: "<200ms", label: "API Latency" },
  { value: "9+", label: "RBAC Roles" },
  { value: "5+", label: "Production Apps" },
];

const coreValues = [
  {
    icon: "🧪",
    title: "Experiment First",
    description: "I dive deep into new technologies before building — understanding beats guessing.",
    color: "#38bdf8",
  },
  {
    icon: "🏗️",
    title: "Build From Scratch",
    description: "No boilerplate. No copy-paste. I architect solutions from the ground up.",
    color: "#8b5cf6",
  },
  {
    icon: "⚡",
    title: "Ship Fast",
    description: "Rapid iteration with production-grade quality. Speed with precision, always.",
    color: "#22d3ee",
  },
  {
    icon: "🌐",
    title: "Own the Full Stack",
    description: "From databases to deployment — I design, build, and ship the entire pipeline.",
    color: "#c084fc",
  },
];

const services = [
  {
    icon: "🖥️",
    title: "Full-Stack Web Development",
    description: "End-to-end web applications with Next.js, Node.js, and MongoDB. From responsive frontends to scalable REST APIs.",
    tech: ["Next.js", "React", "Node.js", "Express", "MongoDB"],
  },
  {
    icon: "🤖",
    title: "Applied AI & ML Solutions",
    description: "Intelligent systems powered by TensorFlow, Gemini API, and NLP. From chatbots to predictive analytics.",
    tech: ["TensorFlow", "Gemini API", "Python", "NLP"],
  },
  {
    icon: "☁️",
    title: "Cloud-Native Architecture",
    description: "Containerized deployments on AWS & Azure. Docker, CI/CD pipelines, and zero-downtime strategies.",
    tech: ["Docker", "AWS", "Azure", "GitHub Actions"],
  },
  {
    icon: "🔐",
    title: "Auth & Security Systems",
    description: "Production-grade authentication with JWT, OAuth 2.0, multi-tenant RBAC, and secure API design.",
    tech: ["JWT", "OAuth 2.0", "RBAC", "REST APIs"],
  },
];

const featuredProjects = projects.slice(0, 3);

export default function HomePage() {
  return (
    <div className="page-container bg-grid">
      <ParticleBackground />

      {/* ─── Hero Section (Split: Branding Left + Terminal Right) ── */}
      <section className="relative z-10 min-h-[90vh] flex items-center justify-center px-6">
        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* ── Left: Branding ── */}
          <div className="flex flex-col items-start text-left">
            {/* Status badge */}
            <SectionReveal delay={0}>
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6"
                style={{ border: '1px solid rgba(56,189,248,0.2)' }}
              >
                <span className="w-2 h-2 rounded-full glow-dot" style={{ backgroundColor: '#4ade80' }} />
                <span className="text-xs text-secondary">Open to opportunities</span>
              </motion.div>
            </SectionReveal>

            {/* Name */}
            <SectionReveal delay={0.1}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-4">
                <span className="text-white">Dev</span>{" "}
                <span className="gradient-text">Raj</span>
              </h1>
            </SectionReveal>

            {/* Subtitle */}
            <SectionReveal delay={0.2}>
              <p className="text-base md:text-lg font-medium mb-5 text-secondary" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                Full-Stack Architect{" "}
                <span style={{ color: 'var(--violet)' }}>|</span> Applied AI Specialist{" "}
                <span style={{ color: 'var(--violet)' }}>|</span> Restless Builder
              </p>
            </SectionReveal>

            {/* Typewriter */}
            <SectionReveal delay={0.3}>
              <div className="h-8 md:h-10 mb-8">
                <TypewriterText
                  texts={[
                    "I learn everything. I build everything.",
                    "Engineering scalable, unique, and highly productive systems.",
                    "From idea to production — full-stack, cloud-native, AI-powered.",
                    "Building what doesn't exist yet.",
                  ]}
                  className="text-sm md:text-base text-muted"
                  speed={60}
                  deleteSpeed={30}
                  pauseTime={2500}
                />
              </div>
            </SectionReveal>

            {/* CTA Buttons */}
            <SectionReveal delay={0.4}>
              <div className="flex flex-col sm:flex-row items-start gap-3 flex-wrap">
                <Link href="/projects">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-7 py-3 rounded-xl bg-gradient-blue-violet text-white font-semibold text-sm tracking-wide btn-glow transition-all cursor-pointer"
                  >
                    Explore My Lab →
                  </motion.button>
                </Link>
                <motion.a
                  href="/DevRaj_Resume.pdf"
                  download
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-white font-medium text-sm transition-all cursor-pointer"
                  style={{ border: '1px solid rgba(56,189,248,0.3)', background: 'rgba(56,189,248,0.08)' }}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Download CV
                </motion.a>
                <Link href="/collaborate">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-7 py-3 rounded-xl glass text-white font-medium text-sm card-hover transition-all cursor-pointer"
                  >
                    Collaborate With Me
                  </motion.button>
                </Link>
              </div>
            </SectionReveal>

            {/* Quick hint */}
            <SectionReveal delay={0.5}>
              <p className="mt-6 text-xs text-muted">
                Try typing{" "}
                <code className="px-1.5 py-0.5 rounded glass text-xs" style={{ color: 'var(--blue)' }}>help</code>{" "}
                in the terminal →
              </p>
            </SectionReveal>
          </div>

          {/* ── Right: Interactive Terminal ── */}
          <SectionReveal delay={0.3} direction="right">
            <div className="w-full">
              <InteractiveTerminal />
            </div>
          </SectionReveal>

        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-8 rounded-full flex items-start justify-center p-1.5"
            style={{ border: '1px solid rgba(255,255,255,0.15)' }}
          >
            <div className="w-1 h-2 rounded-full" style={{ backgroundColor: 'var(--blue)' }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Stats ────────────────────────────────────────────── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4, scale: 1.03 }}
                className="glass rounded-2xl p-6 text-center card-hover"
              >
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                  {stat.value}
                </div>
                <div className="text-xs text-muted">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* ─── About Me (Detailed) ──────────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3" style={{ fontFamily: "'Space Grotesk', monospace" }}>
              {"// who_am_i"}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              More Than Just a <span className="gradient-text">Developer</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Personal story */}
          <SectionReveal delay={0.1}>
            <div className="glass rounded-2xl p-8 h-full">
              <h3 className="text-xl font-semibold text-white mb-4">
                The <span style={{ color: 'var(--blue)' }}>Story</span>
              </h3>
              <div className="space-y-4 text-sm leading-relaxed text-secondary">
                <p>
                  I&apos;m <span className="text-white font-medium">Dev Raj</span>, a B.Tech Computer Science student at{" "}
                  <span style={{ color: 'var(--blue)' }}>Gurukula Kangri Vishwavidyalaya</span> (Class of 2027) and a proud{" "}
                  <span style={{ color: 'var(--violet)' }}>JNV Alumnus</span>. I started my coding journey not with tutorials,
                  but by trying to build things that didn&apos;t exist yet.
                </p>
                <p>
                  Today, I specialize in <span className="text-white font-medium">full-stack web development</span> and{" "}
                  <span className="text-white font-medium">applied AI</span>, with hands-on production experience
                  building systems that serve thousands of users. From engineering a complete event management platform
                  with 10K+ users to designing multi-tenant solar marketplace APIs — I turn complex problems into
                  elegant, scalable solutions.
                </p>
                <p>
                  What sets me apart? I don&apos;t just use frameworks — I <span style={{ color: 'var(--cyan)' }}>understand their internals</span>.
                  I don&apos;t just deploy apps — I <span style={{ color: 'var(--cyan)' }}>architect infrastructure</span>.
                  I don&apos;t just write code — I <span style={{ color: 'var(--cyan)' }}>craft systems that last</span>.
                </p>
              </div>
            </div>
          </SectionReveal>

          {/* Right: Quick facts */}
          <SectionReveal delay={0.2}>
            <div className="flex flex-col gap-4 h-full">
              <div className="glass rounded-2xl p-6 flex-1">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Quick <span style={{ color: 'var(--violet)' }}>Facts</span>
                </h3>
                <div className="space-y-3">
                  {[
                    { label: "Location", value: "India 🇮🇳", icon: "📍" },
                    { label: "Education", value: "B.Tech CS (2023–2027)", icon: "🎓" },
                    { label: "Experience", value: "3+ Industry Roles", icon: "💼" },
                    { label: "Projects", value: "5+ Production Systems", icon: "🚀" },
                    { label: "Certifications", value: "11+ Across Domains", icon: "📜" },
                    { label: "Status", value: "Open to Opportunities", icon: "⚡" },
                  ].map((fact, i) => (
                    <div key={i} className="flex items-center gap-3 py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <span className="text-lg">{fact.icon}</span>
                      <span className="text-xs text-muted w-24">{fact.label}</span>
                      <span className="text-sm text-white font-medium">{fact.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-white mb-3">Current Focus</h3>
                <div className="flex flex-wrap gap-2">
                  {["Scalable SaaS", "AI/ML Systems", "Cloud Architecture", "Open Source"].map((focus, i) => (
                    <span key={i} className="text-xs px-3 py-1.5 rounded-lg badge-blue" style={{ border: '1px solid rgba(56,189,248,0.2)' }}>
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ─── Core Values / Philosophy ─────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3" style={{ fontFamily: "'Space Grotesk', monospace" }}>
              {"// philosophy"}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              How I <span className="gradient-text">Think & Build</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {coreValues.map((val, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6, scale: 1.03 }}
                className="glass rounded-2xl p-6 card-hover group h-full"
                style={{ borderColor: `${val.color}10` }}
              >
                <div className="text-3xl mb-4">{val.icon}</div>
                <h3 className="text-base font-semibold text-white mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">{val.description}</p>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </section>



      {/* ─── What I Build (Services) ──────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="text-center mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3" style={{ fontFamily: "'Space Grotesk', monospace" }}>
              {"// capabilities"}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              What I <span className="gradient-text">Build</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <GlassCard className="p-7 h-full">
                <div className="text-3xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-secondary leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tech.map((t, j) => (
                    <span
                      key={j}
                      className="text-xs px-2.5 py-1 rounded-md text-muted"
                      style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* ─── Featured Projects Preview ────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                {"// featured.builds"}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Selected <span className="gradient-text">Projects</span>
              </h2>
            </div>
            <Link href="/projects" className="text-sm font-medium transition-colors hidden sm:block" style={{ color: 'var(--blue)' }}>
              View All →
            </Link>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredProjects.map((project, i) => (
            <SectionReveal key={project.slug} delay={i * 0.1}>
              <Link href={`/projects/${project.slug}`}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="glass rounded-2xl p-6 card-hover cursor-pointer h-full flex flex-col group"
                >
                  {/* Status */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 rounded-full"
                      style={{
                        color: project.color,
                        border: `1px solid ${project.color}30`,
                        backgroundColor: `${project.color}08`,
                      }}
                    >
                      {project.status}
                    </span>
                    <svg className="w-4 h-4 text-muted group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                    </svg>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium mb-3" style={{ color: project.color }}>
                    {project.subtitle}
                  </p>
                  <p className="text-sm text-secondary leading-relaxed mb-5 flex-1">
                    {project.description.length > 120
                      ? project.description.substring(0, 120) + "..."
                      : project.description}
                  </p>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t, j) => (
                      <span
                        key={j}
                        className="text-[10px] px-2 py-0.5 rounded-md text-muted"
                        style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md text-muted"
                        style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                      >
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                </motion.div>
              </Link>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.4}>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/projects" className="text-sm font-medium" style={{ color: 'var(--blue)' }}>
              View All Projects →
            </Link>
          </div>
        </SectionReveal>
      </section>

      {/* ─── Tech Stack Marquee ───────────────────────────────── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-muted mb-2">Technology Arsenal</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Tools I <span className="gradient-text">Build With</span>
            </h2>
          </div>
          <TechOrbit />
        </SectionReveal>
      </section>

      {/* ─── CTA Banner ───────────────────────────────────────── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="glass rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom right, rgba(56,189,248,0.05), transparent, rgba(139,92,246,0.05))' }} />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Ready to build something{" "}
                <span className="gradient-text">extraordinary</span>?
              </h2>
              <p className="text-secondary max-w-lg mx-auto mb-8">
                Whether it&apos;s a scalable SaaS platform, an AI-powered solution, or a
                cloud-native architecture — let&apos;s make it happen.
              </p>
              <Link href="/collaborate">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-3.5 rounded-xl bg-gradient-blue-violet text-white font-semibold text-sm btn-glow transition-shadow cursor-pointer"
                >
                  Let&apos;s Build Together →
                </motion.button>
              </Link>
            </div>
          </div>
        </SectionReveal>
      </section>
    </div>
  );
}
