"use client";

import { useState } from "react";
import { m } from "framer-motion";
import Window from "./Window";
import MacOSIcon from "./MacOSIcon";
import { useDesktop } from "@/context/DesktopContext";
import { skills, Skill } from "@/data/skills";
import * as LucideIcons from "lucide-react";

const CATEGORIES = [
  "All",
  "AI & Automation",
  "ERP & Product",
  "Frontend",
  "Backend",
  "Database",
  "Marketing Tech",
  "Tools",
];

function SkillCard({ skill }: { skill: Skill }) {
  const IconComponent = (LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>>)[skill.icon] || LucideIcons.Code;

  const levelMeta =
    skill.level === "beginner"
      ? { color: "#888892", width: "35%" }
      : skill.level === "intermediate"
      ? { color: "#febc2e", width: "68%" }
      : { color: "#28c840", width: "100%" };

  return (
    <m.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white/[0.035] hover:bg-white/[0.06] border border-white/[0.08] hover:border-white/20 rounded-xl p-4 flex flex-col gap-3 transition-colors"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white/80 group-hover:text-accent transition-colors">
            <IconComponent size={18} strokeWidth={1.6} />
          </div>
          <div>
            <h4 className="font-syne font-bold text-[14px] text-text leading-tight">
              {skill.name}
            </h4>
            <span
              className="font-mono text-[9.5px] uppercase tracking-wider"
              style={{ color: levelMeta.color }}
            >
              {skill.level}
            </span>
          </div>
        </div>
      </div>

      <p className="text-[12px] font-sans text-muted leading-relaxed line-clamp-2">
        {skill.description}
      </p>

      <div className="h-[2.5px] w-full bg-white/[0.08] rounded-full overflow-hidden mt-auto">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: levelMeta.width, backgroundColor: levelMeta.color }}
        />
      </div>
    </m.div>
  );
}

export default function SkillsWindow() {
  const { closeWindow, minimizeWindow, focusWindow, activeWindow, openWindows } = useDesktop();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const id = "skills";

  if (!openWindows.includes(id)) return null;

  const activeCategories = CATEGORIES.filter(
    (c) => c === "All" || skills.some((s) => s.category === c)
  );

  const visibleSkills =
    selectedCategory === "All"
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  return (
    <Window
      id={id}
      title="Terminal — Skills"
      icon={<MacOSIcon id="skills" size={16} />}
      defaultPosition={{ x: 140, y: 84 }}
      defaultSize={{ width: 720, height: 540 }}
      onClose={() => closeWindow(id)}
      onMinimize={() => minimizeWindow(id)}
      onFocus={() => focusWindow(id)}
      zIndex={activeWindow === id ? 50 : 1}
    >
      <div className="flex flex-col gap-5">
        {/* Terminal prompt header + category filter */}
        <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-4">
          <div className="font-mono text-[12px] text-white/60 flex items-center gap-2">
            <span className="text-accent">kunal@portfolio</span>
            <span className="text-white/30">~/skills</span>
            <span className="text-white/80">$ ls --category={selectedCategory.toLowerCase()}</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {activeCategories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-colors ${
                    isSelected
                      ? "bg-accent text-[#0a0a0c] font-semibold"
                      : "bg-white/[0.05] text-white/65 hover:bg-white/[0.1] hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pb-2">
          {visibleSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </Window>
  );
}
