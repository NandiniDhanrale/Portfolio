"use client";

import { motion } from "framer-motion";


const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const PROJECTS = [
  {
    title: "WorkLedger",
    description: "Workforce and timesheet system in Spring Boot 3 and PostgreSQL: role-based dashboards, a strict timesheet approval state machine with pessimistic locking so two managers cannot approve the same week twice, and audit rows written in the same transaction as every sensitive action.",
    tags: ["Java 21", "Spring Boot 3", "PostgreSQL", "JPA", "JUnit 5"],
    github: "https://github.com/NandiniDhanrale/WorkLedger-",
  },
  {
    title: "RepoSage",
    description: "Agentic maintenance tool for Python repositories: tree-sitter indexing into pgvector, hybrid vector and full-text retrieval fused with reciprocal rank fusion, issue triage, and regression-test and patch generation validated in an offline Docker sandbox. Every GitHub write sits behind a human approval gate.",
    tags: ["Python", "FastAPI", "Celery", "LangGraph", "pgvector", "Docker"],
    github: "https://github.com/NandiniDhanrale/RepoSage",
  },
  {
    title: "NexFlow",
    description: "Workflow automation platform with a drag-and-drop builder: BullMQ and Redis job queue, webhook and scheduled triggers, JWT auth with refresh-token rotation, real-time execution logs over Socket.IO, and durable execution checkpoints that survive a worker crash. Experimental, not production-ready.",
    tags: ["TypeScript", "React", "Node.js", "BullMQ", "Redis", "PostgreSQL"],
    github: "https://github.com/NandiniDhanrale/NexFlow",
  },
  {
    title: "EVision Fleet Console",
    description: "Full-stack console for electric vehicle fleets: Spring Boot REST APIs for vehicles, chargers, drivers and trips, an IoT telemetry ingestion endpoint, JUnit 5 and MockMvc coverage, and a React dashboard with fleet health, low-battery alerts and the day's trip schedule.",
    tags: ["Java 21", "Spring Boot 3.5", "React 19", "PostgreSQL", "MapStruct"],
    github: "https://github.com/NandiniDhanrale/EVision-Fleet-Console",
  },
  {
    title: "PraxisAI",
    description: "RAG platform with plugin-scoped knowledge bases: text and PDF ingestion, an OpenAI-compatible embedding pipeline with a deterministic offline fallback, pgvector semantic retrieval, and a versioned REST endpoint with a generated SDK.",
    tags: ["Next.js", "TypeScript", "pgvector", "OpenAI", "Drizzle ORM"],
    github: "https://github.com/NandiniDhanrale/PraxisAI",
  },
  {
    title: "SpecVLM",
    description: "Draft-then-verify speculative decoding engine for vision-language models: a small draft model proposes tokens that a larger target model verifies in a single pass, with a paged KV cache, FastAPI serving and a Next.js playground.",
    tags: ["Python", "PyTorch", "FastAPI", "Next.js"],
    github: "https://github.com/NandiniDhanrale/SpecVLM",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

export default function Projects() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-2xl mx-auto px-6 py-6"
    >
      <h2 className="text-lg font-display font-semibold text-foreground mb-4">
        Projects
      </h2>
      <div className="space-y-4">
        {PROJECTS.map((project) => (
          <motion.div
            key={project.title}
            variants={item}
            className="glass-card rounded-xl p-5 group hover:border-accent-blue/40 transition-colors duration-300"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display font-semibold text-foreground text-sm">
                {project.title}
              </h3>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent-blue transition-colors flex-shrink-0"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
            <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[11px] rounded-md bg-white/5 text-muted-foreground font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
