"use client";

import { Code, ExternalLink } from "lucide-react";
import Window from "./Window";
import MacOSIcon from "./MacOSIcon";
import { useDesktop } from "@/context/DesktopContext";
import { projects } from "@/data/projects";
import Image from "next/image";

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
      defaultSize={{ width: 800, height: 580 }}
      onClose={() => closeWindow(id)}
      onMinimize={() => minimizeWindow(id)}
      onFocus={() => focusWindow(id)}
      zIndex={activeWindow === id ? 50 : 1}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
          <div>
            <p className="font-mono text-[10.5px] text-white/40 uppercase tracking-widest">
              {"// selected works & experiments"}
            </p>
            <h2 className="font-syne font-bold text-[20px] text-text mt-0.5">
              Featured Projects
            </h2>
          </div>
          <span className="font-mono text-[11px] text-white/45 bg-white/[0.05] px-2.5 py-1 rounded-full">
            {projects.length} builds
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <article
              key={project.id}
              className="bg-white/[0.035] border border-white/[0.08] hover:border-white/20 rounded-xl overflow-hidden flex flex-col group transition-colors"
            >
              <div className="h-[175px] bg-surface-2 relative w-full overflow-hidden border-b border-white/[0.08]">
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="800" height="450" fill="%2318181c"/></svg>';
                  }}
                />
                <div className="absolute top-3 right-3 text-[10.5px] font-mono px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10">
                  {project.status === "completed" ? (
                    <span className="text-[#28c840]">✓ Completed</span>
                  ) : (
                    <span className="text-[#febc2e]">⚡ In Progress</span>
                  )}
                </div>
              </div>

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
          ))}
        </div>
      </div>
    </Window>
  );
}
