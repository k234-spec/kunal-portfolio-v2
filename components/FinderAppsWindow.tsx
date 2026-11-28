"use client";

import { useState } from "react";
import { m } from "framer-motion";
import Window from "./Window";
import MacOSIcon from "./MacOSIcon";
import { useDesktop } from "@/context/DesktopContext";

const APPS = [
  { id: "about", label: "About Me", category: "Profile", src: "/finder.png" },
  { id: "skills", label: "Terminal", category: "Tech Stack", src: "/terminal.png" },
  { id: "projects", label: "Projects", category: "Selected Work", src: "/projects-icon.png" },
  { id: "experience", label: "Experience", category: "Career", src: "/vscode.png" },
  { id: "education", label: "Education", category: "Academics", src: "/education.png" },
  { id: "photos", label: "Photos", category: "Gallery", src: "/photos.png" },
  { id: "spotify", label: "Music", category: "Audio", src: "/spotify.png" },
  { id: "certs", label: "Certificates", category: "Credentials", src: "/folder-icon.png" },
  { id: "contact", label: "Contact", category: "Connect", src: "/contact-icon.png" },
  { id: "safari", label: "Safari", category: "Browser", src: "/safari.png" },
];

export default function FinderAppsWindow() {
  const { closeWindow, minimizeWindow, focusWindow, activeWindow, openWindows, openWindow } =
    useDesktop();
  const id = "finder";
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  if (!openWindows.includes(id)) return null;

  const filteredApps = APPS.filter(
    (app) =>
      app.label.toLowerCase().includes(query.toLowerCase()) ||
      app.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Window
      id={id}
      title="Applications"
      icon={<MacOSIcon id="finder" size={16} />}
      defaultPosition={{ x: 80, y: 58 }}
      defaultSize={{ width: 660, height: 470 }}
      onClose={() => closeWindow(id)}
      onMinimize={() => minimizeWindow(id)}
      onFocus={() => focusWindow(id)}
      zIndex={activeWindow === id ? 50 : 1}
    >
      {/* Finder toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 -mt-1 pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2">
          <span className="text-white/85 font-semibold text-[13px] tracking-tight">
            Applications
          </span>
          <span className="font-mono text-[10px] text-white/35 bg-white/[0.05] px-2 py-0.5 rounded-full">
            {filteredApps.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white/[0.05] rounded-lg p-0.5 border border-white/[0.06]">
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setViewMode("grid")}
              className={`w-7 h-6 flex items-center justify-center rounded-md transition-colors ${
                viewMode === "grid"
                  ? "bg-white/15 text-white"
                  : "text-white/40 hover:text-white/80"
              }`}
            >
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current">
                <rect x="1" y="1" width="6" height="6" rx="1.2" />
                <rect x="9" y="1" width="6" height="6" rx="1.2" />
                <rect x="1" y="9" width="6" height="6" rx="1.2" />
                <rect x="9" y="9" width="6" height="6" rx="1.2" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode("list")}
              className={`w-7 h-6 flex items-center justify-center rounded-md transition-colors ${
                viewMode === "list"
                  ? "bg-white/15 text-white"
                  : "text-white/40 hover:text-white/80"
              }`}
            >
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current">
                <rect x="1" y="2" width="14" height="2" rx="1" />
                <rect x="1" y="7" width="14" height="2" rx="1" />
                <rect x="1" y="12" width="14" height="2" rx="1" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-1.5 bg-white/[0.06] border border-white/10 focus-within:border-white/25 rounded-lg px-2.5 py-1 transition-colors">
            <svg viewBox="0 0 16 16" className="w-3 h-3 fill-white/40 shrink-0">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.099zm-5.242 1.156a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search apps..."
              aria-label="Search applications"
              className="bg-transparent text-white placeholder:text-white/35 text-[11.5px] w-28 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* App grid or list */}
      {filteredApps.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-14 text-center">
          <p className="text-white/55 text-[13px]">No applications match &ldquo;{query}&rdquo;</p>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pb-8">
          {filteredApps.map((app, i) => (
            <m.button
              key={app.id}
              type="button"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.02, duration: 0.18 }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openWindow(app.id)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/[0.07] active:bg-white/[0.1] border border-transparent hover:border-white/[0.08] transition-colors group outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <div className="flex items-center justify-center">
                <MacOSIcon id={app.id} size={52} />
              </div>
              <div className="flex flex-col items-center">
                <span className="text-white/90 text-[12px] font-medium text-center leading-tight group-hover:text-white">
                  {app.label}
                </span>
                <span className="text-white/35 text-[10px] leading-tight mt-0.5">
                  {app.category}
                </span>
              </div>
            </m.button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-1 pb-8">
          {filteredApps.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => openWindow(app.id)}
              className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/[0.07] transition-colors text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <div className="flex items-center gap-3">
                <MacOSIcon id={app.id} size={28} />
                <span className="text-white/90 text-[13px] font-medium group-hover:text-white">
                  {app.label}
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-white/40">{app.category}</span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-auto pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10.5px] font-mono text-white/35">
        <span>Click any app to launch</span>
        <span>{APPS.length} items</span>
      </div>
    </Window>
  );
}
