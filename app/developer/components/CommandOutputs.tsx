"use client";

import React from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { ArrowUpRight } from "lucide-react";

// ─────────────────────────────────────────────────────────────
// 01 — HELP OUTPUT
// ─────────────────────────────────────────────────────────────
export function HelpOutput() {
  const commands = [
    { cmd: "about", desc: "profile, engineering background & education" },
    { cmd: "projects", desc: "featured software platforms & source code" },
    { cmd: "clients", desc: "commercial deliverables & deployed client work" },
    { cmd: "skills", desc: "languages, frameworks, databases & tools" },
    { cmd: "experience", desc: "work log & community leadership" },
    { cmd: "education", desc: "academic degree & credentials" },
    { cmd: "contact", desc: "email, github, linkedin & social channels" },
    { cmd: "whoami", desc: "display current session user identity" },
    { cmd: "game", desc: "signal lock frequency calibration mini-game" },
    { cmd: "clear", desc: "clear terminal output buffer" },
    { cmd: "exit", desc: "return to creative mode" },
  ];

  return (
    <div className="my-2 font-mono text-xs text-[#86efac] space-y-1">
      <p className="text-[#00ff66] font-semibold mb-1.5">available commands:</p>
      {commands.map((c) => (
        <div key={c.cmd} className="flex gap-4">
          <span className="w-24 text-[#00ff66] shrink-0 font-medium">{c.cmd}</span>
          <span className="text-[#86efac]/80">{c.desc}</span>
        </div>
      ))}
      <p className="text-[#4ade80]/60 text-[11px] pt-1.5">
        type a command and press enter · use [tab] for autocomplete
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 02 — IDENTITY / ABOUT OUTPUT
// ─────────────────────────────────────────────────────────────
export function IdentityOutput() {
  const { identity } = PORTFOLIO_DATA;

  return (
    <div className="my-2.5 font-mono text-xs text-[#86efac] space-y-3 max-w-2xl">
      <div className="flex items-start gap-4 pt-1">
        <div className="w-16 h-16 rounded overflow-hidden border border-[#00ff66]/40 shrink-0 bg-black">
          <img
            src={identity.portrait}
            alt={identity.operator}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="space-y-0.5">
          <p className="text-[#00ff66] font-bold text-sm tracking-wide">
            {identity.operator}
          </p>
          <p className="text-[#e2fbe8] text-xs">{identity.title}</p>
          <p className="text-[#86efac]/70 text-[11px]">
            {identity.location} · {identity.coordinates}
          </p>
        </div>
      </div>

      <div className="space-y-1.5 pt-1 text-xs">
        <div>
          <span className="text-[#00ff66] font-medium">education:  </span>
          <span className="text-[#e2fbe8]">
            {identity.education.degree} ({identity.education.gradYear}) · {identity.education.institution}
          </span>
        </div>

        <div>
          <span className="text-[#00ff66] font-medium">leadership: </span>
          <span className="text-[#e2fbe8]">
            {identity.leadership.role} @ {identity.leadership.organization}
          </span>
        </div>

        <div className="pt-1">
          <span className="text-[#00ff66] font-medium block mb-0.5">bio:</span>
          <p className="text-[#86efac]/90 leading-relaxed font-light pl-2 border-l border-[#00ff66]/30">
            {identity.bio}
          </p>
        </div>

        <div className="pt-1">
          <span className="text-[#00ff66] font-medium block mb-0.5">philosophy:</span>
          <p className="text-[#e2fbe8] italic leading-relaxed pl-2 border-l border-[#00ff66]/30">
            &ldquo;{identity.philosophy}&rdquo;
          </p>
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
    <div className="my-2.5 font-mono text-xs text-[#86efac] space-y-3.5 max-w-2xl">
      <p className="text-[#00ff66] font-semibold">featured projects:</p>

      <div className="space-y-3 pl-1">
        {projects.map((proj, i) => (
          <div key={proj.id} className="space-y-0.5">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-[#00ff66] font-semibold">[{`0${i + 1}`}]</span>
              <span className="text-[#e2fbe8] font-bold">{proj.title}</span>
              <span className="text-[#4ade80]/70 text-[11px]">({proj.category})</span>
            </div>

            <p className="text-[#86efac]/90 font-light pl-6">
              {proj.description}
            </p>

            <div className="text-[11px] text-[#4ade80]/80 pl-6">
              <span className="text-[#00ff66]">stack:  </span> {proj.tags.join(" · ")}
            </div>

            <div className="pl-6 pt-0.5">
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#00ff66] hover:text-[#e2fbe8] hover:underline text-[11px]"
              >
                <span>{proj.github}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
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
    <div className="my-2.5 font-mono text-xs text-[#86efac] space-y-3 max-w-2xl">
      <p className="text-[#00ff66] font-semibold">client work:</p>

      <div className="space-y-3 pl-1">
        {clients.map((c) => (
          <div key={c.id} className="flex items-start gap-3">
            <div className="w-9 h-9 rounded border border-[#00ff66]/30 bg-black p-1 flex items-center justify-center shrink-0 mt-0.5">
              <img
                src={c.image}
                alt={c.title}
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain filter brightness-110"
              />
            </div>

            <div className="space-y-0.5 flex-1 min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-[#00ff66] font-semibold">[{c.number}]</span>
                <span className="text-[#e2fbe8] font-bold">{c.title}</span>
                <span className="text-[#4ade80]/70 text-[11px]">({c.category})</span>
              </div>

              <p className="text-[#86efac]/90 font-light">
                {c.description}
              </p>

              <div>
                <a
                  href={c.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#00ff66] hover:text-[#e2fbe8] hover:underline text-[11px]"
                >
                  <span>{c.website}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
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
    <div className="my-2.5 font-mono text-xs text-[#86efac] space-y-2 max-w-2xl">
      <p className="text-[#00ff66] font-semibold">technical stack:</p>

      <div className="space-y-2 pl-1">
        {skills.map((s) => (
          <div key={s.domain} className="space-y-0.5">
            <span className="text-[#00ff66] font-medium block">{s.domain}:</span>
            <p className="text-[#e2fbe8] pl-3">{s.items.join(" · ")}</p>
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
    <div className="my-2.5 font-mono text-xs text-[#86efac] space-y-2.5 max-w-2xl">
      <p className="text-[#00ff66] font-semibold">experience:</p>

      <div className="space-y-2.5 pl-1">
        <div className="space-y-0.5">
          <div className="flex items-baseline gap-2">
            <span className="text-[#e2fbe8] font-bold">Tech Lead</span>
            <span className="text-[#86efac]/80">@ Google Developer Groups, UEM Kolkata</span>
            <span className="text-[#00ff66] text-[10px] ml-auto">[Active]</span>
          </div>
          <p className="text-[#86efac]/80 font-light pl-2">
            Organizing developer summits, conducting technical workshops, and mentoring students in full-stack architecture.
          </p>
        </div>

        <div className="space-y-0.5">
          <div className="flex items-baseline gap-2">
            <span className="text-[#e2fbe8] font-bold">Full-Stack Software Architecture</span>
            <span className="text-[#00ff66] text-[10px] ml-auto">[Production]</span>
          </div>
          <p className="text-[#86efac]/80 font-light pl-2">
            Architected and engineered custom digital agency platforms, AI outreach pipelines, and high-reliability web infrastructure.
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
    { label: "email", val: contact.email, href: `mailto:${contact.email}` },
    { label: "github", val: contact.github, href: contact.github },
    { label: "linkedin", val: contact.linkedin, href: contact.linkedin },
    { label: "instagram", val: "https://www.instagram.com/_its_soham_", href: contact.instagram },
  ];

  return (
    <div className="my-2.5 font-mono text-xs text-[#86efac] space-y-1.5 max-w-xl">
      <p className="text-[#00ff66] font-semibold">contact coordinates:</p>

      <div className="space-y-1 pl-1">
        {links.map((link) => (
          <div key={link.label} className="flex gap-4">
            <span className="w-20 text-[#00ff66] shrink-0 font-medium">{link.label}:</span>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e2fbe8] hover:text-[#00ff66] hover:underline truncate inline-flex items-center gap-1"
            >
              <span className="truncate">{link.val}</span>
              <ArrowUpRight className="w-3 h-3 shrink-0" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
