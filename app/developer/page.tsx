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
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";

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

  // Minimal initial terminal welcome
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    {
      id: "sys-welcome",
      type: "system",
      content: (
        <div className="space-y-1 text-xs font-mono pb-2 text-[#86efac]">
          <p className="text-[#00ff66] font-semibold">
            Soham Bhuniya — Developer Terminal [Kolkata, IN]
          </p>
          <p className="text-[#86efac]/80 text-[11px]">
            Full-Stack Software Developer &amp; CSE Student at UEM Kolkata
          </p>
          <p className="text-[#4ade80] text-[11px] pt-0.5">
            Type <span className="text-[#00ff66] font-bold">&quot;help&quot;</span> to view available directives, or <span className="text-[#00ff66] font-bold">&quot;projects&quot;</span> to browse builds.
          </p>
        </div>
      ),
    },
  ]);

  // Audio boot sound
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

      sound.playKeyClick();
      setHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);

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
            <div className="my-2 space-y-0.5 text-xs font-mono text-[#86efac]">
              <p className="text-[#00ff66] font-semibold">{PORTFOLIO_DATA.identity.education.degree}</p>
              <p className="text-[#e2fbe8]">{PORTFOLIO_DATA.identity.education.institution}</p>
              <p className="text-[#86efac]/70 text-[11px]">
                {PORTFOLIO_DATA.identity.education.gradYear} · {PORTFOLIO_DATA.identity.education.status}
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
            <div className="text-xs text-[#00ff66] my-1">
              opening: {PORTFOLIO_DATA.contact.github}
            </div>
          );
          break;

        case "linkedin":
          window.open(PORTFOLIO_DATA.contact.linkedin, "_blank", "noopener,noreferrer");
          responseContent = (
            <div className="text-xs text-[#00ff66] my-1">
              opening: {PORTFOLIO_DATA.contact.linkedin}
            </div>
          );
          break;

        case "email":
          window.location.href = `mailto:${PORTFOLIO_DATA.contact.email}`;
          responseContent = (
            <div className="text-xs text-[#00ff66] my-1">
              opening mail client for: {PORTFOLIO_DATA.contact.email}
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
            <div className="my-2 space-y-0.5 text-xs font-mono text-[#86efac]">
              <p className="text-[#00ff66] font-semibold mb-1">command history:</p>
              {history.length > 0 ? (
                history.map((h, i) => (
                  <div key={i} className="flex gap-2 text-xs">
                    <span className="text-[#4ade80] w-6">{i + 1}.</span>
                    <span className="text-[#e2fbe8]">{h}</span>
                  </div>
                ))
              ) : (
                <p className="text-[#86efac]/60">history is empty.</p>
              )}
            </div>
          );
          break;

        case "exit":
          responseContent = (
            <div className="text-xs text-[#00ff66] my-1">
              returning to creative mode...
            </div>
          );
          setTimeout(() => {
            router.push("/");
          }, 300);
          break;

        case "whoami":
          responseContent = (
            <div className="text-xs text-[#00ff66] my-1">
              guest@portfolio // operator: {PORTFOLIO_DATA.identity.operator}
            </div>
          );
          break;

        default:
          responseType = "error";
          sound.playError();
          responseContent = (
            <div className="text-xs text-[#ef4444] my-1">
              command not found: {command}. Type &quot;help&quot; for available directives.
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
      className="min-h-screen w-full bg-black text-[#86efac] font-mono selection:bg-[#00ff66] selection:text-black flex flex-col justify-between p-4 sm:p-8 md:p-10 select-text"
    >
      {/* ── MINIMAL TOP BAR ── */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between pb-4 border-b border-[#14532d]/40 select-none text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
          <span className="text-[#00ff66] font-medium tracking-wide">
            soham@dev:~
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSound();
            }}
            title={soundEnabled ? "mute audio" : "unmute audio"}
            className="text-[#4ade80] hover:text-[#00ff66] transition-colors cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#00ff66]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#14532d]" />
            )}
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[#86efac] hover:text-[#00ff66] text-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#00ff66]" />
            <span>Creative Mode</span>
          </Link>
        </div>
      </header>

      {/* ── TERMINAL BODY ── */}
      <div className="w-full max-w-4xl mx-auto flex-1 my-4 flex flex-col justify-between">
        {gameActive ? (
          <SignalLockGame onExit={() => setGameActive(false)} />
        ) : (
          <div className="flex-1 flex flex-col justify-between space-y-4">
            {/* Output stream */}
            <div
              data-lenis-prevent
              className="space-y-3 overflow-y-auto max-h-[72vh] pr-2 terminal-scroll overscroll-contain"
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1">
                  {entry.type === "command" && (
                    <div className="flex items-baseline gap-2 text-xs">
                      <span className="text-[#00ff66] font-semibold select-none">
                        soham@dev:~$
                      </span>
                      <span className="text-[#e2fbe8]">{entry.command}</span>
                    </div>
                  )}
                  {entry.content}
                </div>
              ))}
              <div ref={terminalBottomRef} />
            </div>

            {/* Input line */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 pt-3 border-t border-[#14532d]/40"
            >
              <span className="text-[#00ff66] font-semibold text-xs select-none shrink-0">
                soham@dev:~$
              </span>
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
                  placeholder="type command (e.g. projects, about, skills, game)..."
                  className="w-full bg-transparent text-[#e2fbe8] font-mono text-xs focus:outline-none placeholder:text-[#166534]"
                  autoFocus
                />
                <span className="w-2 h-3.5 bg-[#00ff66] animate-pulse inline-block ml-0.5 pointer-events-none" />
              </div>
            </form>
          </div>
        )}
      </div>

      {/* ── MINIMAL FOOTER ── */}
      <footer className="w-full max-w-4xl mx-auto pt-3 border-t border-[#14532d]/40 flex items-center justify-between text-[11px] text-[#4ade80]/60 select-none">
        <span>Kolkata, IN</span>
        <span>Tab for autocomplete · &apos;exit&apos; for Creative Mode</span>
      </footer>
    </main>
  );
}
