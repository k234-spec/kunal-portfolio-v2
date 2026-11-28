"use client";

import Window from "@/components/Window";
import MacOSIcon from "@/components/MacOSIcon";
import { useDesktop } from "@/context/DesktopContext";
import { experience } from "@/data/experience";
import Image from "next/image";

export default function ExperienceWindow() {
  const { openWindows, activeWindow, closeWindow, minimizeWindow, focusWindow } = useDesktop();
  const id = "experience";

  if (!openWindows.includes(id)) return null;

  return (
    <Window
      id={id}
      title="Work Experience"
      icon={<MacOSIcon id="experience" size={16} />}
      defaultPosition={{ x: 150, y: 92 }}
      defaultSize={{ width: 660, height: 510 }}
      onClose={() => closeWindow(id)}
      onMinimize={() => minimizeWindow(id)}
      zIndex={activeWindow === id ? 50 : 1}
      onFocus={() => focusWindow(id)}
    >
      <div className="flex flex-col gap-5">
        <div className="border-b border-white/[0.08] pb-3">
          <p className="font-mono text-[10.5px] text-white/40 uppercase tracking-widest">
            {"// career timeline"}
          </p>
          <h2 className="font-syne font-bold text-[20px] text-text mt-0.5">
            Work Experience
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="bg-white/[0.035] border border-white/[0.08] hover:border-white/[0.16] transition-colors rounded-xl p-5 flex gap-4 relative"
            >
              {exp.current && (
                <span className="absolute top-4 right-4 bg-accent/15 border border-accent/25 text-accent font-mono text-[10px] px-2.5 py-0.5 rounded-full">
                  CURRENT
                </span>
              )}

              {exp.logo ? (
                <div className="w-12 h-12 flex-shrink-0 relative rounded-xl overflow-hidden bg-white/[0.06] border border-white/10 p-1">
                  <Image src={exp.logo} alt={exp.company} fill sizes="48px" className="object-contain" />
                </div>
              ) : (
                <div className="w-12 h-12 flex-shrink-0 bg-white/[0.06] border border-white/10 rounded-xl flex items-center justify-center font-syne font-bold text-white/70 text-[16px]">
                  {exp.company.charAt(0)}
                </div>
              )}

              <div className="flex-1 min-w-0">
                <h3 className="font-syne font-bold text-[17px] text-text pr-20">{exp.company}</h3>
                <h4 className="font-sans font-medium text-[13.5px] text-accent mt-0.5">{exp.role}</h4>
                <p className="font-mono text-[11.5px] text-white/45 mt-1 mb-3.5">{exp.duration}</p>
                <ul className="space-y-2">
                  {exp.contributions.map((contribution, i) => (
                    <li
                      key={i}
                      className="font-sans text-[13.5px] text-muted leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/70 mt-2 shrink-0" />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}
