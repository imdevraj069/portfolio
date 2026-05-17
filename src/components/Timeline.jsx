"use client";

import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";

export default function Timeline({ items }) {
  return (
    <div className="relative">
      {/* Glowing vertical line */}
      <div
        className="absolute left-6 md:left-8 top-0 bottom-0 w-px"
        style={{ background: 'linear-gradient(to bottom, rgba(56,189,248,0.4), rgba(139,92,246,0.3), transparent)' }}
      />

      <div className="flex flex-col gap-12">
        {items.map((item, i) => (
          <SectionReveal key={i} delay={i * 0.15}>
            <div className="relative flex gap-6 md:gap-8">
              {/* Dot */}
              <div className="relative z-10 flex-shrink-0 mt-1">
                <motion.div
                  whileHover={{ scale: 1.4 }}
                  className="w-3 h-3 rounded-full"
                  style={{
                    border: '2px solid var(--blue)',
                    backgroundColor: 'var(--bg)',
                    boxShadow: '0 0 10px rgba(56,189,248,0.5), 0 0 20px rgba(56,189,248,0.2)',
                    marginLeft: '18px',
                  }}
                />
              </div>

              {/* Content */}
              <div className="glass rounded-2xl p-6 flex-1 card-hover group">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-3">
                  <h3 className="text-lg font-semibold text-white">
                    {item.role}
                  </h3>
                  <span className="text-xs px-3 py-1 rounded-full w-fit badge-blue" style={{ border: '1px solid rgba(56,189,248,0.2)' }}>
                    {item.period}
                  </span>
                </div>

                <p className="text-sm font-medium mb-3" style={{ color: 'var(--violet)' }}>
                  @ {item.company}
                </p>

                <p className="text-sm leading-relaxed mb-4 text-secondary">
                  {item.description}
                </p>

                {/* Metrics */}
                {item.metrics && (
                  <div className="flex flex-wrap gap-3">
                    {item.metrics.map((metric, j) => (
                      <span
                        key={j}
                        className="text-xs px-3 py-1.5 rounded-lg glow-text"
                        style={{
                          fontFamily: "'Space Grotesk', monospace",
                          color: 'var(--cyan)',
                          backgroundColor: 'rgba(34,211,238,0.05)',
                          border: '1px solid rgba(34,211,238,0.15)',
                        }}
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}

                {/* Tech tags */}
                {item.tech && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {item.tech.map((t, j) => (
                      <span key={j} className="text-xs px-2.5 py-1 rounded-md text-muted" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </div>
  );
}
