"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

const MONO = "'Courier New', Courier, 'Lucida Console', monospace";

const COMMANDS = {
  help: {
    description: "List all available commands",
    execute: () => ({
      type: "table",
      data: Object.entries(COMMANDS).map(([cmd, info]) => ({
        command: cmd,
        description: info.description,
      })),
    }),
  },
  about: {
    description: "Learn about Dev Raj",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  ══════════════════════════════════════════════════════",
        "   DEV RAJ  —  Full-Stack Architect & Applied AI Specialist",
        "  ══════════════════════════════════════════════════════",
        "",
        "  B.Tech in Computer Science",
        "  @ Gurukula Kangri Vishwavidyalaya (2023-2027)",
        "  JNV Alumnus | Navodayan for life.",
        "",
        "  I don't just write code — I experience new technologies",
        "  to build unique, productive solutions from scratch.",
        "  My focus is on creating scalable digital experiences",
        "  that solve real problems.",
        "",
        "  > Full-Stack Development (Next.js, Node.js, React)",
        "  > Applied AI & ML (TensorFlow, Gemini API, NLP)",
        "  > Cloud-Native Architecture (AWS, Azure, Docker)",
        "  > Database Engineering (MongoDB, PostgreSQL, Redis)",
        "",
        '  Type "skills" to see my tech stack.',
        "",
      ],
    }),
  },
  skills: {
    description: "View my technology stack",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  TECHNOLOGY ARSENAL",
        "  ==================",
        "",
        "  FRONTEND    :  Next.js, React, HTML5, CSS3, Tailwind, Framer",
        "  BACKEND     :  Node.js, Express.js, REST APIs, GraphQL",
        "  DATABASE    :  MongoDB, PostgreSQL, Redis, Mongoose",
        "  AI / ML     :  TensorFlow, Gemini API, IBM Watson, Scikit-learn",
        "  DEVOPS      :  Docker, GitHub Actions, AWS, Azure, Vercel, Nginx",
        "  AUTH        :  JWT, OAuth 2.0, RBAC",
        "",
      ],
    }),
  },
  projects: {
    description: "List all my projects",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  PROJECT LAB",
        "  ============",
        "",
        "  [01]  JNANAGNI",
        "        High-Performance Event Engine",
        "        10K+ users | sub-200ms latency | 9+ RBAC roles",
        "",
        "  [02]  AI Tutor Platform",
        "        Intelligent Learning Companion",
        "        Gemini API | real-time streaming | adaptive quizzes",
        "",
        "  [03]  SuryaNexa",
        "        Multi-Tenant Solar Marketplace",
        "        OAuth 2.0 | recommendation engine | multi-tenant",
        "",
        "  [04]  OSO E-Commerce",
        "        Full-Stack Organic Marketplace",
        "        Razorpay payments | Redis caching | Docker deploy",
        "",
        "  [05]  NVS Bookstore",
        "        Content Management System",
        "        Rich text editor | Cloudflare tunnels | CMS",
        "",
        "  > Navigate to /projects for full details",
        "",
      ],
    }),
  },
  experience: {
    description: "View my work experience",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  EXPERIENCE",
        "  ==========",
        "",
        "  * Back End Developer",
        "    Alarth Green Private Limited",
        "    Aug 2025 - Present",
        "    > Multi-tenant solar marketplace API",
        "    > JWT/OAuth 2.0 auth & recommendation engine",
        "",
        "  * Applied AI Intern",
        "    CSRBOX & IBM SkillsBuild",
        "    Dec 2025 - Jan 2026",
        "    > Predictive modeling & chatbot systems",
        "    > Generative AI with TensorFlow",
        "",
        "  * Front-end Web Dev Intern",
        "    IBM & CSRBOX",
        "    Jun 2024 - Aug 2024",
        "    > Responsive UI components with React",
        "    > Component-driven architecture",
        "",
      ],
    }),
  },
  education: {
    description: "View my educational background",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  EDUCATION",
        "  =========",
        "",
        "  * B.Tech in Computer Science",
        "    Gurukula Kangri Vishwavidyalaya",
        "    2023 - 2027 (Expected)",
        "",
        "  * Science Stream  -  JNV Alumnus",
        "    Jawahar Navodaya Vidyalaya",
        "    Completed",
        "",
      ],
    }),
  },
  contact: {
    description: "Get my contact information",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  CONTACT",
        "  =======",
        "",
        "  Email     :  dev.raj.697492@gmail.com",
        "  LinkedIn  :  linkedin.com/in/iamdevraj069",
        "  GitHub    :  github.com/imdevraj069",
        "  Website   :  imdevraj.com",
        "",
        "  Status: Open to opportunities",
        "",
      ],
    }),
  },
  philosophy: {
    description: "Read my builder's philosophy",
    execute: () => ({
      type: "text",
      lines: [
        "",
        '  "I learn everything. I build everything."',
        "",
        "  > I don't wait for perfect conditions — I ship and iterate.",
        "  > I build from scratch because understanding > shortcuts.",
        "  > Every system I create is designed to outlive the project.",
        "  > I treat code as craft, and architecture as art.",
        "",
        "  My approach:",
        "    1. Experiment with new tech until I deeply understand it",
        "    2. Architect solutions from the ground up",
        "    3. Ship fast with production-grade quality",
        "    4. Own the entire stack — frontend to deployment",
        "",
      ],
    }),
  },
  clear: {
    description: "Clear the terminal",
    execute: () => ({ type: "clear" }),
  },
  whoami: {
    description: "Display current user",
    execute: () => ({
      type: "text",
      lines: ["", "  visitor@devraj.com — Welcome to my portfolio terminal!", ""],
    }),
  },
  date: {
    description: "Show current date & time",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  " + new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "full", timeStyle: "long" }),
        "",
      ],
    }),
  },
  sudo: {
    description: "Try to gain root access",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  Permission denied.",
        "  Nice try though!",
        '  But you can "contact" me for full access to my brain.',
        "",
      ],
    }),
  },
  neofetch: {
    description: "System information",
    execute: () => ({
      type: "text",
      lines: [
        "",
        "  dev@raj",
        "  --------",
        "  OS      : Builder Linux v2.0",
        "  Host    : imdevraj.com",
        "  Kernel  : Next.js 16",
        "  Shell   : Node.js v22",
        "  DE      : React 19",
        "  WM      : Framer Motion",
        "  Theme   : Glassmorphism Dark",
        "  Terminal: Portfolio CLI v1.0",
        "  CPU     : Full-Stack x AI",
        "  Memory  : MongoDB / Redis",
        "  Uptime  : Since 2023",
        "",
      ],
    }),
  },
};

