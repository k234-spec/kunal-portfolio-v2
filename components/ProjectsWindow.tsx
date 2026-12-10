"use client";

import { Code, ExternalLink } from "lucide-react";
import Window from "./Window";
import MacOSIcon from "./MacOSIcon";
import { useDesktop } from "@/context/DesktopContext";
import { projects } from "@/data/projects";
import Image from "next/image";

function getDomain(url?: string) {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ProjectsWindow() {
  const { closeWindow, minimizeWindow, focusWindow, activeWindow, openWindows } = useDesktop();
  const id = "projects";

  if (!openWindows.includes(id)) return null;

  return (
    <Window
      id={id}
      title="Projects"
      icon={<MacOSIcon id="projects" size={16} />}
      defaultPosition={{ x: 180, y: 74 }}
      defaultSize={{ width: 820, height: 600 }}
      onClose={() => closeWindow(id)}
      onMinimize={() => minimizeWindow(id)}
      onFocus={() => focusWindow(id)}
      zIndex={activeWindow === id ? 50 : 1}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div>
            <p className="font-mono text-[10.5px] text-white/40 uppercase tracking-widest">
              {"// selected works & live deployments"}
            </p>
            <h2 className="font-syne font-bold text-[20px] text-text mt-0.5">
              Featured Projects
            </h2>
          </div>
          <span className="font-mono text-[11px] text-white/45 bg-white/[0.05] px-2.5 py-1 rounded-full">
            {projects.length} live builds
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => {
            const domain = getDomain(project.demoUrl);
            return (
              <article
                key={project.id}
                className="bg-white/[0.035] border border-white/[0.08] hover:border-white/20 rounded-xl overflow-hidden flex flex-col group transition-colors"
              >
                {/* Live Browser Preview Frame */}
                <a
                  href={project.demoUrl || project.githubUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-[#0f1014] border-b border-white/[0.08] overflow-hidden"
                >
                  {/* Mini Safari-style top bar */}
                  <div className="h-7 px-3 bg-white/[0.04] border-b border-white/[0.06] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2 h-2 rounded-full bg-[#ff5f57]/80" />
                      <span className="w-2 h-2 rounded-full bg-[#febc2e]/80" />
                      <span className="w-2 h-2 rounded-full bg-[#28c840]/80" />
                    </div>

                    <div className="flex-1 max-w-[190px] mx-auto bg-white/[0.06] rounded px-2 py-0.5 text-center truncate font-mono text-[10px] text-white/65">
                      {domain}
                    </div>

                    <div className="inline-flex items-center gap-1.5 shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#28c840] animate-pulse" />
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#28c840]">
                        Live
                      </span>
                    </div>
                  </div>

                  {/* Live Website Display Photo */}
                  <div className="relative w-full aspect-[16/10] bg-surface-2 overflow-hidden">
                    <Image
                      src={project.thumbnail}
                      alt={`${project.title} live preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-2.5">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-[10.5px] font-medium text-white">
                        Open Live Site
                        <ExternalLink size={11} />
                      </span>
                    </div>
                  </div>
                </a>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-syne font-bold text-[17px] text-text mb-1.5 line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="font-sans text-[13.5px] text-muted leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="bg-white/[0.05] border border-white/[0.08] rounded-md px-2 py-0.5 font-mono text-[10px] text-white/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5 border-t border-white/[0.08] pt-3.5 mt-auto">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-white/80 hover:text-white text-[12px] font-medium transition-colors"
                      >
                        <Code size={14} />
                        Source
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/15 hover:bg-accent/25 text-accent text-[12px] font-medium transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </Window>
  );
}
