"use client";

import React from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { ArrowUpRight, Mail, ExternalLink } from "lucide-react";

interface OutputProps {
  onRunCommand?: (cmd: string) => void;
}

function GithubIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 01 — HELP OUTPUT
// ─────────────────────────────────────────────────────────────
export function HelpOutput({ onRunCommand }: OutputProps) {
  const commands = [
    { cmd: "about", desc: "Profile, engineering background & education" },
    { cmd: "projects", desc: "Production platforms & source repositories" },
    { cmd: "clients", desc: "Commercial deliverables & client websites" },
    { cmd: "skills", desc: "Full-stack stack, databases & DevOps tools" },
    { cmd: "experience", desc: "Leadership roles & engineering history" },
    { cmd: "contact", desc: "Email, GitHub, LinkedIn & channels" },
    { cmd: "game", desc: "Analog signal frequency calibration mini-game" },
    { cmd: "clear", desc: "Clear current terminal buffer" },
    { cmd: "exit", desc: "Switch back to Creative Mode" },
  ];

  return (
    <div className="my-2.5 font-mono text-xs">
      <div className="text-[11px] text-[#A79FB8] uppercase tracking-wider font-semibold mb-2.5 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
        <span>Available Directives</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl">
        {commands.map((c) => (
          <button
            key={c.cmd}
            type="button"
            onClick={() => onRunCommand?.(c.cmd)}
            className="flex items-start gap-2.5 p-2 rounded-lg bg-[#140D26]/70 border border-[#2B1E45] hover:border-[#A855F7]/60 hover:bg-[#1A1133] transition-all duration-150 text-left group cursor-pointer"
          >
            <span className="px-1.5 py-0.5 rounded bg-[#21143D] border border-[#3A2663] text-[#C084FC] group-hover:text-[#EDE9FE] font-bold text-[11px] shrink-0">
              {c.cmd}
            </span>
            <span className="text-[#988EA8] text-[11px] leading-tight pt-0.5 group-hover:text-[#EDE9FE] transition-colors">
              {c.desc}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 02 — IDENTITY / ABOUT OUTPUT
// ─────────────────────────────────────────────────────────────
export function IdentityOutput() {
  const { identity } = PORTFOLIO_DATA;

  return (
    <div className="my-3 font-mono text-xs max-w-2xl space-y-3.5">
      {/* Profile Card */}
      <div className="p-4 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 backdrop-blur-sm space-y-3.5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden border border-[#A855F7]/50 bg-[#120D1D] shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.15)] ring-1 ring-white/5">
            <img
              src={identity.portrait}
              alt={identity.operator}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-sm tracking-wide">
                {identity.operator}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#22153F] text-[#C084FC] border border-[#3D2769]">
                Developer
              </span>
            </div>
            <p className="text-[#C084FC] text-xs font-medium">{identity.title}</p>
            <p className="text-[#8F85A2] text-[11px]">
              {identity.location} · {identity.education.degree} ({identity.education.gradYear})
            </p>
          </div>
        </div>

        <p className="text-[#D6D0E4] text-xs leading-relaxed font-light">
          {identity.bio}
        </p>

        <div className="p-3 rounded-lg bg-[#0E091C] border-l-2 border-[#A855F7] text-[#EDE9FE] text-xs italic">
          &ldquo;{identity.philosophy}&rdquo;
        </div>

        <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
          <span className="px-2.5 py-1 rounded-md bg-[#1B1133] border border-[#312052] text-[#A79FB8]">
            <span className="text-[#A855F7] font-semibold">Leadership:</span> {identity.leadership.role} @ {identity.leadership.organization}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#1B1133] border border-[#312052] text-[#A79FB8]">
            <span className="text-[#A855F7] font-semibold">Status:</span> {identity.education.status}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 03 — PROJECTS OUTPUT
// ─────────────────────────────────────────────────────────────
export function ProjectsOutput() {
  const { projects } = PORTFOLIO_DATA;

  return (
    <div className="my-3 font-mono text-xs max-w-2xl space-y-3">
      <div className="text-[11px] text-[#A79FB8] uppercase tracking-wider font-semibold flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
        <span>Featured Architectures ({projects.length})</span>
      </div>

      <div className="space-y-2.5">
        {projects.map((proj, i) => (
          <div
            key={proj.id}
            className="p-3.5 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 hover:border-[#A855F7]/40 transition-colors space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[#A855F7] font-bold text-xs">{`0${i + 1}`}</span>
                <span className="text-white font-bold tracking-wide">{proj.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#21143D] text-[#C084FC] border border-[#3A2663]">
                  {proj.category}
                </span>
              </div>

              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1D1236] border border-[#352357] text-[#C084FC] hover:text-[#EDE9FE] hover:border-[#A855F7] text-[11px] transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Repository</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            <p className="text-[#C5BFD6] text-xs font-light leading-relaxed">
              {proj.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {proj.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[10px] bg-[#100A1F] text-[#A79FB8] border border-[#291B42]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 04 — CLIENTS OUTPUT
// ─────────────────────────────────────────────────────────────
export function ClientsOutput() {
  const { clients } = PORTFOLIO_DATA;

  return (
    <div className="my-3 font-mono text-xs max-w-2xl space-y-3">
      <div className="text-[11px] text-[#A79FB8] uppercase tracking-wider font-semibold flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
        <span>Deployed Client Work ({clients.length})</span>
      </div>

      <div className="space-y-2.5">
        {clients.map((c) => (
          <div
            key={c.id}
            className="p-3.5 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 hover:border-[#A855F7]/40 transition-colors flex flex-col sm:flex-row items-start gap-3.5"
          >
            <div className="w-12 h-12 rounded-xl border border-[#2E204A] bg-[#100B1E] p-2 flex items-center justify-center shrink-0 shadow-sm">
              <img
                src={c.image}
                alt={c.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#A855F7] font-bold text-xs">{c.number}</span>
                  <span className="text-white font-bold tracking-wide">{c.title}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#21143D] text-[#C084FC] border border-[#3A2663]">
                    {c.category}
                  </span>
                </div>

                <a
                  href={c.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#A78BFA] hover:text-[#EDE9FE] text-[11px] transition-colors"
                >
                  <span>{c.website}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <p className="text-[#C5BFD6] text-xs font-light leading-relaxed">
                {c.description}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {c.deliverables.slice(0, 3).map((d) => (
                  <span
                    key={d}
                    className="px-2 py-0.5 rounded text-[10px] bg-[#100A1F] text-[#8F85A2] border border-[#261A3D]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 05 — SKILLS OUTPUT
// ─────────────────────────────────────────────────────────────
export function SkillsOutput() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <div className="my-3 font-mono text-xs max-w-2xl space-y-3">
      <div className="text-[11px] text-[#A79FB8] uppercase tracking-wider font-semibold flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
        <span>Technical Competencies</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {skills.map((s) => (
          <div
            key={s.domain}
            className="p-3.5 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 space-y-2"
          >
            <div className="flex items-center justify-between pb-1.5 border-b border-[#24173B]">
              <span className="text-white font-bold text-[11px] tracking-wide">
                {s.domain}
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#20143B] text-[#C084FC] border border-[#382463]">
                {s.code}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {s.items.map((item) => (
                <span
                  key={item}
                  className="px-2 py-0.5 rounded text-[11px] bg-[#100A1F] text-[#D6D0E4] border border-[#281A40]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 06 — EXPERIENCE OUTPUT
// ─────────────────────────────────────────────────────────────
export function ExperienceOutput() {
  return (
    <div className="my-3 font-mono text-xs max-w-2xl space-y-3">
      <div className="text-[11px] text-[#A79FB8] uppercase tracking-wider font-semibold flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
        <span>Experience & Community Leadership</span>
      </div>

      <div className="space-y-2.5">
        <div className="p-3.5 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">Tech Lead</span>
              <span className="text-[#988EA8]">@ Google Developer Groups, UEM Kolkata</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1C2C24] text-[#34D399] border border-[#1E4D3A]">
              Active
            </span>
          </div>
          <p className="text-[#C5BFD6] text-xs font-light leading-relaxed">
            Organizing developer summits, leading full-stack architecture workshops, and mentoring students in modern software engineering.
          </p>
        </div>

        <div className="p-3.5 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">Full-Stack Software Architecture</span>
              <span className="text-[#988EA8]">Independent Engineering</span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#24173F] text-[#C084FC] border border-[#3E256C]">
              Production
            </span>
          </div>
          <p className="text-[#C5BFD6] text-xs font-light leading-relaxed">
            Architected and engineered custom digital platforms, high-throughput AI outreach pipelines, and zero-downtime website infrastructure for clients.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 07 — CONTACT OUTPUT
// ─────────────────────────────────────────────────────────────
export function ContactOutput() {
  const { contact } = PORTFOLIO_DATA;

  const links = [
    {
      label: "Email",
      val: contact.email,
      href: `mailto:${contact.email}`,
      icon: <Mail className="w-3.5 h-3.5 text-[#C084FC]" />,
    },
    {
      label: "GitHub",
      val: "github.com/soham-cyber-dev",
      href: contact.github,
      icon: <GithubIcon className="w-3.5 h-3.5 text-[#C084FC]" />,
    },
    {
      label: "LinkedIn",
      val: "linkedin.com/in/soham-bhuniya-cyber-dev",
      href: contact.linkedin,
      icon: <LinkedinIcon className="w-3.5 h-3.5 text-[#C084FC]" />,
    },
    {
      label: "Instagram",
      val: "@_its_soham_",
      href: contact.instagram,
      icon: <InstagramIcon className="w-3.5 h-3.5 text-[#C084FC]" />,
    },
  ];

  return (
    <div className="my-3 font-mono text-xs max-w-xl space-y-3">
      <div className="text-[11px] text-[#A79FB8] uppercase tracking-wider font-semibold flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
        <span>Communication Channels</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 hover:border-[#A855F7]/60 hover:bg-[#1A1133] transition-all group"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="p-1.5 rounded-lg bg-[#20143B] border border-[#382463] shrink-0">
                {link.icon}
              </span>
              <div className="min-w-0">
                <span className="text-[10px] text-[#8F85A2] block uppercase">{link.label}</span>
                <span className="text-white text-xs truncate block group-hover:text-[#EDE9FE]">
                  {link.val}
                </span>
              </div>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#8F85A2] group-hover:text-[#EDE9FE] shrink-0 ml-2 transition-colors" />
          </a>
        ))}
      </div>
    </div>
  );
}
