"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const wallpapers = [
  "/wallpaper-1.jpg",
  "/wallpaper-2.jpg",
  "/wallpaper-3.jpg",
  "/wallpaper-4.jpg",
  "/wallpaper-5.jpg",
  "/wallpaper-6.jpg",
  "/wallpaper-7.jpg",
  "/wallpaper-8.jpg",
  "/wallpaper-9.jpg",
  "/wallpaper-10.jpg",
  "/wallpaper-11.jpg",
  "/wallpaper-12.jpg",
  "/wallpaper-13.jpg"
];

export default function WallpaperBackground() {
  const [currentWallpaperIndex, setCurrentWallpaperIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWallpaperIndex((prev) => (prev + 1) % wallpapers.length);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0a0a0c] select-none pointer-events-none">
      <Image
        src={wallpapers[currentWallpaperIndex]}
        alt="Desktop Wallpaper"
        fill
        sizes="100vw"
        priority
        className="object-cover opacity-85 transition-opacity duration-1000 scale-[1.02]"
      />
      {/* Balanced atmospheric scrim so MenuBar, Widgets, and Windows stay legible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(10,10,14,0.18) 0%, rgba(10,10,14,0.52) 65%, rgba(8,8,12,0.82) 100%)",
        }}
      />
      {/* Subtle top-edge scrim for MenuBar legibility */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent" />
    </div>
  );
}
