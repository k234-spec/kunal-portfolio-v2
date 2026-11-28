"use client";

import { m } from "framer-motion";
import React, { useEffect, useState } from "react";
import { useDesktop } from "@/context/DesktopContext";

interface WindowProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultPosition?: { x: number; y: number };
  defaultSize?: { width: number; height: number };
  onClose: () => void;
  onMinimize: () => void;
  zIndex: number;
  onFocus: () => void;
}

export default function Window({
  id,
  title,
  icon,
  children,
  defaultPosition,
  defaultSize,
  onClose,
  onMinimize,
  zIndex,
  onFocus,
}: WindowProps) {
  const { minimizedWindows, activeWindow } = useDesktop();
  const isMinimized = minimizedWindows.includes(id);
  const isActive = activeWindow === id;
  const [isMaximized, setIsMaximized] = useState(false);

  // Close active window with Escape key for keyboard accessibility
  useEffect(() => {
    if (!isActive) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, onClose]);

  const exitAnimation = isMinimized
    ? { opacity: 0, scale: 0.25, y: 320 }
    : { opacity: 0, scale: 0.94, y: 8 };

  return (
    <m.div
      id={`window-${id}`}
      role="dialog"
      aria-label={title}
      drag={!isMaximized}
      dragMomentum={false}
      dragElastic={0.05}
      initial={{ opacity: 0, scale: 0.95, y: 14 }}
      animate={
        isMaximized
          ? {
              opacity: 1,
              scale: 1,
              x: 0,
              y: 0,
              top: 36,
              left: 12,
              width: "calc(100vw - 24px)",
              height: "calc(100vh - 124px)",
            }
          : {
              opacity: 1,
              scale: 1,
              y: 0,
            }
      }
      exit={exitAnimation}
      transition={{
        type: "spring",
        stiffness: 420,
        damping: 34,
        mass: 0.85,
      }}
      onPointerDown={onFocus}
      style={
        isMaximized
          ? { zIndex }
          : {
              zIndex,
              width: defaultSize?.width || "auto",
              height: defaultSize?.height || "auto",
              top: defaultPosition?.y ?? 56,
              left: defaultPosition?.x ?? 80,
            }
      }
      className={`fixed flex flex-col overflow-hidden rounded-[14px] min-w-[320px] md:min-w-[460px] max-w-[calc(100vw-24px)] max-h-[calc(100vh-116px)] transition-shadow duration-200 ${
        isActive
          ? "shadow-[0_24px_70px_rgba(0,0,0,0.68),0_0_0_1px_rgba(255,255,255,0.14)]"
          : "shadow-[0_12px_40px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.07)]"
      }`}
    >
      {/* Translucent macOS material */}
      <div
        className="flex flex-col w-full h-full backdrop-blur-2xl"
        style={{
          background: isActive
            ? "rgba(18, 18, 22, 0.88)"
            : "rgba(18, 18, 22, 0.78)",
        }}
      >
        {/* Title Bar */}
        <div
          onDoubleClick={() => setIsMaximized((prev) => !prev)}
          onPointerDown={onFocus}
          className={`h-[42px] px-4 flex items-center justify-between border-b select-none shrink-0 ${
            isMaximized ? "cursor-default" : "cursor-grab active:cursor-grabbing"
          } ${
            isActive
              ? "bg-white/[0.04] border-white/[0.09]"
              : "bg-white/[0.02] border-white/[0.05]"
          }`}
        >
          {/* Left: Traffic Lights */}
          <div data-traffic-lights className="group/lights flex items-center gap-2 z-10">
            <button
              type="button"
              aria-label={`Close ${title}`}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer ${
                isActive ? "bg-[#ff5f57]" : "bg-white/20 group-hover/lights:bg-[#ff5f57]"
              }`}
            >
              <span className="opacity-0 group-hover/lights:opacity-100 text-[9px] font-bold text-black/70 leading-none">
                ×
              </span>
            </button>
            <button
              type="button"
              aria-label={`Minimize ${title}`}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                onMinimize();
              }}
              className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer ${
                isActive ? "bg-[#febc2e]" : "bg-white/20 group-hover/lights:bg-[#febc2e]"
              }`}
            >
              <span className="opacity-0 group-hover/lights:opacity-100 text-[9px] font-bold text-black/70 leading-none">
                −
              </span>
            </button>
            <button
              type="button"
              aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setIsMaximized((prev) => !prev);
              }}
              className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer ${
                isActive ? "bg-[#28c840]" : "bg-white/20 group-hover/lights:bg-[#28c840]"
              }`}
            >
              <span className="opacity-0 group-hover/lights:opacity-100 text-[8px] font-bold text-black/70 leading-none">
                +
              </span>
            </button>
          </div>

          {/* Center: Title */}
          <div
            className={`flex items-center gap-2 absolute left-1/2 -translate-x-1/2 font-sans font-medium text-[12.5px] tracking-tight pointer-events-none transition-colors ${
              isActive ? "text-white/90" : "text-white/45"
            }`}
          >
            <span className="flex items-center">{icon}</span>
            <span>{title}</span>
          </div>

          {/* Right spacer */}
          <div className="w-[52px]" />
        </div>

        {/* Body */}
        <div className="flex-1 p-6 md:p-7 overflow-y-auto w-full relative">
          {children}
        </div>
      </div>
    </m.div>
  );
}
