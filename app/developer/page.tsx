"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  HelpOutput,
  IdentityOutput,
  ProjectsOutput,
  ClientsOutput,
  SkillsOutput,
  ExperienceOutput,
  ContactOutput,
} from "./components/CommandOutputs";
import SignalLockGame from "./components/SignalLockGame";
import { PORTFOLIO_DATA } from "./data/portfolioData";
import { sound } from "./utils/audio";
import {
  ArrowLeft,
  CornerDownLeft,
  Terminal,
  Volume2,
  VolumeX,
} from "lucide-react";

interface TerminalEntry {
  id: string;
  type: "command" | "response" | "system" | "error";
  command?: string;
  content: React.ReactNode;
}

const AVAILABLE_COMMANDS = [
  "help",
  "about",
  "identity",
  "projects",
  "clients",
  "skills",
  "experience",
  "work",
  "education",
  "contact",
  "github",
  "linkedin",
  "email",
  "game",
  "clear",
  "history",
  "exit",
  "whoami",
];

export default function DeveloperPage() {
  const router = useRouter();
  const [gameActive, setGameActive] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const terminalBottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const executeRef = useRef<(cmd: string) => void>(() => {});

  // Initial welcome message directly in initial state
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    {
      id: "sys-welcome",
      type: "system",
      content: (
        <div className="p-3 rounded bg-[#040D06]/90 border border-[#14532D] space-y-1.5 text-xs font-mono text-[#86EFAC]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-[#14532D]/60">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF66] shadow-[0_0_8px_rgba(0,255,102,0.8)] animate-pulse" />
              <span className="text-[#00FF66] font-bold tracking-wider text-xs">
                SB-87 WORKSTATION // POSIX TERMINAL EMULATOR
              </span>
            </div>
            <span className="text-[10px] text-[#4ADE80]/80">
              BUILD 2026.04 // TTY1
            </span>
          </div>
          <p className="text-[#D1FAE5] text-[11px] leading-relaxed pt-0.5">
            Operator: Soham Bhuniya [Kolkata, IN] · Full-Stack Software Engineer &amp; CSE Student.
          </p>
          <p className="text-[#4ADE80] text-[11px]">
            Type <span className="text-[#00FF66] font-bold">&quot;help&quot;</span> to list all available directives, or <span className="text-[#00FF66] font-bold">&quot;projects&quot;</span> to inspect deployed architectures.
          </p>
        </div>
      ),
    },
  ]);

  // Play subtle boot sound on mount
  useEffect(() => {
    sound.playBootTone();
  }, []);

  const toggleSound = () => {
    const nextState = !soundEnabled;
    sound.enabled = nextState;
    setSoundEnabled(nextState);
  };

  // Auto-scroll terminal output
  const scrollToBottom = useCallback(() => {
    terminalBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Command Execution Handler
  const handleExecuteCommand = useCallback(
    (cmdRaw: string) => {
      const trimmed = cmdRaw.trim();
      if (!trimmed) return;

      const [command] = trimmed.toLowerCase().split(/\s+/);

      // Play audio click feedback
      sound.playKeyClick();

      // Add to command history
      setHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);

      // Echo User Command
      const commandEntry: TerminalEntry = {
        id: `cmd-${Date.now()}`,
        type: "command",
        command: trimmed,
        content: null,
      };

      let responseContent: React.ReactNode = null;
      let responseType: TerminalEntry["type"] = "response";

      switch (command) {
        case "help":
          responseContent = <HelpOutput />;
          break;

        case "about":
        case "identity":
          responseContent = <IdentityOutput />;
          break;

        case "projects":
          responseContent = <ProjectsOutput />;
          break;

        case "clients":
          responseContent = <ClientsOutput />;
          break;

        case "skills":
          responseContent = <SkillsOutput />;
          break;

        case "experience":
        case "work":
          responseContent = <ExperienceOutput />;
          break;

        case "education":
          responseContent = (
            <div className="my-2 p-3 rounded bg-[#061208]/80 border border-[#14532D] space-y-1 text-xs font-mono text-[#86EFAC] max-w-xl">
              <div className="flex items-center justify-between pb-1 border-b border-[#14532D]/50">
                <span className="text-[#E6F9EC] font-bold">{PORTFOLIO_DATA.identity.education.degree}</span>
                <span className="text-[10px] text-[#00FF66] font-bold">
                  {PORTFOLIO_DATA.identity.education.gradYear}
                </span>
              </div>
              <p className="text-[#00FF66] pt-0.5">{PORTFOLIO_DATA.identity.education.institution}</p>
              <p className="text-[#4ADE80]/80 text-[11px]">
                Status: {PORTFOLIO_DATA.identity.education.status}
              </p>
            </div>
          );
          break;

        case "contact":
          responseContent = <ContactOutput />;
          break;

        case "github":
          window.open(PORTFOLIO_DATA.contact.github, "_blank", "noopener,noreferrer");
          responseContent = (
            <div className="text-xs text-[#00FF66] my-1 p-2 rounded bg-[#061208] border border-[#14532D]">
              Opening external link: {PORTFOLIO_DATA.contact.github}
            </div>
          );
          break;

        case "linkedin":
          window.open(PORTFOLIO_DATA.contact.linkedin, "_blank", "noopener,noreferrer");
          responseContent = (
            <div className="text-xs text-[#00FF66] my-1 p-2 rounded bg-[#061208] border border-[#14532D]">
              Opening external link: {PORTFOLIO_DATA.contact.linkedin}
            </div>
          );
          break;

        case "email":
          window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}`;
          responseContent = (
            <div className="text-xs text-[#00FF66] my-1 p-2 rounded bg-[#061208] border border-[#14532D]">
              Spawning mail client for: {PORTFOLIO_DATA.contact.email}
            </div>
          );
          break;

        case "game":
          setGameActive(true);
          return;

        case "clear":
          setEntries([]);
          setInputVal("");
          return;

        case "history":
          responseContent = (
            <div className="my-2 p-3 rounded bg-[#061208]/80 border border-[#14532D] space-y-1 text-xs font-mono text-[#86EFAC] max-w-xl">
              <span className="text-[10px] text-[#00FF66] uppercase tracking-wider font-bold block mb-1">
                SESSION COMMAND BUFFER ({history.length})
              </span>
              {history.length > 0 ? (
                history.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span className="text-[#00FF66] font-semibold text-[11px] w-7">
                      {String(i + 1).padStart(2, "0")}.
                    </span>
                    <span className="text-[#E6F9EC]">{h}</span>
                  </div>
                ))
              ) : (
                <p className="text-[#4ADE80]/70">Buffer empty.</p>
              )}
            </div>
          );
          break;

        case "exit":
          responseContent = (
            <div className="text-xs text-[#00FF66] my-1">
              Terminating developer session... returning to Creative Mode.
            </div>
          );
          setTimeout(() => {
            router.push("/");
          }, 350);
          break;

        case "whoami":
          responseContent = (
            <div className="text-xs text-[#00FF66] my-1 p-2 rounded bg-[#061208] border border-[#14532D]">
              guest@soham-workstation // auth: PUBLIC // operator: {PORTFOLIO_DATA.identity.operator}
            </div>
          );
          break;

        default:
          responseType = "error";
          sound.playError();
          responseContent = (
            <div className="text-xs text-[#EF4444] p-2 rounded bg-[#180808] border border-[#501A1A] space-y-0.5">
              <p className="font-semibold">command not found: {command}</p>
              <p className="text-[#FCA5A5] text-[11px]">
                Type &quot;help&quot; for a list of available directives.
              </p>
            </div>
          );
          break;
      }

      setEntries((prev) => [
        ...prev,
        commandEntry,
        {
          id: `res-${Date.now()}`,
          type: responseType,
          content: responseContent,
        },
      ]);

      setInputVal("");
      setTimeout(scrollToBottom, 50);
    },
    [history, router, scrollToBottom]
  );

  useEffect(() => {
    executeRef.current = handleExecuteCommand;
  }, [handleExecuteCommand]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleExecuteCommand(inputVal);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx < history.length) {
        setHistoryIndex(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const current = inputVal.trim().toLowerCase();
      if (!current) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(current));
      if (match) {
        setInputVal(match);
      }
    }
  };

  const focusInput = () => {
    if (!gameActive) {
      inputRef.current?.focus();
    }
  };

  return (
    <main
      onClick={focusInput}
      className="relative min-h-screen w-full bg-black text-[#86EFAC] font-mono selection:bg-[#00FF66] selection:text-black flex flex-col justify-between p-3 sm:p-6 md:p-8 select-text overflow-hidden"
    >
      {/* ── CRT SCANLINE & NEON GLOW OVERLAY ── */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(0,255,102,0.05)_1px,transparent_1px)] [background-size:20px_20px] opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(0,255,102,0.08),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* ── TOP SYSTEM BAR ── */}
      <header className="relative z-10 w-full max-w-4xl mx-auto flex items-center justify-between pb-3 select-none">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00FF66] shadow-[0_0_8px_rgba(0,255,102,0.9)] animate-pulse" />
          <span className="text-[#00FF66] font-bold tracking-widest text-[11px] uppercase">
            SOHAM BHUNIYA // SYSTEM TERMINAL
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Sound Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSound();
            }}
            title={soundEnabled ? "Mute terminal audio" : "Enable terminal audio"}
            className="p-1.5 rounded bg-[#061208] border border-[#14532D] text-[#4ADE80] hover:text-[#00FF66] hover:border-[#00FF66] transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#00FF66]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#14532D]" />
            )}
          </button>

          {/* Return to Creative Mode */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#061208] border border-[#14532D] text-[#86EFAC] hover:text-[#00FF66] hover:border-[#00FF66] text-xs font-semibold tracking-wider transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#00FF66]" />
            <span>Creative Mode</span>
          </Link>
        </div>
      </header>

      {/* ── TERMINAL EMULATOR WINDOW ── */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex-1 my-2 sm:my-3 flex flex-col justify-between">
        {gameActive ? (
          <SignalLockGame onExit={() => setGameActive(false)} />
        ) : (
          <div className="flex-1 flex flex-col rounded-lg border border-[#14532D] bg-[#020502]/95 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,102,0.06)] overflow-hidden">
            {/* Terminal Window Header Bar */}
            <div className="flex items-center justify-between px-3.5 py-2 bg-[#050E07] border-b border-[#14532D] select-none text-xs">
              {/* Terminal window buttons */}
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#14532D] border border-[#166534]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#14532D] border border-[#166534]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#166534] border border-[#22C55E]" />
              </div>

              {/* Title Badge */}
              <div className="flex items-center gap-2 text-[11px] text-[#4ADE80] font-mono">
                <Terminal className="w-3.5 h-3.5 text-[#00FF66]" />
                <span>guest@soham-workstation: ~ (zsh)</span>
              </div>

              <div className="text-[10px] text-[#4ADE80]/70 font-mono">
                TTY1 · ONLINE
              </div>
            </div>

            {/* Terminal Output Area */}
            <div
              data-lenis-prevent
              className="flex-1 p-3.5 sm:p-5 overflow-y-auto max-h-[62vh] sm:max-h-[66vh] space-y-3 terminal-scroll overscroll-contain"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.type === "command" && (
                    <div className="flex items-baseline gap-2 text-xs">
                      <span className="text-[#00FF66] font-bold select-none">
                        soham@terminal:~$
                      </span>
                      <span className="text-[#E6F9EC] font-semibold">{entry.command}</span>
                    </div>
                  )}
                  {entry.content}
                </div>
              ))}
              <div ref={terminalBottomRef} />
            </div>

            {/* Terminal Input Line */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-3.5 py-2.5 bg-[#030804] border-t border-[#14532D]"
            >
              <div className="flex items-baseline gap-1 select-none text-xs">
                <span className="text-[#00FF66] font-bold">soham@terminal</span>
                <span className="text-[#22C55E]">:</span>
                <span className="text-[#86EFAC]">~</span>
                <span className="text-[#00FF66] font-bold">$</span>
              </div>

              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  placeholder="type directive (e.g. help, projects, about)..."
                  className="w-full bg-transparent text-[#E6F9EC] font-mono text-xs focus:outline-none placeholder:text-[#2E683C]"
                  autoFocus
                />
                <span className="w-2 h-3.5 bg-[#00FF66] animate-pulse inline-block ml-0.5 pointer-events-none" />
              </div>

              <button
                type="submit"
                aria-label="Execute Directive"
                className="text-[#4ADE80] hover:text-[#00FF66] transition-colors cursor-pointer shrink-0 p-1"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ── TERMINAL FOOTER STATUS ── */}
      <footer className="relative z-10 w-full max-w-4xl mx-auto pt-2 flex items-center justify-between text-[11px] text-[#4ADE80]/70 select-none">
        <span>KOLKATA, IN [22.5726° N, 88.3639° E]</span>
        <span>SB-87 · TERMINAL SUBSYSTEM</span>
      </footer>
    </main>
  );
}
