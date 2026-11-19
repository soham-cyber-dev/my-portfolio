"use client";

import React from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { ArrowUpRight } from "lucide-react";

// ─────────────────────────────────────────────────────────────
// 01 — HELP OUTPUT
// ─────────────────────────────────────────────────────────────
export function HelpOutput() {
  const commands = [
    { cmd: "about", desc: "Profile, engineering background & education" },
    { cmd: "projects", desc: "Production software architectures & source code" },
    { cmd: "clients", desc: "Commercial deliverables & live client websites" },
    { cmd: "skills", desc: "Full-stack stack, distributed APIs & DevOps" },
    { cmd: "experience", desc: "Leadership roles & software engineering history" },
    { cmd: "education", desc: "Academic degrees & university credentials" },
    { cmd: "contact", desc: "Email, GitHub, LinkedIn & communication links" },
    { cmd: "whoami", desc: "Display current user and terminal session identity" },
    { cmd: "history", desc: "Display list of commands entered in this session" },
    { cmd: "game", desc: "Launch analog frequency calibration mini-game" },
    { cmd: "clear", desc: "Clear the terminal screen buffer" },
    { cmd: "exit", desc: "Terminate session and return to Creative Mode" },
  ];

  return (
    <div className="my-2 font-mono text-xs text-[#86EFAC] space-y-2">
      <div className="text-[#00FF66] font-bold tracking-wider text-[11px] uppercase pb-1 border-b border-[#14532D]/70">
        AVAILABLE DIRECTIVES
      </div>

      <div className="space-y-1 pt-1">
        <div className="grid grid-cols-12 gap-2 text-[10px] text-[#4ADE80]/70 uppercase tracking-wider font-semibold pb-1">
          <span className="col-span-4 sm:col-span-3">COMMAND</span>
          <span className="col-span-8 sm:col-span-9">DESCRIPTION</span>
        </div>

        {commands.map((c) => (
          <div key={c.cmd} className="grid grid-cols-12 gap-2 text-xs py-0.5">
            <span className="col-span-4 sm:col-span-3 text-[#00FF66] font-bold">
              {c.cmd}
            </span>
            <span className="col-span-8 sm:col-span-9 text-[#86EFAC] font-light">
              {c.desc}
            </span>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-[#4ADE80]/60 pt-1">
        Type any command above and press [Enter]. Use [Tab] for auto-completion.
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
    <div className="my-2.5 font-mono text-xs text-[#86EFAC] space-y-3 max-w-2xl">
      <div className="text-[#00FF66] font-bold tracking-wider text-[11px] uppercase pb-1 border-b border-[#14532D]/70">
        OPERATOR IDENTIFICATION // BIO &amp; PROFILE
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 rounded bg-[#061208]/80 border border-[#14532D]">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden border-2 border-[#00FF66] shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.25)] bg-black">
          <img
            src={identity.portrait}
            alt={identity.operator}
            className="w-full h-full object-cover object-top contrast-110"
          />
        </div>

        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-[#E6F9EC] font-bold text-sm tracking-wide">
              {identity.operator}
            </span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#0A2612] text-[#00FF66] border border-[#166534] uppercase font-bold">
              ONLINE
            </span>
          </div>
          <p className="text-[#00FF66]">{identity.title}</p>
          <p className="text-[#4ADE80]/80 text-[11px]">
            {identity.location} · {identity.coordinates}
          </p>
        </div>
      </div>

      <div className="space-y-1.5 pl-1 text-xs">
        <div className="grid grid-cols-12 gap-2">
          <span className="col-span-3 sm:col-span-2 text-[#4ADE80] font-semibold">EDUCATION:</span>
          <span className="col-span-9 sm:col-span-10 text-[#E6F9EC]">
            {identity.education.degree} ({identity.education.gradYear}) · {identity.education.institution}
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2">
          <span className="col-span-3 sm:col-span-2 text-[#4ADE80] font-semibold">LEADERSHIP:</span>
          <span className="col-span-9 sm:col-span-10 text-[#E6F9EC]">
            {identity.leadership.role} @ {identity.leadership.organization}
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2">
          <span className="col-span-3 sm:col-span-2 text-[#4ADE80] font-semibold">BIOGRAPHY:</span>
          <span className="col-span-9 sm:col-span-10 text-[#86EFAC] font-light leading-relaxed">
            {identity.bio}
          </span>
        </div>

        <div className="grid grid-cols-12 gap-2 pt-1">
          <span className="col-span-3 sm:col-span-2 text-[#4ADE80] font-semibold">MANIFESTO:</span>
          <span className="col-span-9 sm:col-span-10 text-[#00FF66] italic leading-relaxed">
            &ldquo;{identity.philosophy}&rdquo;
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
    <div className="my-2.5 font-mono text-xs text-[#86EFAC] space-y-3.5 max-w-2xl">
      <div className="text-[#00FF66] font-bold tracking-wider text-[11px] uppercase pb-1 border-b border-[#14532D]/70 flex items-center justify-between">
        <span>FEATURED REPOSITORIES &amp; ARCHITECTURES ({projects.length})</span>
        <span className="text-[10px] text-[#4ADE80]/70">STATUS: PRODUCTION</span>
      </div>

      <div className="space-y-4">
        {projects.map((proj) => (
          <div key={proj.id} className="p-3 rounded bg-[#061208]/70 border border-[#14532D] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[#00FF66] font-bold">{`[${proj.code}]`}</span>
                <span className="text-[#E6F9EC] font-bold uppercase tracking-wide">
                  {proj.title}
                </span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#0A2612] text-[#4ADE80] border border-[#166534]">
                  {proj.category}
                </span>
              </div>

              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#00FF66] hover:text-[#E6F9EC] text-[11px] font-semibold hover:underline"
              >
                <span>source</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            <p className="text-[#86EFAC] text-xs font-light leading-relaxed pl-1">
              {proj.description}
            </p>

            <div className="text-[11px] text-[#4ADE80]/80 pl-1">
              <span className="text-[#00FF66] font-semibold">Stack: </span>
              {proj.tags.join(" · ")}
            </div>

            <div className="text-[10px] text-[#4ADE80]/60 pl-1 truncate">
              <span className="text-[#4ADE80]/70">URL: </span>
              {proj.github}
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
    <div className="my-2.5 font-mono text-xs text-[#86EFAC] space-y-3.5 max-w-2xl">
      <div className="text-[#00FF66] font-bold tracking-wider text-[11px] uppercase pb-1 border-b border-[#14532D]/70 flex items-center justify-between">
        <span>COMMERCIAL CLIENT DEPLOYMENTS ({clients.length})</span>
        <span className="text-[10px] text-[#4ADE80]/70">DELIVERED</span>
      </div>

      <div className="space-y-3.5">
        {clients.map((c) => (
          <div
            key={c.id}
            className="p-3 rounded bg-[#061208]/70 border border-[#14532D] flex flex-col sm:flex-row items-start gap-3.5"
          >
            <div className="w-11 h-11 rounded border border-[#166534] bg-black p-1.5 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(0,255,102,0.1)]">
              <img
                src={c.image}
                alt={c.title}
                className="max-h-full max-w-full object-contain filter brightness-110"
              />
            </div>

            <div className="space-y-1.5 flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#00FF66] font-bold">{`[${c.number}]`}</span>
                  <span className="text-[#E6F9EC] font-bold uppercase tracking-wide">
                    {c.title}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#0A2612] text-[#4ADE80] border border-[#166534]">
                    {c.category}
                  </span>
                </div>

                <a
                  href={c.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#00FF66] hover:text-[#E6F9EC] text-[11px] font-semibold hover:underline"
                >
                  <span>{c.website}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <p className="text-[#86EFAC] text-xs font-light leading-relaxed">
                {c.description}
              </p>

              <div className="text-[10px] text-[#4ADE80]/80">
                <span className="text-[#00FF66] font-semibold">Deliverables: </span>
                {c.deliverables.join(" · ")}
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
    <div className="my-2.5 font-mono text-xs text-[#86EFAC] space-y-3 max-w-2xl">
      <div className="text-[#00FF66] font-bold tracking-wider text-[11px] uppercase pb-1 border-b border-[#14532D]/70">
        CORE ENGINEERING STACK &amp; TECHNICAL COMPETENCIES
      </div>

      <div className="space-y-2.5 pt-1">
        {skills.map((s) => (
          <div key={s.domain} className="p-2.5 rounded bg-[#061208]/70 border border-[#14532D] space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[#E6F9EC] font-bold tracking-wide text-[11px]">
                {s.domain}
              </span>
              <span className="text-[10px] text-[#00FF66] font-mono">
                [{s.code}]
              </span>
            </div>
            <p className="text-xs text-[#86EFAC] font-light">
              {s.items.join(" · ")}
            </p>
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
    <div className="my-2.5 font-mono text-xs text-[#86EFAC] space-y-3 max-w-2xl">
      <div className="text-[#00FF66] font-bold tracking-wider text-[11px] uppercase pb-1 border-b border-[#14532D]/70">
        ENGINEERING EXPERIENCE &amp; COMMUNITY WORK
      </div>

      <div className="space-y-3 pt-1">
        <div className="p-3 rounded bg-[#061208]/70 border border-[#14532D] space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[#E6F9EC] font-bold">Tech Lead</span>
              <span className="text-[#4ADE80]">@ Google Developer Groups, UEM Kolkata</span>
            </div>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#0A2612] text-[#00FF66] border border-[#166534]">
              ACTIVE
            </span>
          </div>
          <p className="text-[#86EFAC] text-xs font-light leading-relaxed pt-0.5">
            Organizing developer summits, leading full-stack architecture workshops, and mentoring students in modern software engineering.
          </p>
        </div>

        <div className="p-3 rounded bg-[#061208]/70 border border-[#14532D] space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[#E6F9EC] font-bold">Full-Stack Software Architecture</span>
              <span className="text-[#4ADE80]">Independent Engineering</span>
            </div>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#0A2612] text-[#00FF66] border border-[#166534]">
              PRODUCTION
            </span>
          </div>
          <p className="text-[#86EFAC] text-xs font-light leading-relaxed pt-0.5">
            Architected and engineered custom digital agency platforms, high-throughput AI outreach pipelines, and zero-downtime website infrastructure for commercial clients.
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
    { label: "EMAIL", val: contact.email, href: `mailto:${contact.email}` },
    { label: "GITHUB", val: contact.github, href: contact.github },
    { label: "LINKEDIN", val: contact.linkedin, href: contact.linkedin },
    { label: "INSTAGRAM", val: "@_its_soham_", href: contact.instagram },
  ];

  return (
    <div className="my-2.5 font-mono text-xs text-[#86EFAC] space-y-2.5 max-w-xl">
      <div className="text-[#00FF66] font-bold tracking-wider text-[11px] uppercase pb-1 border-b border-[#14532D]/70">
        COMMUNICATION PROTOCOLS &amp; COORDINATES
      </div>

      <div className="p-3 rounded bg-[#061208]/70 border border-[#14532D] space-y-2">
        <div className="grid grid-cols-12 gap-2 text-[10px] text-[#4ADE80]/70 uppercase font-semibold pb-1 border-b border-[#14532D]/40">
          <span className="col-span-3">PROTOCOL</span>
          <span className="col-span-9">ENDPOINT / LINK</span>
        </div>

        {links.map((link) => (
          <div key={link.label} className="grid grid-cols-12 gap-2 items-center text-xs">
            <span className="col-span-3 text-[#00FF66] font-bold">{link.label}</span>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-9 text-[#E6F9EC] hover:text-[#00FF66] hover:underline truncate inline-flex items-center gap-1"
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
