"use client";

import { use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { getProjectBySlug, projects } from "@/data/projects";
import SectionReveal from "@/components/SectionReveal";
import GlassCard from "@/components/GlassCard";

export default function ProjectDetailPage({ params }) {
  const { slug } = use(params);
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <div className="page-container flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
          <p className="text-secondary mb-6">This project doesn&apos;t exist in my lab.</p>
          <Link href="/projects">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="px-6 py-3 rounded-xl bg-gradient-blue-violet text-white font-medium text-sm btn-glow cursor-pointer"
            >
              ← Back to Projects
            </motion.button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <div className="page-container bg-grid">
      {/* ─── Breadcrumb ───────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-8">
        <SectionReveal>
          <div className="flex items-center gap-2 text-xs text-muted" style={{ fontFamily: "'Space Grotesk', monospace" }}>
            <Link href="/" className="transition-colors hover:text-white">home</Link>
            <span style={{ color: 'var(--blue)' }}>/</span>
            <Link href="/projects" className="transition-colors hover:text-white">projects</Link>
            <span style={{ color: 'var(--blue)' }}>/</span>
            <span className="text-white">{project.slug}</span>
          </div>
        </SectionReveal>
      </section>

      {/* ─── Hero Header ──────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-6 pb-8">
        <SectionReveal>
          <div className="relative glass rounded-3xl p-8 md:p-12 overflow-hidden">
            {/* Accent gradient */}
            <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 10% 50%, ${project.color}08, transparent 50%), radial-gradient(ellipse at 90% 50%, rgba(139,92,246,0.04), transparent 50%)` }} />

            <div className="relative z-10">
              {/* Status row */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full inline-flex items-center gap-2"
                  style={{ color: project.color, border: `1px solid ${project.color}30`, backgroundColor: `${project.color}08` }}
                >
                  <span className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ backgroundColor: project.color }} />
                  {project.status}
                </span>
                {project.featured && (
                  <span className="text-xs font-medium px-3 py-1 rounded-full badge-violet" style={{ border: '1px solid rgba(139,92,246,0.2)' }}>
                    ⭐ Featured
                  </span>
                )}
              </div>

              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
                    {project.title}
                  </h1>
                  <p className="text-lg font-medium mb-1" style={{ color: project.color }}>{project.subtitle}</p>
                  <p className="text-sm text-muted" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                    Role: {project.role}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-2">
                  {project.links?.github && (
                    <motion.a href={project.links.github} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass card-hover text-xs font-medium text-white transition-all"
                    >
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </motion.a>
                  )}
                  {project.links?.live && (
                    <motion.a href={project.links.live} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-blue-violet text-white font-medium text-xs btn-glow transition-all"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                      Live Demo
                    </motion.a>
                  )}
                  {project.links?.documentation && (
                    <motion.a href={project.links.documentation} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass card-hover text-xs font-medium text-white transition-all"
                    >
                      📄 Docs
                    </motion.a>
                  )}
                  <Link href="/collaborate">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium cursor-pointer transition-all"
                      style={{ color: project.color, border: `1px solid ${project.color}30`, backgroundColor: `${project.color}08` }}
                    >
                      🤝 Contribute
                    </motion.button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ─── Metrics ──────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-10">
        <SectionReveal delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.metrics.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.1, type: "spring", stiffness: 200 }}
                whileHover={{ y: -6, scale: 1.05 }}
                className="glass rounded-2xl p-5 text-center card-hover relative overflow-hidden group"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at center, ${project.color}08, transparent)` }}
                />
                <div className="relative z-10">
                  <div className="text-xl md:text-2xl font-bold mb-1" style={{ color: project.color, fontFamily: "'Space Grotesk', monospace" }}>
                    {m.value}
                  </div>
                  <div className="text-xs text-muted">{m.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* ─── 01. Overview ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-10">
        <SectionReveal delay={0.15}>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg" style={{ backgroundColor: `${project.color}12`, color: project.color, fontFamily: "'Space Grotesk', monospace" }}>01</span>
            <h2 className="text-xl font-semibold text-white">Project Overview</h2>
          </div>
          <div className="grid md:grid-cols-[1fr,280px] gap-6">
            <div className="glass rounded-2xl p-8">
              <p className="text-secondary leading-relaxed text-sm">{project.longDescription}</p>
            </div>
            <div className="glass rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.color }} />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.04 }}
                    whileHover={{ scale: 1.08 }}
                    className="text-xs px-3 py-1.5 rounded-lg text-secondary font-medium cursor-default"
                    style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
              <div className="mt-5 pt-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-[10px] uppercase tracking-widest text-muted mb-1">My Role</p>
                <p className="text-sm font-medium text-white">{project.role}</p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ─── 02. Features ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-10">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-bold px-2.5 py-1 rounded-lg" style={{ backgroundColor: `${project.color}12`, color: project.color, fontFamily: "'Space Grotesk', monospace" }}>02</span>
            <h2 className="text-xl font-semibold text-white">Key Features</h2>
          </div>
          <div className="glass rounded-2xl p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ x: 4, backgroundColor: `${project.color}06` }}
                  className="flex items-start gap-3 p-3.5 rounded-xl transition-colors"
                  style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold mt-0.5"
                    style={{ backgroundColor: `${project.color}12`, color: project.color, fontFamily: "'Space Grotesk', monospace" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <span className="text-sm text-secondary">{f}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* ─── 03. Architecture ─────────────────────────────────── */}
      {project.architecture && (
        <section className="max-w-6xl mx-auto px-6 pb-10">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg" style={{ backgroundColor: `${project.color}12`, color: project.color, fontFamily: "'Space Grotesk', monospace" }}>03</span>
              <h2 className="text-xl font-semibold text-white">Architecture & Infrastructure</h2>
            </div>
            <div className="glass rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.architecture.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl"
                    style={{ backgroundColor: `${project.color}06`, border: `1px solid ${project.color}15` }}
                  >
                    <svg className="w-4 h-4 flex-shrink-0" style={{ color: project.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
                    </svg>
                    <span className="text-sm text-secondary">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </section>
      )}

      {/* ─── 04. Challenges ───────────────────────────────────── */}
      {project.challenges && (
        <section className="max-w-6xl mx-auto px-6 pb-12">
          <SectionReveal>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg" style={{ backgroundColor: 'rgba(245,158,11,0.12)', color: '#f59e0b', fontFamily: "'Space Grotesk', monospace" }}>
                {project.architecture ? "04" : "03"}
              </span>
              <h2 className="text-xl font-semibold text-white">Engineering Challenges</h2>
            </div>
            <div className="glass rounded-2xl p-8">
              <div className="space-y-4">
                {project.challenges.map((challenge, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ x: 6 }}
                    className="flex items-start gap-4 p-4 rounded-xl transition-colors"
                    style={{ backgroundColor: 'rgba(245,158,11,0.04)', border: '1px solid rgba(245,158,11,0.1)' }}
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{ backgroundColor: 'rgba(245,158,11,0.15)', color: '#f59e0b', fontFamily: "'Space Grotesk', monospace" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <p className="text-sm text-secondary leading-relaxed">{challenge}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </section>
      )}

      {/* ─── Related Projects ─────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-[1px]" style={{ backgroundColor: 'var(--violet)' }} />
            <h2 className="text-xl font-bold text-white">
              More <span className="gradient-text">Projects</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relatedProjects.map((rp, i) => (
            <SectionReveal key={rp.slug} delay={i * 0.08}>
              <Link href={`/projects/${rp.slug}`}>
                <GlassCard className="p-6 h-full cursor-pointer group">
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 rounded-full"
                      style={{ color: rp.color, border: `1px solid ${rp.color}30`, backgroundColor: `${rp.color}08` }}
                    >
                      {rp.status}
                    </span>
                    <svg className="w-4 h-4 text-muted group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                    </svg>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1">{rp.title}</h3>
                  <p className="text-xs mb-2" style={{ color: rp.color }}>{rp.subtitle}</p>
                  <p className="text-xs text-secondary leading-relaxed mb-3">
                    {rp.description.length > 100 ? rp.description.substring(0, 100) + "..." : rp.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {rp.tech.slice(0, 3).map((t, j) => (
                      <span key={j} className="text-[9px] px-1.5 py-0.5 rounded text-muted" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>{t}</span>
                    ))}
                  </div>
                </GlassCard>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