const WELCOME_LINES = [
  "",
  "  \u2588\u2588\u2588\u2588\u2588\u2588\u2557 \u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557\u2588\u2588\u2557   \u2588\u2588\u2557  \u2588\u2588\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2588\u2588\u2588\u2557      \u2588\u2588\u2557",
  "  \u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2550\u2550\u255D\u2588\u2588\u2551   \u2588\u2588\u2551  \u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557     \u2588\u2588\u2551",
  "  \u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2588\u2588\u2588\u2557  \u2588\u2588\u2551   \u2588\u2588\u2551  \u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2551     \u2588\u2588\u2551",
  "  \u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2554\u2550\u2550\u255D  \u255A\u2588\u2588\u2557 \u2588\u2588\u2554\u255D  \u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2557\u2588\u2588\u2554\u2550\u2550\u2588\u2588\u2551\u2588\u2588   \u2588\u2588\u2551",
  "  \u2588\u2588\u2588\u2588\u2588\u2588\u2554\u255D\u2588\u2588\u2588\u2588\u2588\u2588\u2588\u2557 \u255A\u2588\u2588\u2588\u2588\u2554\u255D   \u2588\u2588\u2551  \u2588\u2588\u2551\u2588\u2588\u2551  \u2588\u2588\u2551\u255A\u2588\u2588\u2588\u2588\u2588\u2554\u255D",
  "  \u255A\u2550\u2550\u2550\u2550\u2550\u255D \u255A\u2550\u2550\u2550\u2550\u2550\u2550\u255D  \u255A\u2550\u2550\u2550\u255D    \u255A\u2550\u255D  \u255A\u2550\u255D\u255A\u2550\u255D  \u255A\u2550\u255D \u255A\u2550\u2550\u2550\u2550\u255D",
  "",
  "  Full-Stack Architect | Applied AI Specialist | Builder",
  "",
  '  Type "help" to see available commands.',
  "",
];

