"use client";

import { useState, useEffect } from "react";

const CITIES = [
  { name: "New Delhi", tz: "Asia/Kolkata" },
  { name: "New York", tz: "America/New_York" },
  { name: "London", tz: "Europe/London" },
  { name: "Tokyo", tz: "Asia/Tokyo" },
];

function getTimeInZone(tz: string) {
  return new Date().toLocaleTimeString("en-US", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function getDayLabel(tz: string) {
  const now = new Date();
  const local = new Date(now.toLocaleString("en-US", { timeZone: tz }));
  const today = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const diff = local.getDate() - today.getDate();
  if (diff === 0) return "Today";
  if (diff === 1 || diff === -30 || diff === -29 || diff === -28) return "Tomorrow";
  return "Yesterday";
}

export default function DesktopWidgets() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const year = now.getFullYear();
  const month = now.getMonth();
  const date = now.getDate();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <aside
      aria-label="Desktop widgets"
      className="fixed right-5 top-[46px] hidden lg:flex flex-col gap-3 pointer-events-auto z-10 w-[212px]"
    >
      {/* Calendar Widget */}
      <div
        className="rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)] select-none"
        style={{
          background: "rgba(22, 22, 28, 0.68)",
          backdropFilter: "blur(32px) saturate(180%)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <div className="flex items-center justify-between px-4 pt-3 pb-2 border-b border-white/[0.06]">
          <span className="text-[#ff5f57] font-semibold text-[11px] uppercase tracking-wider">
            {monthNames[month]}
          </span>
          <span className="text-white/45 text-[11px] font-mono tabular-nums">{year}</span>
        </div>

        <div className="grid grid-cols-7 px-2.5 pt-2.5 pb-1">
          {dayNames.map((d, i) => (
            <div
              key={`${d}-${i}`}
              className={`text-center text-[10px] font-medium pb-1 ${
                i === 0 || i === 6 ? "text-white/30" : "text-white/50"
              }`}
            >
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 px-2.5 pb-3 gap-y-0.5">
          {cells.map((d, i) => {
            const isToday = d === date;
            const colIdx = i % 7;
            const isWeekend = colIdx === 0 || colIdx === 6;
            return (
              <div
                key={i}
                className={`h-6 w-6 mx-auto flex items-center justify-center rounded-full text-[11px] font-medium tabular-nums ${
                  isToday
                    ? "bg-accent text-[#0a0a0c] font-bold shadow-[0_0_10px_rgba(232,255,71,0.35)]"
                    : isWeekend
                    ? "text-white/35"
                    : "text-white/80"
                }`}
              >
                {d || ""}
              </div>
            );
          })}
        </div>
      </div>

      {/* World Clock Widget */}
      <div
        className="rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)] select-none px-4 py-3.5"
        style={{
          background: "rgba(22, 22, 28, 0.68)",
          backdropFilter: "blur(32px) saturate(180%)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <p className="text-white/45 text-[10px] font-semibold uppercase tracking-widest mb-3">
          World Clock
        </p>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3">
          {CITIES.map((city) => {
            const time = getTimeInZone(city.tz);
            const label = getDayLabel(city.tz);
            return (
              <div key={city.name} className="flex flex-col">
                <span className="text-white/55 text-[10.5px] font-medium truncate">
                  {city.name}
                </span>
                <span className="text-white font-semibold text-[15px] leading-tight tabular-nums mt-0.5">
                  {time}
                </span>
                <span className="text-white/35 text-[9.5px]">{label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
