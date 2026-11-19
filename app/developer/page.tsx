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
  Trash2,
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

const QUICK_COMMANDS = [
  "about",
  "projects",
  "clients",
  "skills",
  "experience",
  "contact",
  "game",
  "clear",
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
        <div className="p-4 rounded-xl border border-[#2B1E45] bg-[#140D26]/70 backdrop-blur-sm space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-[#EDE9FE] font-bold tracking-wide text-xs">
                SOHAM BHUNIYA // SYSTEM CONSOLE
              </span>
            </div>
            <span className="text-[10px] text-[#A79FB8] font-mono">
              v4.87.2 · KOLKATA, IN
            </span>
          </div>
          <p className="text-[#8F85A2] text-xs leading-relaxed">
            Full-Stack Software Developer &amp; CSE Student at UEM Kolkata. Google Developer Groups Tech Lead.
          </p>
          <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] text-[#C084FC]">
            <span>Click directives above, or type</span>
            <button
              onClick={() => executeRef.current("help")}
              className="px-1.5 py-0.5 rounded bg-[#20143B] border border-[#382463] text-[#EDE9FE] hover:border-[#A855F7] font-semibold transition-colors cursor-pointer"
            >
              help
            </button>
            <span>to inspect all available commands.</span>
          </div>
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
          responseContent = (
            <HelpOutput onRunCommand={(cmd) => executeRef.current(cmd)} />
          );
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
            <div className="my-2.5 p-3.5 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 space-y-1.5 text-xs max-w-xl">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold">{PORTFOLIO_DATA.identity.education.degree}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#20143B] text-[#C084FC] border border-[#382463]">
                  {PORTFOLIO_DATA.identity.education.gradYear}
                </span>
              </div>
              <p className="text-[#C084FC]">{PORTFOLIO_DATA.identity.education.institution}</p>
              <p className="text-[#8F85A2] text-[11px]">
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
            <div className="text-xs text-[#A78BFA] my-1 p-2 rounded-lg bg-[#140D26]/60 border border-[#2B1E45]">
              Opening GitHub: {PORTFOLIO_DATA.contact.github}
            </div>
          );
          break;

        case "linkedin":
          window.open(PORTFOLIO_DATA.contact.linkedin, "_blank", "noopener,noreferrer");
          responseContent = (
            <div className="text-xs text-[#A78BFA] my-1 p-2 rounded-lg bg-[#140D26]/60 border border-[#2B1E45]">
              Opening LinkedIn: {PORTFOLIO_DATA.contact.linkedin}
            </div>
          );
          break;

        case "email":
          window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}`;
          responseContent = (
            <div className="text-xs text-[#C084FC] my-1 p-2 rounded-lg bg-[#140D26]/60 border border-[#2B1E45]">
              Opening email client: {PORTFOLIO_DATA.contact.email}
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
            <div className="my-2.5 p-3.5 rounded-xl border border-[#2B1E45] bg-[#140D26]/60 space-y-1.5 text-xs max-w-xl">
              <span className="text-[10px] text-[#A79FB8] uppercase tracking-wider font-semibold block mb-2">
                Session History ({history.length})
              </span>
              {history.length > 0 ? (
                history.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    <span className="text-[#A855F7] font-semibold text-[11px] w-6">
                      0{i + 1}.
                    </span>
                    <span className="text-[#D6D0E4]">{h}</span>
                  </div>
                ))
              ) : (
                <p className="text-[#8F85A2]">History buffer is empty.</p>
              )}
            </div>
          );
          break;

        case "exit":
          responseContent = (
            <div className="text-xs text-[#C084FC] my-1">
              Switching to Creative Mode...
            </div>
          );
          setTimeout(() => {
            router.push("/");
          }, 400);
          break;

        case "whoami":
          responseContent = (
            <div className="text-xs text-[#C084FC] my-1 p-2 rounded-lg bg-[#140D26]/60 border border-[#2B1E45]">
              guest@soham-portfolio-workstation // operator: {PORTFOLIO_DATA.identity.operator}
            </div>
          );
          break;

        default:
          responseType = "error";
          sound.playError();
          responseContent = (
            <div className="text-xs text-[#F43F5E] p-2.5 rounded-lg bg-[#26101D] border border-[#4C1D2A] space-y-1">
              <p className="font-semibold">Command not found: &ldquo;{command}&rdquo;</p>
              <p className="text-[#A79FB8] text-[11px]">
                Type{" "}
                <button
                  onClick={() => executeRef.current("help")}
                  className="underline text-[#EDE9FE] hover:text-[#C084FC] cursor-pointer"
                >
                  help
                </button>{" "}
                to view valid directives.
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
      className="relative min-h-screen w-full bg-[#07050B] text-[#EDE9FE] font-mono selection:bg-[#A855F7] selection:text-white flex flex-col justify-between p-3 sm:p-6 md:p-8 select-text overflow-hidden"
    >
      {/* ── AMBIENT BACKGROUND GLOW & PATTERN ── */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(168,85,247,0.07)_1px,transparent_1px)] [background-size:24px_24px] opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.12),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* ── TOP NAVIGATION BAR ── */}
      <header className="relative z-10 w-full max-w-4xl mx-auto flex items-center justify-between pb-3 select-none">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#A855F7] shadow-[0_0_10px_rgba(168,85,247,0.9)] animate-pulse" />
          <span className="text-[#A79FB8] font-bold tracking-widest text-[11px] uppercase">
            SOHAM BHUNIYA // DEV CONSOLE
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
            title={soundEnabled ? "Mute audio" : "Enable audio"}
            className="p-1.5 rounded-lg bg-[#140D26] border border-[#2B1E45] text-[#A79FB8] hover:text-[#EDE9FE] hover:border-[#A855F7] transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#C084FC]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#736885]" />
            )}
          </button>

          {/* Link to Creative Mode */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#140D26] border border-[#2B1E45] text-[#A79FB8] hover:text-[#EDE9FE] hover:border-[#A855F7] text-xs font-semibold tracking-wider transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>Creative Mode</span>
          </Link>
        </div>
      </header>

      {/* ── TERMINAL WINDOW FRAME ── */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex-1 my-2 sm:my-3 flex flex-col justify-between">
        {gameActive ? (
          <SignalLockGame onExit={() => setGameActive(false)} />
        ) : (
          <div className="flex-1 flex flex-col rounded-2xl border border-[#2D1F47]/90 bg-[#0B0716]/95 backdrop-blur-xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95),0_0_50px_rgba(168,85,247,0.06)] ring-1 ring-white/5 overflow-hidden">
            {/* Terminal Window Header Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#120B21] border-b border-[#24173D] select-none">
              {/* Traffic light control dots */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => router.push("/")}
                  title="Close to Creative Mode"
                  className="w-3 h-3 rounded-full bg-[#EF4444] opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => executeRef.current("clear")}
                  title="Clear buffer"
                  className="w-3 h-3 rounded-full bg-[#F59E0B] opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => executeRef.current("help")}
                  title="Show help"
                  className="w-3 h-3 rounded-full bg-[#10B981] opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
                />
              </div>

              {/* Title Badge */}
              <div className="flex items-center gap-2 text-[11px] text-[#A79FB8] font-mono">
                <Terminal className="w-3.5 h-3.5 text-[#A855F7]" />
                <span>soham@workstation: ~ (zsh)</span>
              </div>

              {/* Actions: Clear */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  executeRef.current("clear");
                }}
                title="Clear screen"
                className="flex items-center gap-1 text-[11px] text-[#8F85A2] hover:text-[#EDE9FE] transition-colors cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>

            {/* Quick Directive Chips Bar */}
            <div className="flex items-center gap-1.5 px-4 py-2 bg-[#0E081A] border-b border-[#201438] overflow-x-auto no-scrollbar select-none text-[11px]">
              <span className="text-[#736885] text-[10px] shrink-0 uppercase tracking-wider mr-1">
                Quick:
              </span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    executeRef.current(cmd);
                  }}
                  className="px-2.5 py-1 rounded-md bg-[#160E28] hover:bg-[#23153F] text-[#C084FC] hover:text-[#EDE9FE] border border-[#2D1E47] hover:border-[#A855F7] transition-all shrink-0 cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Output Area */}
            <div
              data-lenis-prevent
              className="flex-1 p-4 sm:p-5 overflow-y-auto max-h-[58vh] sm:max-h-[62vh] space-y-4 terminal-scroll overscroll-contain"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  {entry.type === "command" && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-[#A855F7] font-bold select-none">❯</span>
                      <span className="text-white font-semibold">{entry.command}</span>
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
              className="flex items-center gap-2.5 px-4 py-3 bg-[#0E081A] border-t border-[#23173D]"
            >
              <span className="text-[#C084FC] font-bold text-sm shrink-0 select-none">❯</span>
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
                  placeholder="Type a command or click a chip above..."
                  className="w-full bg-transparent text-[#EDE9FE] font-mono text-xs focus:outline-none placeholder:text-[#5E5175]"
                  autoFocus
                />
                <span className="w-1.5 h-3.5 bg-[#A855F7] animate-pulse inline-block ml-1 pointer-events-none" />
              </div>

              <div className="hidden sm:flex items-center gap-2 text-[10px] text-[#736885] select-none mr-1">
                <kbd className="px-1.5 py-0.5 rounded bg-[#1A102E] border border-[#302050] text-[#988EA8]">
                  Tab
                </kbd>
                <span>autocomplete</span>
              </div>

              <button
                type="submit"
                aria-label="Submit Directive"
                className="p-1.5 rounded-md bg-[#1C1233] border border-[#312052] text-[#A79FB8] hover:text-[#EDE9FE] hover:border-[#A855F7] transition-colors cursor-pointer shrink-0"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ── BOTTOM STATUS BAR ── */}
      <footer className="relative z-10 w-full max-w-4xl mx-auto pt-2 flex items-center justify-between text-[11px] text-[#736885] select-none">
        <div className="flex items-center gap-2">
          <span>KOLKATA, IN [22.57° N, 88.36° E]</span>
        </div>
        <span>SB-87 · DEVELOPER ENVIRONMENT</span>
      </footer>
    </main>
  );
}
