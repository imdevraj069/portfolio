"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";

const socials = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/iamdevraj069",
    color: "#0077B5",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/imdevraj069",
    color: "#f0f0f0",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:dev.raj.697492@gmail.com",
    color: "#38bdf8",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: "imdevraj.com",
    href: "https://imdevraj.com",
    color: "#8b5cf6",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
];

const collaborationTypes = [
  "I want to contribute to your project",
  "I have an idea to build together",
  "Need a tech co-founder",
  "Looking for a full-stack developer",
  "Want to partner on an AI project",
  "Other",
];

const inputStyle = {
  backgroundColor: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.08)',
};

function CollaborateContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState("contact");
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [collabForm, setCollabForm] = useState({
    name: "",
    email: "",
    type: collaborationTypes[0],
    project: "",
    message: "",
  });

  useEffect(() => {
    const project = searchParams.get("project");
    if (project) {
      setActiveTab("collaborate");
      setCollabForm((prev) => ({ ...prev, project }));
    }
  }, [searchParams]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:dev.raj.697492@gmail.com?subject=Contact from ${contactForm.name}&body=Name: ${contactForm.name}%0AEmail: ${contactForm.email}%0A%0A${contactForm.message}`;
    window.open(mailto, "_blank");
  };

  const handleCollabSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:dev.raj.697492@gmail.com?subject=Collaboration: ${collabForm.type}&body=Name: ${collabForm.name}%0AEmail: ${collabForm.email}%0AType: ${collabForm.type}%0AProject: ${collabForm.project}%0A%0A${collabForm.message}`;
    window.open(mailto, "_blank");
  };

  return (
    <div className="page-container">
      {/* ─── Header ───────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pt-12 pb-8">
        <SectionReveal>
          <p className="text-xs uppercase tracking-[0.3em] mb-4" style={{ color: 'var(--blue)', fontFamily: "'Space Grotesk', monospace" }}>
            {"// collaborate.connect"}
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Unique</span>
          </h1>
          <p className="text-secondary max-w-2xl">
            Whether you have a project idea, need a tech partner, or just want to say hello —
            I&apos;m always open to building something impactful.
          </p>
        </SectionReveal>
      </section>

      {/* ─── Social Links ─────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 pb-10">
        <SectionReveal delay={0.1}>
          <div className="flex flex-wrap gap-4">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 px-5 py-3 glass rounded-xl card-hover group"
              >
                <span style={{ color: s.color }}>{s.icon}</span>
                <span className="text-sm text-secondary">
                  {s.label}
                </span>
              </motion.a>
            ))}
          </div>
        </SectionReveal>
      </section>

      {/* ─── Form Tabs ────────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <SectionReveal delay={0.2}>
          {/* Tab switcher */}
          <div className="flex mb-8 glass rounded-xl p-1">
            {[
              { id: "contact", label: "💬  Contact Me" },
              { id: "collaborate", label: "🚀  Pitch a Project" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all cursor-pointer"
                style={{
                  color: activeTab === tab.id ? '#fff' : 'var(--text-muted)',
                  backgroundColor: activeTab === tab.id ? 'rgba(255,255,255,0.06)' : 'transparent',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Contact Form */}
          {activeTab === "contact" && (
            <motion.form
              key="contact"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleContactSubmit}
              className="glass rounded-2xl p-8 space-y-5"
            >
              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-2 block">Name</label>
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                  style={inputStyle}
                  required
                />
              </div>
              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-2 block">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                  style={inputStyle}
                  required
                />
              </div>
              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-2 block">Message</label>
                <textarea
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Tell me what's on your mind..."
                  className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors resize-none h-32"
                  style={inputStyle}
                  required
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl bg-gradient-blue-violet text-white font-semibold text-sm btn-glow transition-shadow cursor-pointer"
              >
                Send Message →
              </motion.button>
            </motion.form>
          )}

          {/* Collaboration Form */}
          {activeTab === "collaborate" && (
            <motion.form
              key="collaborate"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleCollabSubmit}
              className="glass rounded-2xl p-8 space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider mb-2 block">Name</label>
                  <input
                    type="text"
                    value={collabForm.name}
                    onChange={(e) => setCollabForm({ ...collabForm, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                    style={inputStyle}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-muted uppercase tracking-wider mb-2 block">Email</label>
                  <input
                    type="email"
                    value={collabForm.email}
                    onChange={(e) => setCollabForm({ ...collabForm, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                    style={inputStyle}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-2 block">Collaboration Type</label>
                <select
                  value={collabForm.type}
                  onChange={(e) => setCollabForm({ ...collabForm, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors appearance-none cursor-pointer"
                  style={inputStyle}
                >
                  {collaborationTypes.map((t) => (
                    <option key={t} value={t} style={{ backgroundColor: '#0a0a0a' }}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-2 block">Project Name (Optional)</label>
                <input
                  type="text"
                  value={collabForm.project}
                  onChange={(e) => setCollabForm({ ...collabForm, project: e.target.value })}
                  placeholder="e.g., JNANAGNI, AI Tutor..."
                  className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="text-xs text-muted uppercase tracking-wider mb-2 block">Your Pitch</label>
                <textarea
                  value={collabForm.message}
                  onChange={(e) => setCollabForm({ ...collabForm, message: e.target.value })}
                  placeholder="Describe your idea, what you're looking for, and what you bring to the table..."
                  className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors resize-none h-32"
                  style={inputStyle}
                  required
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl bg-gradient-violet-blue text-white font-semibold text-sm btn-glow-violet transition-shadow cursor-pointer"
              >
                🚀  Submit Pitch
              </motion.button>
            </motion.form>
          )}
        </SectionReveal>
      </section>
    </div>
  );
}

export default function CollaboratePage() {
  return (
    <Suspense fallback={<div className="page-container flex items-center justify-center min-h-screen"><div className="text-muted">Loading...</div></div>}>
      <CollaborateContent />
    </Suspense>
  );
}
