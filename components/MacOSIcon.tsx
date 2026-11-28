"use client";

import React from "react";

export type MacOSIconId =
  | "finder"
  | "safari"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "photos"
  | "spotify"
  | "certs"
  | "contact"
  | "resume"
  | "trash-empty"
  | "trash-full";

interface MacOSIconProps {
  id: MacOSIconId | string;
  size?: number;
  className?: string;
}

/**
 * Crisp, latest macOS (Sonoma/Sequoia) squircle vector icons.
 * Renders cleanly at both 16px titlebar size and 48-56px Dock/Finder size.
 */
export default function MacOSIcon({ id, size = 48, className = "" }: MacOSIconProps) {
  const uid = `macos-${id}-${size}`;

  const renderIcon = () => {
    switch (id) {
      case "finder":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60C3FF" />
                <stop offset="100%" stopColor="#1D6FF2" />
              </linearGradient>
              <linearGradient id={`${uid}-face`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F5FAFF" />
                <stop offset="100%" stopColor="#D6E9FF" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            {/* Right light-ice half of Finder face */}
            <path
              d="M34 2 H47 A15 15 0 0 1 62 17 V47 A15 15 0 0 1 47 62 H31 C27 46 28 32 34 2 Z"
              fill={`url(#${uid}-face)`}
            />
            {/* Center divider nose line */}
            <path d="M33.5 16 C30 28 29 36 33.5 41 H28" fill="none" stroke="#18499C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Eyes */}
            <rect x="18" y="21" width="3.5" height="7" rx="1.75" fill="#0F2D66" />
            <rect x="42.5" y="21" width="3.5" height="7" rx="1.75" fill="#0F2D66" />
            {/* Smile */}
            <path d="M18.5 43.5 C24 49 40 49 45.5 43.5" fill="none" stroke="#0F2D66" strokeWidth="2.6" strokeLinecap="round" />
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          </svg>
        );

      case "safari":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-frame`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E4E7EC" />
              </linearGradient>
              <radialGradient id={`${uid}-dial`} cx="50%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#5CE1FF" />
                <stop offset="55%" stopColor="#1D9BF0" />
                <stop offset="100%" stopColor="#0A54C2" />
              </radialGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-frame)`} />
            <circle cx="32" cy="32" r="23" fill={`url(#${uid}-dial)`} />
            {/* Compass tick ring */}
            <circle cx="32" cy="32" r="19.5" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" strokeDasharray="1.5 3.6" />
            {/* Needle */}
            <g transform="rotate(42 32 32)">
              <polygon points="32,14 36,32 28,32" fill="#FF3B30" />
              <polygon points="32,50 36,32 28,32" fill="#FFFFFF" />
              <circle cx="32" cy="32" r="2.2" fill="#D1D5DB" />
            </g>
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
          </svg>
        );

      case "about":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3B4256" />
                <stop offset="100%" stopColor="#191D28" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            <circle cx="32" cy="24" r="9.5" fill="#F3F4F6" />
            <path d="M16 49 C16 39.5 23 36 32 36 C41 36 48 39.5 48 49" fill="#F3F4F6" />
            <circle cx="46" cy="18" r="4" fill="#28C840" stroke="#191D28" strokeWidth="2" />
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>
        );

      case "skills":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bezel`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D4D7DD" />
                <stop offset="100%" stopColor="#8E94A0" />
              </linearGradient>
              <linearGradient id={`${uid}-screen`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1D1F24" />
                <stop offset="100%" stopColor="#0E0F12" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bezel)`} />
            <rect x="6" y="6" width="52" height="52" rx="11.5" fill={`url(#${uid}-screen)`} />
            <path d="M16 21 L25 27.5 L16 34" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="28" y="32" width="12" height="3.2" rx="1.6" fill="#E8FF47" />
          </svg>
        );

      case "projects":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1E3A8A" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            <path d="M32 14 L50 24 L32 34 L14 24 Z" fill="rgba(255,255,255,0.95)" />
            <path d="M14 32 L32 42 L50 32" fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 40 L32 50 L50 40" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          </svg>
        );

      case "experience":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id={`${uid}-ribbon`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            <path
              d="M44 15 L23 35 L16 29 L13 31.5 L21 39 L13 46.5 L16 49 L23 43 L44 50 L49 47 V18 Z M42 23 V42 L29 32.5 Z"
              fill={`url(#${uid}-ribbon)`}
            />
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </svg>
        );

      case "education":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF9F0A" />
                <stop offset="100%" stopColor="#E05A00" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            <path d="M15 21 C22 19 28 20.5 31 23 V46 C27 43.5 21 42.5 15 44 Z" fill="rgba(255,255,255,0.95)" />
            <path d="M49 21 C42 19 36 20.5 33 23 V46 C37 43.5 43 42.5 49 44 Z" fill="rgba(255,255,255,0.82)" />
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          </svg>
        );

      case "photos":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#ECEEF2" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            {/* Classic macOS Photos 8-petal translucent pinwheel */}
            <g opacity="0.88">
              <rect x="27" y="10" width="10" height="19" rx="5" fill="#FF9500" />
              <rect x="27" y="10" width="10" height="19" rx="5" fill="#FFCC00" transform="rotate(45 32 32)" />
              <rect x="27" y="10" width="10" height="19" rx="5" fill="#34C759" transform="rotate(90 32 32)" />
              <rect x="27" y="10" width="10" height="19" rx="5" fill="#32ADE6" transform="rotate(135 32 32)" />
              <rect x="27" y="10" width="10" height="19" rx="5" fill="#007AFF" transform="rotate(180 32 32)" />
              <rect x="27" y="10" width="10" height="19" rx="5" fill="#AF52DE" transform="rotate(225 32 32)" />
              <rect x="27" y="10" width="10" height="19" rx="5" fill="#FF2D55" transform="rotate(270 32 32)" />
              <rect x="27" y="10" width="10" height="19" rx="5" fill="#FF3B30" transform="rotate(315 32 32)" />
            </g>
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
          </svg>
        );

      case "spotify":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FA586A" />
                <stop offset="100%" stopColor="#FC3C44" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            <path
              d="M25 41.5 V20.5 L45 16.5 V37.5"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse cx="21" cy="42.5" rx="5.5" ry="4.2" fill="#FFFFFF" />
            <ellipse cx="41" cy="38.5" rx="5.5" ry="4.2" fill="#FFFFFF" />
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
          </svg>
        );

      case "certs":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-back`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#65B8FF" />
                <stop offset="100%" stopColor="#3586E8" />
              </linearGradient>
              <linearGradient id={`${uid}-front`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#89CEFF" />
                <stop offset="100%" stopColor="#4CA0F8" />
              </linearGradient>
            </defs>
            {/* macOS Sequoia Folder */}
            <path
              d="M6 16 C6 12.7 8.7 10 12 10 H24 C26 10 27.5 11.2 29 13 L31 15 H52 C55.3 15 58 17.7 58 21 V26 H6 Z"
              fill={`url(#${uid}-back)`}
            />
            <rect x="6" y="20" width="52" height="34" rx="7" fill={`url(#${uid}-front)`} />
            <line x1="8" y1="22" x2="56" y2="22" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
          </svg>
        );

      case "contact":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4BC3FF" />
                <stop offset="100%" stopColor="#146AF0" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            <rect x="13" y="19" width="38" height="26" rx="4.5" fill="#FFFFFF" />
            <path d="M14 21 L32 34.5 L50 21" fill="none" stroke="#146AF0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.32)" strokeWidth="1" />
          </svg>
        );

      case "resume":
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#E5E7EB" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#${uid}-bg)`} />
            <path d="M19 14 H37 L46 23 V50 H19 Z" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="1.5" />
            <path d="M37 14 V23 H46" fill="#E5E7EB" />
            <rect x="24" y="28" width="16" height="2.6" rx="1.3" fill="#1F2937" />
            <rect x="24" y="34" width="16" height="2.2" rx="1.1" fill="#9CA3AF" />
            <rect x="24" y="39" width="12" height="2.2" rx="1.1" fill="#9CA3AF" />
            <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
          </svg>
        );

      case "trash-full":
      case "trash-empty":
      default: {
        const isFull = id === "trash-full";
        return (
          <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
            <defs>
              <linearGradient id={`${uid}-bin`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#A6ADB8" />
                <stop offset="50%" stopColor="#ECEFF4" />
                <stop offset="100%" stopColor="#949BA6" />
              </linearGradient>
            </defs>
            {isFull && (
              <>
                <rect x="20" y="10" width="14" height="14" rx="2" fill="#F9FAFB" transform="rotate(-14 27 17)" />
                <rect x="30" y="11" width="14" height="14" rx="2" fill="#E5E7EB" transform="rotate(12 37 18)" />
              </>
            )}
            <path d="M16 19 H48 L44.5 52 C44.2 54.3 42.3 56 40 56 H24 C21.7 56 19.8 54.3 19.5 52 Z" fill={`url(#${uid}-bin)`} />
            <ellipse cx="32" cy="19" rx="16" ry="3.5" fill="#4B5563" stroke="#E5E7EB" strokeWidth="1.5" />
            <line x1="25" y1="27" x2="26" y2="49" stroke="rgba(0,0,0,0.14)" strokeWidth="2" strokeLinecap="round" />
            <line x1="32" y1="27" x2="32" y2="49" stroke="rgba(0,0,0,0.14)" strokeWidth="2" strokeLinecap="round" />
            <line x1="39" y1="27" x2="38" y2="49" stroke="rgba(0,0,0,0.14)" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      }
    }
  };

  return (
    <span className="inline-flex items-center justify-center shrink-0 drop-shadow-[0_4px_10px_rgba(0,0,0,0.38)]">
      {renderIcon()}
    </span>
  );
}
