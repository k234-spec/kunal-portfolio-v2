"use client";

import { useState, useEffect, useRef } from "react";
import { m, AnimatePresence } from "framer-motion";
import {
  Wifi,
  Bluetooth,
  Radio,
  Moon,
  Music,
  Volume2,
  Sun,
  Clock,
  Monitor,
  Keyboard,
  Mic,
  SkipBack,
  Play,
  SkipForward,
} from "lucide-react";

export default function ControlCenter() {
  const [open, setOpen] = useState(false);
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(true);
  const [airdrop, setAirdrop] = useState(false);
  const [volume, setVolume] = useState(62);
  const [brightness, setBrightness] = useState(80);
  const [focusMode, setFocusMode] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const Toggle = ({
    on,
    onClick,
    icon,
    label,
    color = "#2563eb",
  }: {
    on: boolean;
    onClick: () => void;
    icon: React.ReactNode;
    label: string;
    color?: string;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col gap-1 items-start rounded-xl p-2.5 transition-all active:scale-95"
      style={{
        background: on ? color : "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.1)",
        minHeight: 64,
      }}
    >
      <span className="text-white">{icon}</span>
      <span className="text-white text-[11px] font-semibold leading-tight mt-0.5">{label}</span>
      <span className="text-white/65 text-[9.5px]">{on ? "On" : "Off"}</span>
    </button>
  );

  const Slider = ({
    value,
    onChange,
    icon,
    label,
  }: {
    value: number;
    onChange: (v: number) => void;
    icon: React.ReactNode;
    label: string;
  }) => (
    <div
      className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
      style={{
        background: "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <span className="text-white/75 shrink-0">{icon}</span>
      <input
        type="range"
        aria-label={label}
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 accent-white h-1 cursor-pointer"
      />
    </div>
  );

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-white/80 hover:text-white hover:bg-white/10 rounded-md transition-colors px-1.5 h-[22px]"
        title="Control Center"
        aria-label="Control Center"
      >
        <svg viewBox="0 0 18 18" className="w-[14px] h-[14px] fill-current">
          <rect x="1" y="2" width="16" height="6" rx="3" fillOpacity="0.85" />
          <circle cx="13" cy="5" r="2" fill="#101014" />
          <rect x="1" y="10" width="16" height="6" rx="3" fillOpacity="0.45" />
          <circle cx="5" cy="13" r="2" fill="#ffffff" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-[30px] w-[280px] rounded-2xl p-3 flex flex-col gap-2 z-[200] shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            style={{
              background: "rgba(24, 24, 30, 0.88)",
              backdropFilter: "blur(36px) saturate(180%)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <div className="grid grid-cols-3 gap-2">
              <Toggle on={wifi} onClick={() => setWifi(!wifi)} icon={<Wifi size={16} />} label="Wi-Fi" />
              <Toggle on={bluetooth} onClick={() => setBluetooth(!bluetooth)} icon={<Bluetooth size={16} />} label="Bluetooth" />
              <Toggle on={airdrop} onClick={() => setAirdrop(!airdrop)} icon={<Radio size={16} />} label="AirDrop" color="#0284c7" />
            </div>

            <button
              type="button"
              onClick={() => setFocusMode(!focusMode)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all"
              style={{
                background: focusMode ? "rgba(109, 40, 217, 0.72)" : "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <Moon size={16} className="text-white" />
              <div className="flex flex-col items-start">
                <span className="text-white text-[11.5px] font-semibold">Focus</span>
                <span className="text-white/60 text-[9.5px]">{focusMode ? "On" : "Off"}</span>
              </div>
            </button>

            <div
              className="flex items-center gap-3 rounded-xl px-3 py-2.5"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FA586A] to-[#FC3C44] flex items-center justify-center shrink-0 shadow">
                <Music size={16} className="text-white" />
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <span className="text-white text-[11.5px] font-semibold truncate">Kunal&apos;s Playlist</span>
                <span className="text-white/50 text-[10px]">Apple Music</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/75">
                <SkipBack size={13} />
                <Play size={14} fill="currentColor" />
                <SkipForward size={13} />
              </div>
            </div>

            <Slider value={volume} onChange={setVolume} icon={<Volume2 size={15} />} label="Volume" />
            <Slider value={brightness} onChange={setBrightness} icon={<Sun size={15} />} label="Display brightness" />

            <div className="grid grid-cols-4 gap-2 mt-0.5">
              {[
                { icon: <Clock size={15} />, label: "Timer" },
                { icon: <Monitor size={15} />, label: "Display" },
                { icon: <Keyboard size={15} />, label: "Keyboard" },
                { icon: <Mic size={15} />, label: "Mic" },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="flex flex-col items-center gap-1 rounded-xl py-2 text-white/80 hover:text-white transition-colors hover:bg-white/10"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  {item.icon}
                  <span className="text-white/60 text-[9px]">{item.label}</span>
                </button>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
