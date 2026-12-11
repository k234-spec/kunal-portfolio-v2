"use client";

import Window from "./Window";
import MacOSIcon from "./MacOSIcon";
import { useDesktop } from "@/context/DesktopContext";
import Image from "next/image";
import { useTypingAnimation } from "@/hooks/useTypingAnimation";
import { ArrowUpRight, Download, Mail, Sparkles } from "lucide-react";

const phrases = [
  "ERP Functional Consultant",
  "Technical Product Lead",
  "Oracle Agentic AI Associate",
  "SAP MM & Workflow Automation",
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
      defaultSize={{ width: 640, height: 500 }}
      onClose={() => closeWindow(id)}
      onMinimize={() => minimizeWindow(id)}
      onFocus={() => focusWindow(id)}
      zIndex={activeWindow === id ? 50 : 1}
    >
      <div className="flex flex-col items-center text-center py-2">
        {/* Certification / Status badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-[11px] font-mono text-white/80 mb-4">
          <span className="w-2 h-2 rounded-full bg-[#28c840] shadow-[0_0_8px_#28c840]" />
          Oracle Agentic AI Certified · SAP MM &amp; S/4HANA
        </div>

        {/* Avatar */}
        <div className="w-[96px] h-[96px] rounded-full overflow-hidden bg-surface-2 mb-4 relative ring-2 ring-white/15 shadow-2xl">
          <Image
            src="/profile-photo.jpg"
            alt="Kunal Mangla"
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>

        <h1 className="font-syne font-extrabold text-[28px] text-text tracking-tight leading-none mb-2">
          Kunal Mangla
        </h1>

        <div className="font-mono text-accent text-[13px] h-5 flex items-center justify-center mb-3.5">
          <span>{displayText}</span>
          <span className="cursor-blink inline-block w-1.5 h-3.5 bg-accent ml-1" />
        </div>

        <p className="font-sans text-muted leading-relaxed mb-5 text-[13.5px] max-w-lg">
          ERP Functional Consultant at Kiran Consultants Pvt Ltd and Technical Product Lead at K².
          I bridge complex manufacturing &amp; enterprise workflows with scalable system architecture,
          MERN stack engineering, and AI automation tools.
        </p>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3 w-full max-w-lg mb-5">
          <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2.5">
            <p className="font-mono text-[10px] text-white/40 uppercase tracking-wider">Domain</p>
            <p className="font-sans font-semibold text-[12.5px] text-white/90 mt-0.5">
              SAP MM &amp; ERP
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2.5">
            <p className="font-mono text-[10px] text-white/40 uppercase tracking-wider">Build</p>
            <p className="font-sans font-semibold text-[12.5px] text-white/90 mt-0.5">
              MERN · Agentic AI
            </p>
          </div>
          <div className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2.5">
            <p className="font-mono text-[10px] text-white/40 uppercase tracking-wider">Base</p>
            <p className="font-sans font-semibold text-[12.5px] text-white/90 mt-0.5">
              Faridabad, IN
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
