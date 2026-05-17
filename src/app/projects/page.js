"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import GlassCard from "@/components/GlassCard";
import SectionReveal from "@/components/SectionReveal";
import ContributeModal from "@/components/ContributeModal";
import { projects, getFeaturedProject } from "@/data/projects";

const filters = ["All", "Production", "Featured"];

export default function ProjectsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);

  const openModal = (projectName) => {
    setSelectedProject(projectName);
    setModalOpen(true);
  };

  const featuredProject = getFeaturedProject();

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Featured") return p.featured;
    if (activeFilter === "Production") return p.status === "Production";
    return true;
  });

  const totalMetrics = {
    projects: projects.length,
    users: "10K+",
    techStack: "30+",
    uptime: "99.9%",
  };

  return (
    <div className="page-container bg-grid">
      <ContributeModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        projectName={selectedProject}
      />

      {/* ─── Header ───────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-6">
        <SectionReveal>
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--blue)', fontFamily: "'Space Grotesk', monospace" }}>
            {"// projects.lab"}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            The Innovation{" "}
            <span className="gradient-text">Lab</span>
          </h1>
          <p className="text-secondary max-w-2xl mb-8">
            Systems I&apos;ve architected from scratch — each one solving real problems
            with scalable, production-grade engineering.
          </p>
        </SectionReveal>

        {/* Quick stats bar */}
        <SectionReveal delay={0.1}>
          <div className="grid grid-cols-4 gap-3 mb-8">
            {Object.entries(totalMetrics).map(([key, val], i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="glass rounded-xl py-3 px-4 text-center"
              >
                <div className="text-base font-bold gradient-text" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                  {val}
                </div>
                <div className="text-[10px] text-muted capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
              </motion.div>
            ))}
          </div>
        </SectionReveal>

        {/* Filters */}
        <SectionReveal delay={0.15}>
          <div className="flex gap-2 mb-6">
            {filters.map((filter) => (
              <motion.button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer"
                style={{
                  backgroundColor: activeFilter === filter ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${activeFilter === filter ? 'rgba(56,189,248,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  color: activeFilter === filter ? 'var(--blue)' : 'var(--text-secondary)',
                }}
              >
                {filter}
                {filter !== "All" && (
                  <span className="ml-1.5 text-[10px] text-muted">
                    ({filter === "Featured" ? projects.filter(p => p.featured).length : projects.filter(p => p.status === "Production").length})
                  </span>
                )}
              </motion.button>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* ─── Featured Project Hero ────────────────────────────── */}
      {(activeFilter === "All" || activeFilter === "Featured") && (
        <section className="max-w-6xl mx-auto px-6 pb-12">
          <SectionReveal delay={0.1}>
            <Link href={`/projects/${featuredProject.slug}`}>
              <motion.div
                whileHover={{ y: -4 }}
                className="relative glass rounded-3xl p-8 md:p-12 overflow-hidden group cursor-pointer"
                style={{ borderColor: 'rgba(56,189,248,0.1)' }}
              >
                {/* Animated background gradient */}
                <div className="absolute inset-0 opacity-30 group-hover:opacity-50 transition-opacity duration-700"
                  style={{ background: `radial-gradient(ellipse at 20% 50%, ${featuredProject.color}10, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(139,92,246,0.05), transparent 60%)` }}
                />

                <div className="relative z-10">
                  {/* Badge row */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium badge-blue" style={{ border: '1px solid rgba(56,189,248,0.2)' }}>
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ backgroundColor: 'var(--blue)' }} />
                      Featured
                    </div>
                    <span
                      className="text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 rounded-full"
                      style={{ color: featuredProject.color, border: `1px solid ${featuredProject.color}30`, backgroundColor: `${featuredProject.color}08` }}
                    >
                      {featuredProject.status}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-[1fr,auto] gap-8 items-start">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-white transition-colors">
                        {featuredProject.title}
                      </h2>
                      <p className="text-lg font-medium mb-1" style={{ color: featuredProject.color }}>
                        {featuredProject.subtitle}
                      </p>
                      <p className="text-xs text-muted mb-6" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                        Role: {featuredProject.role}
                      </p>
                      <p className="text-secondary leading-relaxed mb-6 max-w-2xl text-sm">
                        {featuredProject.description}
                      </p>

                      {/* Key features (inline) */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {featuredProject.features.slice(0, 4).map((f, i) => (
                          <span key={i} className="inline-flex items-center gap-1.5 text-xs text-secondary">
                            <span className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--cyan)' }} />
                            {f}
                          </span>
                        ))}
                      </div>

                      {/* Tech */}
                      <div className="flex flex-wrap gap-2">
                        {featuredProject.tech.map((t, i) => (
                          <span key={i} className="text-xs px-3 py-1.5 rounded-lg text-secondary"
                            style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Metrics sidebar */}
                    <div className="flex flex-row md:flex-col gap-3 flex-wrap">
                      {featuredProject.metrics.map((m, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 + i * 0.1 }}
                          className="glass rounded-xl px-5 py-3 text-center"
                        >
                          <div className="text-sm font-bold gradient-text whitespace-nowrap" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                            {m.value}
                          </div>
                          <div className="text-[10px] text-muted mt-0.5">{m.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Arrow hint */}
                  <div className="absolute top-8 right-8 hidden md:block">
                    <motion.div
                      animate={{ x: [0, 6, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <svg className="w-6 h-6 text-muted group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                      </svg>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </SectionReveal>
        </section>
      )}

      {/* ─── Projects Grid ────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        {activeFilter !== "Featured" && (
          <SectionReveal>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-[1px]" style={{ backgroundColor: 'var(--violet)' }} />
              <h2 className="text-xl font-bold text-white">
                {activeFilter === "All" ? "All" : activeFilter} <span className="gradient-text">Builds</span>
              </h2>
              <span className="text-xs text-muted">({filteredProjects.filter(p => !p.featured || activeFilter !== "All").length})</span>
            </div>
          </SectionReveal>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {filteredProjects
              .filter((p) => !p.featured || activeFilter !== "All")
              .map((project, i) => (
                <SectionReveal key={project.slug} delay={i * 0.08}>
                  <Link href={`/projects/${project.slug}`}>
                    <motion.div
                      whileHover={{ y: -6, scale: 1.01 }}
                      onHoverStart={() => setHoveredProject(project.slug)}
                      onHoverEnd={() => setHoveredProject(null)}
                      className="glass rounded-2xl p-6 h-full flex flex-col card-hover cursor-pointer group relative overflow-hidden"
                    >
                      {/* Accent background on hover */}
                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{ background: `radial-gradient(ellipse at top right, ${project.color}06, transparent 70%)` }}
                      />

                      <div className="relative z-10 flex flex-col h-full">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-3">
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
                          <motion.div
                            animate={{ x: hoveredProject === project.slug ? 4 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <svg className="w-4 h-4 text-muted group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
                            </svg>
                          </motion.div>
                        </div>

                        <h3 className="text-lg font-semibold text-white mb-1">{project.title}</h3>
                        <p className="text-xs font-medium mb-1" style={{ color: project.color }}>{project.subtitle}</p>
                        <p className="text-[11px] text-muted mb-3" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                          {project.role}
                        </p>
                        <p className="text-sm text-secondary leading-relaxed mb-5 flex-1">{project.description}</p>

                        {/* Metrics row */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.metrics.slice(0, 3).map((m, j) => (
                            <div key={j} className="text-[10px] px-2.5 py-1 rounded-md" style={{ backgroundColor: `${project.color}08`, border: `1px solid ${project.color}15` }}>
                              <span className="font-bold" style={{ color: project.color }}>{m.value}</span>
                              <span className="text-muted ml-1">{m.label}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 5).map((t, j) => (
                            <span key={j} className="text-[10px] px-2 py-0.5 rounded-md text-muted" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
                              {t}
                            </span>
                          ))}
                          {project.tech.length > 5 && (
                            <span className="text-[10px] px-2 py-0.5 rounded-md text-muted" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
                              +{project.tech.length - 5}
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </SectionReveal>
              ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <SectionReveal>
          <div className="glass rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom right, rgba(56,189,248,0.05), transparent, rgba(139,92,246,0.05))' }} />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Have a project in <span className="gradient-text">mind</span>?
              </h2>
              <p className="text-secondary max-w-lg mx-auto mb-8 text-sm">
                Let&apos;s collaborate and turn your vision into a production-grade reality.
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
