"use client";

import { ExternalLink, Folder, Award, BadgeCheck } from "lucide-react";
import Window from "./Window";
import MacOSIcon from "./MacOSIcon";
import { useDesktop } from "@/context/DesktopContext";
import { certifications } from "@/data/certs";
import Image from "next/image";

export default function CertsWindow() {
  const { closeWindow, minimizeWindow, focusWindow, activeWindow, openWindows } = useDesktop();
  const id = "certs";

  if (!openWindows.includes(id)) return null;

  return (
    <Window
      id={id}
      title="Certifications"
      icon={<MacOSIcon id="certs" size={16} />}
      defaultPosition={{ x: 200, y: 80 }}
      defaultSize={{ width: 780, height: 560 }}
      onClose={() => closeWindow(id)}
      onMinimize={() => minimizeWindow(id)}
      onFocus={() => focusWindow(id)}
      zIndex={activeWindow === id ? 50 : 1}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div>
            <p className="font-mono text-[10.5px] text-white/40 uppercase tracking-widest">
              {"// verified licenses, badges & honors"}
            </p>
            <h2 className="font-syne font-bold text-[20px] text-text mt-0.5">
              Certifications &amp; Awards
            </h2>
          </div>
          <div className="flex items-center gap-2 text-white/45 font-mono text-[11px] bg-white/[0.05] px-2.5 py-1 rounded-full">
            <Folder size={12} />
            {certifications.length} credentials
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2">
          {certifications.map((cert) => {
            const mediaContent = cert.image ? (
              <div
                className={`h-40 relative w-full border-b border-white/[0.08] overflow-hidden ${
                  cert.isBadge ? "bg-white/[0.04]" : "bg-surface-2"
                }`}
              >
                <Image
                  src={cert.image}
                  alt={cert.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className={
                    cert.isBadge
                      ? "object-contain p-3 transition-transform duration-300 group-hover:scale-[1.04]"
                      : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  }
                />
              </div>
            ) : (
              <div className="h-24 bg-gradient-to-br from-white/[0.06] to-white/[0.015] border-b border-white/[0.08] px-5 flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
                  {cert.kind === "Honor & Award" ? <Award size={20} /> : <BadgeCheck size={20} />}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.06] text-white/65">
                  {cert.kind}
                </span>
              </div>
            );

            return (
              <div
                key={cert.id}
                className="bg-white/[0.035] border border-white/[0.08] hover:border-white/20 rounded-xl overflow-hidden transition-colors group flex flex-col"
              >
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    {mediaContent}
                  </a>
                ) : (
                  mediaContent
                )}

                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-syne font-bold text-[15px] text-text mb-1.5 leading-snug">
                    {cert.name}
                  </h3>
                  <p className="font-mono text-[11px] text-accent/85 tracking-wider uppercase mb-3">
                    {cert.platform}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-3">
                    <span className="font-mono text-[11px] text-white/45">{cert.date}</span>
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-accent/20 text-[11.5px] font-medium text-white/85 hover:text-accent transition-colors"
                      >
                        Verify Credential
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Window>
  );
}
