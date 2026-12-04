"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Terminal, ArrowUpRight } from "lucide-react";
import CharacterModel from "./components/CharacterModel";
import StorytellingSection from "./components/StorytellingSection";
import ProjectsSection from "./components/ProjectsSection";
import WorksWheel from "./components/WorksWheel";
import Footer from "./components/Footer";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -1000, y: -1000 });
  const currentPos = useRef({ x: -1000, y: -1000 });
  const isInside = useRef(false);
  const animFrameId = useRef<number | null>(null);
  const resumeLoopRef = useRef<() => void>(() => {});

  useEffect(() => {
    let isVisible = true;
    let isRunning = true;
    let lastMask = "";
    let lastOpacity = "0";

    const updateSpotlight = () => {
      if (!isRunning || !isVisible) {
        animFrameId.current = null;
        return;
      }

      // Easing / lerp interpolation for silky smooth movement
      const lerp = 0.14;
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;
      currentPos.current.x += dx * lerp;
      currentPos.current.y += dy * lerp;

      if (revealRef.current) {
        if (isInside.current) {
          const x = Math.round(currentPos.current.x * 10) / 10;
          const y = Math.round(currentPos.current.y * 10) / 10;
          const mask = `radial-gradient(circle 260px at ${x}px ${y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.95) 140px, rgba(0,0,0,0.65) 195px, rgba(0,0,0,0.2) 235px, transparent 260px)`;
          if (mask !== lastMask) {
            revealRef.current.style.webkitMaskImage = mask;
            revealRef.current.style.maskImage = mask;
            lastMask = mask;
          }
          if (lastOpacity !== "1") {
            revealRef.current.style.opacity = "1";
            lastOpacity = "1";
          }
        } else {
          if (lastOpacity !== "0") {
            revealRef.current.style.opacity = "0";
            lastOpacity = "0";
          }
          // Stop RAF loop once mouse leaves so idle/mobile devices use 0% CPU
          animFrameId.current = null;
          return;
        }
      }

      // Stop RAF loop when pointer settles to avoid unnecessary idle frames
      if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25) {
        animFrameId.current = null;
        return;
      }

      animFrameId.current = requestAnimationFrame(updateSpotlight);
    };

    const startLoop = () => {
      if (!animFrameId.current && isRunning && isVisible) {
        animFrameId.current = requestAnimationFrame(updateSpotlight);
      }
    };

    resumeLoopRef.current = startLoop;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined" && heroRef.current) {
      observer = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && isInside.current) {
          startLoop();
        } else if (!isVisible && animFrameId.current) {
          cancelAnimationFrame(animFrameId.current);
          animFrameId.current = null;
        }
      }, { threshold: 0.05 });
      observer.observe(heroRef.current);
    }

    return () => {
      isRunning = false;
      resumeLoopRef.current = () => {};
      if (observer) observer.disconnect();
      if (animFrameId.current) {
        cancelAnimationFrame(animFrameId.current);
        animFrameId.current = null;
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    targetPos.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    isInside.current = true;
    resumeLoopRef.current();
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    targetPos.current = { x, y };
    currentPos.current = { x, y };
    isInside.current = true;
    resumeLoopRef.current();
  };

  const handleMouseLeave = () => {
    isInside.current = false;
    resumeLoopRef.current();
  };

  const baseImageSrc = "/bg-image-2.png";
  const revealImageSrc = "/bg-image-1.png";

  return (
    <main className="relative bg-black w-full min-h-screen">
      <div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative min-h-screen w-full bg-black text-white flex flex-col justify-between overflow-hidden selection:bg-white selection:text-black cursor-default"
      >
        {/* TOP BAR / MODE SWITCH NAVIGATION */}
        <div className="fixed top-6 inset-x-6 md:inset-x-12 lg:inset-x-16 z-[1002] flex items-center justify-end pointer-events-none select-none">
          {/* Clean Minimal Developer Mode Button */}
          <Link
            href="/developer"
            className="pointer-events-auto group ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-950/80 backdrop-blur-md border border-zinc-800 hover:border-zinc-500 text-zinc-300 hover:text-white font-mono text-xs tracking-wider uppercase transition-all duration-300 active:scale-95 shadow-lg cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <Terminal className="w-3.5 h-3.5 text-zinc-400 group-hover:text-cyan-400 transition-colors" />
            <span>DEVELOPER MODE</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* LAYER 0: BASE HERO BACKGROUND */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <Image
            src={baseImageSrc}
            alt="Base Scene"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-center select-none"
          />
          {/* Subtle dark vignette to keep typography razor-sharp and editorial */}
          <div className="absolute inset-0 bg-black/45 backdrop-brightness-[0.9]" />
        </div>

        {/* LAYER 1: REVEAL IMAGE LAYER WITH 260px SOFT SPOTLIGHT MASK */}
        <div
          ref={revealRef}
          className="pointer-events-none absolute inset-0 z-[2] overflow-hidden transition-opacity duration-300"
          style={{
            opacity: 0,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        >
          <Image
            src={revealImageSrc}
            alt="Reveal Scene"
            fill
            priority
            sizes="100vw"
            className="w-full h-full object-cover object-center select-none"
          />
          {/* Matching subtle tone blend */}
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* LAYER 2: "SOFTWARE DEVELOPER" HEADLINE */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[4] px-6 md:px-12 lg:px-16 pt-16 sm:pt-14 md:pt-10 w-full max-w-[1500px] mx-auto flex flex-col items-center text-center">
          <h1 className="flex flex-col items-center justify-center select-none leading-[0.88] tracking-[-0.025em] uppercase font-hero text-center w-full">
            <span className="text-[15vw] md:text-[14.5vw] lg:text-[13.5vw] text-white tracking-[-0.025em] text-center inline-block drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
              SOFTWARE
            </span>
            <span className="text-[15vw] md:text-[14.5vw] lg:text-[13.5vw] text-stroke-editorial tracking-[-0.025em] -mt-[0.04em] text-center inline-block drop-shadow-[0_4px_24px_rgba(0,0,0,0.8)]">
              DEVELOPER
            </span>
          </h1>
        </div>

        {/* LAYER 3: 3D FULL CHARACTER MODEL */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1000] flex items-end justify-center overflow-visible"
          style={{ zIndex: 1000 }}
        >
          <div className="w-[436px] h-[629px] max-h-[75svh] sm:max-h-none sm:w-[557px] sm:h-[774px] md:w-[678px] md:h-[895px] lg:w-[823px] lg:h-[1016px] max-w-full flex items-center justify-center">
            <CharacterModel />
          </div>
        </div>

        {/* BOTTOM SEAMLESS CINEMATIC VIGNETTE */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/80 to-transparent z-[50]" />
      </div>

      {/* SECTION 02: CINEMATIC SCROLL-DRIVEN STORYTELLING SECTION */}
      <StorytellingSection />

      {/* SECTION 03: PERSPECTIVE CARD SWAP FEATURED PROJECTS */}
      <ProjectsSection />

      {/* SECTION 04: 3D WORKS WHEEL (CLIENT WORKS) */}
      <WorksWheel />

      {/* FINAL SECTION: MONUMENTAL ART-BOOK FOOTER */}
      <Footer />
    </main>
  );
}