export default function InteractiveTerminal() {
  const [history, setHistory] = useState([{ type: "output", lines: WELCOME_LINES }]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, scrollToBottom]);

  const executeCommand = useCallback(
    (cmd) => {
      const trimmed = cmd.trim().toLowerCase();
      const newHistory = [...history, { type: "input", text: cmd }];

      if (!trimmed) {
        setHistory(newHistory);
        return;
      }

      const command = COMMANDS[trimmed];
      if (command) {
        const result = command.execute();
        if (result.type === "clear") {
          setHistory([]);
          return;
        }
        if (result.type === "table") {
          const lines = [
            "",
            "  COMMAND          DESCRIPTION",
            "  ---------------  --------------------------------------",
            ...result.data.map(
              (row) => `  ${row.command.padEnd(15)}  ${row.description}`
            ),
            "",
          ];
          newHistory.push({ type: "output", lines });
        } else {
          newHistory.push({ type: "output", lines: result.lines });
        }
      } else {
        newHistory.push({
          type: "error",
          lines: [
            `  Command not found: ${trimmed}`,
            '  Type "help" to see available commands.',
          ],
        });
      }

      setHistory(newHistory);
      setCommandHistory((prev) => [cmd, ...prev]);
      setHistoryIndex(-1);
    },
    [history]
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const matches = Object.keys(COMMANDS).filter((c) =>
        c.startsWith(input.toLowerCase())
      );
      if (matches.length === 1) {
        setInput(matches[0]);
      }
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  /* ── Shared inline styles to guarantee monospace + pre ── */
  const monoStyle = {
    fontFamily: MONO,
    whiteSpace: "pre",
    fontSize: 13,
    lineHeight: 1.65,
  };

  const promptStyle = {
    fontFamily: MONO,
    fontSize: 13,
    flexShrink: 0,
    whiteSpace: "nowrap",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="terminal-container"
      onClick={focusInput}
    >
      {/* ── Terminal Header ── */}
      <div className="terminal-header">
        <div className="terminal-dots">
          <span className="terminal-dot terminal-dot-red" />
          <span className="terminal-dot terminal-dot-yellow" />
          <span className="terminal-dot terminal-dot-green" />
        </div>
        <span className="terminal-title">visitor@devraj.com : ~/portfolio</span>
        <div style={{ width: 52 }} />
      </div>

      {/* ── Terminal Body (scrollable screen) ── */}
      <div ref={terminalRef} className="terminal-body" style={{ fontFamily: MONO }}>
        {history.map((entry, i) => {
          if (entry.type === "input") {
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", minHeight: 24, ...monoStyle }}>
                <span style={promptStyle}>
                  <span style={{ color: "#22c55e" }}>visitor</span>
                  <span style={{ color: "#666" }}>@</span>
                  <span style={{ color: "#38bdf8" }}>devraj</span>
                  <span style={{ color: "#666" }}>:~$ </span>
                </span>
                <span style={{ color: "#e2e8f0" }}>{entry.text}</span>
              </div>
            );
          }
          if (entry.type === "error") {
            return (
              <div key={i}>
                {entry.lines.map((line, j) => (
                  <div key={j} style={{ ...monoStyle, color: "#f87171" }}>
                    {line}
                  </div>
                ))}
              </div>
            );
          }
          return (
            <div key={i}>
              {entry.lines.map((line, j) => (
                <div key={j} style={{ ...monoStyle, color: "#94a3b8" }}>
                  {line || "\u00A0"}
                </div>
              ))}
            </div>
          );
        })}

        {/* ── Active Input Line ── */}
        <div style={{ display: "flex", alignItems: "center", minHeight: 24, padding: "2px 0", ...monoStyle }}>
          <span style={promptStyle}>
            <span style={{ color: "#22c55e" }}>visitor</span>
            <span style={{ color: "#666" }}>@</span>
            <span style={{ color: "#38bdf8" }}>devraj</span>
            <span style={{ color: "#666" }}>:~$ </span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              flex: 1,
              background: "none",
              border: "none",
              outline: "none",
              color: "#e2e8f0",
              fontFamily: MONO,
              fontSize: 13,
              lineHeight: "inherit",
              caretColor: "#38bdf8",
              caretShape: "block",
              padding: 0,
              margin: 0,
              minWidth: 0,
            }}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
          />
        </div>
      </div>
    </motion.div>
  );
}
