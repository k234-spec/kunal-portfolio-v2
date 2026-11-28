"use client";

import Window from "./Window";
import MacOSIcon from "./MacOSIcon";
import { useDesktop } from "@/context/DesktopContext";
import Image from "next/image";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { ArrowUpRight, Download, Mail, Sparkles } from "lucide-react";

const phrases = [
  "Technopreneur",
  "Software Consultant",
  "Business Value Builder",
  "Value-Driven Solutions",
];

export default function AboutWindow() {
  const { closeWindow, minimizeWindow, focusWindow, activeWindow, openWindows, openWindow } =
    useDesktop();
  const id = "about";
  const { displayText } = useTypingAnimation(phrases);

  if (!openWindows.includes(id)) return null;

  const handleResumeDownload = () => {
    const link = document.createElement("a");
    link.href = "/kunal-mangla-resume.pdf";
    link.download = "Kunal_Mangla_Resume.pdf";
    link.click();
  };

  return (
    <Window
      id={id}
      title="About Me"
      icon={<MacOSIcon id="about" size={16} />}
      defaultPosition={{ x: 110, y: 72 }}
      defaultSize={{ width: 620, height: 480 }}
      onClose={() => closeWindow(id)}
      onMinimize={() => minimizeWindow(id)}
      onFocus={() => focusWindow(id)}
      zIndex={activeWindow === id ? 50 : 1}
    >
      <div className="flex flex-col items-center text-center py-3">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-white/75 mb-5">
          <span className="w-2 h-2 rounded-full bg-[#28c840] shadow-[0_0_8px_#28c840]" />
          Available for Product Engineering &amp; Consulting
        </div>

        {/* Avatar */}
        <div className="w-[104px] h-[104px] rounded-full overflow-hidden bg-surface-2 mb-5 relative ring-2 ring-white/15 shadow-2xl">
          <Image
            src="/profile-photo.jpg"
            alt="Kunal Mangla"
            fill
            sizes="104px"
            className="object-cover"
          />
        </div>

        <h1 className="font-syne font-extrabold text-[30px] text-text tracking-tight leading-none mb-2">
          Kunal Mangla
        </h1>

        <div className="font-mono text-accent text-[13px] h-5 flex items-center justify-center mb-4">
          <span>{displayText}</span>
          <span className="cursor-blink inline-block w-1.5 h-3.5 bg-accent ml-1" />
        </div>

        <p className="font-sans text-muted leading-relaxed mb-6 text-[14.5px] max-w-md">
          I build high-leverage web applications, marketing automation systems, and AI workflows that
          turn complex business requirements into crisp, measurable products.
        </p>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-md mb-6">
          <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2.5">
            <p className="font-mono text-[10px] text-white/40 uppercase tracking-wider">Focus</p>
            <p className="font-sans font-semibold text-[12.5px] text-white/90 mt-0.5">
              Full-Stack &amp; AI
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2.5">
            <p className="font-mono text-[10px] text-white/40 uppercase tracking-wider">Stack</p>
            <p className="font-sans font-semibold text-[12.5px] text-white/90 mt-0.5">
              Next.js · n8n
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2.5">
            <p className="font-mono text-[10px] text-white/40 uppercase tracking-wider">Base</p>
            <p className="font-sans font-semibold text-[12.5px] text-white/90 mt-0.5">
              New Delhi, IN
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => openWindow("projects")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-[#0a0a0c] font-sans font-semibold text-[13px] hover:brightness-95 active:scale-[0.98] transition-all"
          >
            <Sparkles size={14} />
            View Projects
            <ArrowUpRight size={14} />
          </button>

          <button
            type="button"
            onClick={handleResumeDownload}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-white font-sans font-medium text-[13px] active:scale-[0.98] transition-all"
          >
            <Download size={14} />
            Resume
          </button>

          <button
            type="button"
            onClick={() => openWindow("contact")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-white font-sans font-medium text-[13px] active:scale-[0.98] transition-all"
          >
            <Mail size={14} />
            Contact
          </button>
        </div>
      </div>
    </Window>
  );
}
