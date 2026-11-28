"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { useDesktop } from "@/context/DesktopContext";
import { DEFAULT_DOCK_ITEMS } from "@/data/dockItems";
import MacOSIcon from "./MacOSIcon";

interface DockProps {
  onResumeDownload: () => void;
}

function DockIcon({ item }: { item: (typeof DEFAULT_DOCK_ITEMS)[0] }) {
  return (
    <div className="pointer-events-none flex items-center justify-center">
      <MacOSIcon id={item.id} size={46} />
    </div>
  );
}

export default function Dock({ onResumeDownload }: DockProps) {
  const {
    openWindows,
    activeWindow,
    minimizedWindows,
    openWindow,
    minimizeWindow,
    trashedDockItems,
    trashDockItem,
    openWindow: openTrash,
  } = useDesktop();

  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overTrash, setOverTrash] = useState(false);

  const visibleItems = DEFAULT_DOCK_ITEMS.filter(
    (item) => !trashedDockItems.includes(item.id)
  );

  const hasTrash = trashedDockItems.length > 0;

  const handleDockClick = (itemId: string) => {
    const isOpen = openWindows.includes(itemId);
    const isMinimized = minimizedWindows.includes(itemId);
    const isActive = activeWindow === itemId;

    if (isOpen && isActive && !isMinimized) {
      minimizeWindow(itemId);
    } else {
      openWindow(itemId);
    }
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggingId(id);
    e.dataTransfer.setData("dockItemId", id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setOverTrash(false);
  };

  const handleTrashDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setOverTrash(true);
  };

  const handleTrashDragLeave = () => setOverTrash(false);

  const handleTrashDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("dockItemId");
    if (id) trashDockItem(id);
    setOverTrash(false);
    setDraggingId(null);
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)]">
      {/* Extra top padding prevents tooltips from being clipped on horizontal scroll */}
      <div
        className="overflow-x-auto pt-12 pb-1 px-2"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
      >
        <div
          className="px-3 py-2.5 rounded-[22px] flex items-end gap-1.5 w-max relative"
          style={{
            background: "rgba(22, 22, 28, 0.62)",
            backdropFilter: "blur(36px) saturate(190%)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.14), 0 18px 44px rgba(0, 0, 0, 0.52)",
          }}
        >
          {/* Dock items */}
          {visibleItems.map((item) => {
            const isOpen = openWindows.includes(item.id);
            const isActive = activeWindow === item.id;
            const isMinimized = minimizedWindows.includes(item.id);
            const isDragging = draggingId === item.id;

            return (
              <div
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, item.id)}
                onDragEnd={handleDragEnd}
                className={`relative group flex flex-col items-center shrink-0 w-[56px] ${
                  isDragging ? "opacity-30" : "opacity-100"
                }`}
              >
                {/* Tooltip Label */}
                <div className="absolute -top-11 left-1/2 -translate-x-1/2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 ease-out pointer-events-none z-[100]">
                  <div className="bg-[#18181f]/95 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap">
                    <span className="text-white text-[11.5px] font-medium">{item.label}</span>
                  </div>
                </div>

                <m.button
                  type="button"
                  aria-label={item.label}
                  onClick={() => handleDockClick(item.id)}
                  whileHover={{ scale: 1.18, y: -6 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 460, damping: 28 }}
                  className="w-12 h-12 rounded-[13px] flex items-center justify-center bg-transparent cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  <DockIcon item={item} />
                </m.button>

                {/* Active indicator dot */}
                <div
                  className={`h-1 w-1 rounded-full mt-1 transition-all duration-200 ${
                    isOpen
                      ? isActive && !isMinimized
                        ? "bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)] w-2"
                        : "bg-white/45"
                      : "opacity-0"
                  }`}
                />
              </div>
            );
          })}

          {/* Separator */}
          <div className="w-[1px] h-9 bg-white/15 mx-1.5 self-center shrink-0" />

          {/* Resume */}
          <div className="relative group flex flex-col items-center shrink-0 w-[56px]">
            <div className="absolute -top-11 left-1/2 -translate-x-1/2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 ease-out pointer-events-none z-[100]">
              <div className="bg-[#18181f]/95 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap">
                <span className="text-white text-[11.5px] font-medium">Download Resume</span>
              </div>
            </div>

            <m.button
              type="button"
              aria-label="Download Resume"
              onClick={onResumeDownload}
              whileHover={{ scale: 1.18, y: -6 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 460, damping: 28 }}
              className="w-12 h-12 rounded-[13px] flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <MacOSIcon id="resume" size={46} />
            </m.button>
            <div className="h-1 w-1 rounded-full mt-1 opacity-0" />
          </div>

          {/* Trash separator */}
          <div className="w-[1px] h-9 bg-white/15 mx-1.5 self-center shrink-0" />

          {/* Trash drop target */}
          <div
            onDragOver={handleTrashDragOver}
            onDragLeave={handleTrashDragLeave}
            onDrop={handleTrashDrop}
            className="relative group flex flex-col items-center shrink-0 w-[56px]"
          >
            <div className="absolute -top-11 left-1/2 -translate-x-1/2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 ease-out pointer-events-none z-[100]">
              <div className="bg-[#18181f]/95 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg shadow-xl whitespace-nowrap">
                <span className="text-white text-[11.5px] font-medium">
                  {overTrash ? "Move to Trash" : "Trash"}
                </span>
              </div>
            </div>

            <m.button
              type="button"
              aria-label="Trash"
              onClick={() => openTrash("trash")}
              whileHover={{ scale: 1.18, y: -6 }}
              whileTap={{ scale: 0.94 }}
              animate={overTrash ? { scale: 1.28, y: -8 } : {}}
              transition={{ type: "spring", stiffness: 440, damping: 24 }}
              className={`w-12 h-12 rounded-[13px] flex items-center justify-center bg-transparent relative focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${
                overTrash ? "ring-2 ring-red-400/70" : ""
              }`}
            >
              <div className="pointer-events-none flex items-center justify-center">
                <MacOSIcon id={hasTrash ? "trash-full" : "trash-empty"} size={46} />
              </div>
              {overTrash && (
                <div className="absolute inset-0 rounded-[13px] bg-red-500/20 animate-pulse" />
              )}
            </m.button>
            <div className="h-1 w-1 rounded-full mt-1 opacity-0" />
          </div>
        </div>
      </div>

      {draggingId && (
        <m.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] text-white/55"
        >
          Drag to Trash to remove →
        </m.div>
      )}
    </div>
  );
}
