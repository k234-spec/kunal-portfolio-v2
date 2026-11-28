"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useDesktop } from "@/context/DesktopContext";
import ControlCenter from "./ControlCenter";

const APP_TITLES: Record<string, string> = {
  finder: "Finder",
  about: "About Me",
  skills: "Terminal",
  projects: "Projects",
  experience: "Experience",
  education: "Education",
  photos: "Photos",
  spotify: "Music",
  certs: "Certifications",
  contact: "Contact",
  safari: "Safari",
  trash: "Trash",
};

interface MenuAction {
  label: string;
  action?: () => void;
  shortcut?: string;
}

export default function MenuBar() {
  const { openWindow, closeWindow, minimizeWindow, activeWindow } = useDesktop();
  const [timeStr, setTimeStr] = useState<string>("");
  const [dateStr, setDateStr] = useState<string>("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const activeAppTitle = activeWindow ? APP_TITLES[activeWindow] || "Finder" : "Finder";

  const MENU_ITEMS: Record<string, (MenuAction | "---")[]> = {
    [activeAppTitle]: [
      { label: "About This Portfolio", action: () => openWindow("about") },
      "---",
      { label: "Applications", shortcut: "⇧⌘A", action: () => openWindow("finder") },
      { label: "Projects", action: () => openWindow("projects") },
      { label: "Contact Kunal", action: () => openWindow("contact") },
      "---",
      ...(activeWindow
        ? [{ label: `Close ${activeAppTitle}`, shortcut: "⌘W", action: () => closeWindow(activeWindow) }]
        : []),
    ],
    File: [
      { label: "New Finder Window", shortcut: "⌘N", action: () => openWindow("finder") },
      "---",
      {
        label: "Close Active Window",
        shortcut: "⌘W",
        action: () => activeWindow && closeWindow(activeWindow),
      },
    ],
    Go: [
      { label: "Applications", action: () => openWindow("finder") },
      { label: "About Me", action: () => openWindow("about") },
      { label: "Skills & Terminal", action: () => openWindow("skills") },
      { label: "Projects", action: () => openWindow("projects") },
      { label: "Experience", action: () => openWindow("experience") },
      { label: "Education", action: () => openWindow("education") },
      { label: "Certifications", action: () => openWindow("certs") },
      { label: "Contact", action: () => openWindow("contact") },
    ],
    Window: [
      {
        label: "Minimize",
        shortcut: "⌘M",
        action: () => activeWindow && minimizeWindow(activeWindow),
      },
      "---",
      { label: "Applications", action: () => openWindow("finder") },
      { label: "Safari", action: () => openWindow("safari") },
      { label: "Music", action: () => openWindow("spotify") },
    ],
    Help: [
      { label: "About Kunal Mangla", action: () => openWindow("about") },
      { label: "Send a Message", action: () => openWindow("contact") },
    ],
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const dayName = days[now.getDay()];
      const dayNum = now.getDate();
      const monthName = months[now.getMonth()];
      let hours = now.getHours();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      const mins = now.getMinutes().toString().padStart(2, "0");
      setTimeStr(`${hours}:${mins} ${ampm}`);
      setDateStr(`${dayName} ${dayNum} ${monthName}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!openMenu) return;
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("[data-menubar]")) setOpenMenu(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [openMenu]);

  return (
    <header
      data-menubar
      className="fixed top-0 left-0 w-full h-[30px] z-50 flex justify-between items-center px-3 select-none"
      style={{
        background: "rgba(16, 16, 20, 0.58)",
        backdropFilter: "blur(32px) saturate(180%)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Left: Apple + App menus */}
      <nav className="flex items-center h-full gap-0.5" aria-label="System menu">
        <button
          type="button"
          onClick={() => openWindow("about")}
          className="px-2 h-[22px] flex items-center hover:bg-white/10 transition-colors rounded-md"
          title="About This Portfolio"
          aria-label="About This Portfolio"
        >
          <svg viewBox="0 0 24 24" className="w-[14px] h-[14px] fill-white">
            <path d="M17.057 20.28c-.96.56-1.856.88-2.63.88-1.25 0-1.633-.78-3.033-.78-1.39 0-1.83.78-3.01.78-.79 0-1.67-.32-2.63-.88-4.82-2.78-4.72-9.62-1.25-11.7.9-.52 1.9-.81 3.02-.81 1.44 0 2.19.83 3.44.83 1.25 0 2-.83 3.44-.83 1.12 0 2.12.31 3.02.81 2.33 1.34 2.87 4.26 1.63 6.42-.33.56-.73 1.15-1.15 1.76l-.88 1.53zm-2.17-15.68c-.62.77-1.47 1.27-2.32 1.27-.14 0-.29-.02-.42-.05.17-1.63 1.25-2.85 2.5-2.85.14 0 .28.02.41.04-.15 1.59-1.55 2.36-2.17 1.59z" />
          </svg>
        </button>

        {Object.keys(MENU_ITEMS).map((menu, idx) => {
          const isAppTitle = idx === 0;
          const isOpen = openMenu === menu;
          return (
            <div key={menu} className="relative h-full flex items-center">
              <button
                type="button"
                onClick={() => setOpenMenu(isOpen ? null : menu)}
                className={`px-2.5 h-[22px] flex items-center text-[12.5px] transition-colors rounded-md ${
                  isAppTitle ? "font-semibold text-white" : "font-normal text-white/85 hover:text-white"
                } ${isOpen ? "bg-white/15 text-white" : "hover:bg-white/10"}`}
              >
                {menu}
              </button>

              <AnimatePresence>
                {isOpen && (
                  <m.div
                    initial={{ opacity: 0, y: -4, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.97 }}
                    transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute top-[30px] left-0 w-56 rounded-xl py-1.5 z-[300] shadow-[0_16px_40px_rgba(0,0,0,0.55)]"
                    style={{
                      background: "rgba(24, 24, 30, 0.92)",
                      backdropFilter: "blur(32px) saturate(180%)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    {MENU_ITEMS[menu].map((item, i) =>
                      item === "---" ? (
                        <div key={i} className="my-1 mx-2.5 h-[1px] bg-white/10" />
                      ) : (
                        <button
                          key={item.label}
                          type="button"
                          className="w-full text-left px-3.5 py-1.5 text-[12.5px] text-white/85 hover:bg-white/12 hover:text-white transition-colors flex items-center justify-between rounded-md mx-auto"
                          onClick={() => {
                            item.action?.();
                            setOpenMenu(null);
                          }}
                        >
                          <span>{item.label}</span>
                          {item.shortcut && (
                            <span className="font-mono text-[10px] text-white/40">{item.shortcut}</span>
                          )}
                        </button>
                      )
                    )}
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Right: Status icons */}
      <div className="flex items-center gap-1.5 h-full">
        <button
          type="button"
          aria-label="Wi-Fi connected"
          className="px-1.5 h-[22px] flex items-center text-white/80 hover:text-white hover:bg-white/10 transition-colors rounded-md"
        >
          <svg viewBox="0 0 20 14" className="w-[15px] h-[11px] fill-current">
            <path d="M10 11.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3zm0-4a5.5 5.5 0 0 1 4.243 2L16 7.758A8 8 0 0 0 2 7.758L3.757 9.5A5.5 5.5 0 0 1 10 7.5zm0-4a9.5 9.5 0 0 1 7.314 3.437L19 5.086A12 12 0 0 0 1 5.086L2.686 6.937A9.5 9.5 0 0 1 10 3.5z" />
          </svg>
        </button>

        <div className="px-1.5 h-[22px] flex items-center text-white/80">
          <div className="flex items-center gap-0.5">
            <div className="w-[19px] h-[10px] border border-white/50 rounded-[2.5px] relative flex items-center px-[1.5px]">
              <div className="h-[6px] w-[13px] bg-[#28c840] rounded-[1px]" />
            </div>
            <div className="w-[2px] h-[4px] bg-white/45 rounded-r-[1px]" />
          </div>
        </div>

        <div className="h-full flex items-center">
          <ControlCenter />
        </div>

        <div className="px-2 h-[22px] flex items-center gap-2 text-white/90 text-[12px] font-medium tabular-nums">
          <span>{dateStr}</span>
          <span>{timeStr}</span>
        </div>
      </div>
    </header>
  );
}
