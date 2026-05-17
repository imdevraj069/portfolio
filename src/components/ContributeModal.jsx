"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContributeModal({ isOpen, onClose, projectName = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    project: projectName,
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:dev.raj.697492@gmail.com?subject=Collaboration Request: ${formData.project}&body=Name: ${formData.name}%0AEmail: ${formData.email}%0AMessage: ${formData.message}`;
    window.open(mailtoLink, "_blank");
    onClose();
  };

  const inputStyle = {
    backgroundColor: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.08)',
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }} />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative glass rounded-2xl p-8 max-w-md w-full glow-border"
          style={{ borderColor: 'rgba(56,189,248,0.15)' }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-muted transition-colors cursor-pointer"
            style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
          >
            ✕
          </button>

          <h3 className="text-xl font-semibold gradient-text mb-2">Request to Contribute</h3>
          <p className="text-sm text-secondary mb-6">
            Interested in collaborating on <span style={{ color: 'var(--blue)' }}>{projectName}</span>? Drop your details.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
              style={{ ...inputStyle }}
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors"
              style={{ ...inputStyle }}
              required
            />
            <textarea
              placeholder="How would you like to contribute?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl text-sm text-white focus:outline-none transition-colors resize-none h-24"
              style={{ ...inputStyle }}
              required
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl bg-gradient-blue-violet text-white font-medium text-sm btn-glow transition-shadow cursor-pointer"
            >
              Send Request
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
