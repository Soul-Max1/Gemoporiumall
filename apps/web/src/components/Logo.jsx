import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-3 shrink-0 group ${className}`}>
      {/* Logo SVG Container */}
      <div className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14">
        {/* SVG Logo with Crown and Gemstone G */}
        <svg
          viewBox="0 0 120 140"
          className="w-full h-full drop-shadow-lg"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Dark Navy Starry Background */}
          <defs>
            <radialGradient id="starBg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" style={{ stopColor: '#1a2a4a', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#0f1a2e', stopOpacity: 1 }} />
            </radialGradient>
          </defs>

          {/* Background Circle */}
          <circle cx="60" cy="70" r="58" fill="url(#starBg)" />

          {/* Stars */}
          <circle cx="20" cy="25" r="1.5" fill="#D4AF37" opacity="0.8" />
          <circle cx="100" cy="30" r="1" fill="#D4AF37" opacity="0.6" />
          <circle cx="15" cy="80" r="1.2" fill="#D4AF37" opacity="0.7" />
          <circle cx="105" cy="85" r="1" fill="#D4AF37" opacity="0.5" />
          <circle cx="30" cy="110" r="1.5" fill="#D4AF37" opacity="0.8" />
          <circle cx="90" cy="115" r="1.2" fill="#D4AF37" opacity="0.6" />
          <circle cx="50" cy="20" r="1" fill="#D4AF37" opacity="0.7" />
          <circle cx="70" cy="115" r="1.3" fill="#D4AF37" opacity="0.7" />

          {/* Tree-shaped G with Gemstones */}
          {/* G outline - tree shape */}
          <g id="gemstone-g">
            {/* Main G body - tree-like structure */}
            <path
              d="M 45 50 Q 35 50 35 65 L 35 85 Q 35 100 50 100 L 65 100 Q 75 100 75 90 L 75 75 L 55 75 L 55 85 Q 55 90 50 90 Q 40 90 40 85 L 40 65 Q 40 55 50 55 Q 60 55 65 60"
              fill="none"
              stroke="#D4AF37"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Gemstone decorations - colorful circles */}
            {/* Ruby red */}
            <circle cx="45" cy="60" r="3.5" fill="#E63946" opacity="0.9" />
            <circle cx="55" cy="65" r="3" fill="#E63946" opacity="0.8" />

            {/* Sapphire blue */}
            <circle cx="50" cy="75" r="3.5" fill="#457B9D" opacity="0.9" />
            <circle cx="60" cy="80" r="3" fill="#457B9D" opacity="0.8" />

            {/* Emerald green */}
            <circle cx="45" cy="85" r="3.5" fill="#2A9D8F" opacity="0.9" />
            <circle cx="55" cy="90" r="3" fill="#2A9D8F" opacity="0.8" />

            {/* Citrine yellow */}
            <circle cx="65" cy="70" r="3" fill="#F4D35E" opacity="0.9" />

            {/* Amethyst purple */}
            <circle cx="50" cy="55" r="2.5" fill="#9D4EDD" opacity="0.8" />
          </g>

          {/* Crown above G */}
          <g id="crown" transform="translate(60, 25)">
            {/* Crown base band */}
            <ellipse cx="0" cy="0" rx="18" ry="6" fill="#D4AF37" opacity="0.95" />
            <ellipse cx="0" cy="0" rx="18" ry="5" fill="#E8C547" opacity="0.8" />

            {/* Crown points - 5 peaks */}
            {/* Center peak */}
            <path
              d="M 0 -5 L -3 -15 L 3 -15 Z"
              fill="#D4AF37"
              opacity="0.95"
            />
            <path
              d="M -1 -5 L -2 -14 L 2 -14 Z"
              fill="#E8C547"
              opacity="0.8"
            />

            {/* Left-center peak */}
            <path
              d="M -8 -3 L -12 -12 L -4 -10 Z"
              fill="#D4AF37"
              opacity="0.9"
            />
            <path
              d="M -7 -2 L -11 -11 L -5 -9 Z"
              fill="#E8C547"
              opacity="0.75"
            />

            {/* Right-center peak */}
            <path
              d="M 8 -3 L 12 -12 L 4 -10 Z"
              fill="#D4AF37"
              opacity="0.9"
            />
            <path
              d="M 7 -2 L 11 -11 L 5 -9 Z"
              fill="#E8C547"
              opacity="0.75"
            />

            {/* Left peak */}
            <path
              d="M -14 0 L -16 -8 L -10 -6 Z"
              fill="#D4AF37"
              opacity="0.85"
            />
            <path
              d="M -13 1 L -15 -7 L -11 -5 Z"
              fill="#E8C547"
              opacity="0.7"
            />

            {/* Right peak */}
            <path
              d="M 14 0 L 16 -8 L 10 -6 Z"
              fill="#D4AF37"
              opacity="0.85"
            />
            <path
              d="M 13 1 L 15 -7 L 11 -5 Z"
              fill="#E8C547"
              opacity="0.7"
            />

            {/* Center jewel */}
            <circle cx="0" cy="-2" r="2.5" fill="#F4D35E" opacity="0.95" />
            <circle cx="0" cy="-2" r="1.5" fill="#FFE66D" opacity="0.8" />
          </g>
        </svg>

        {/* Hover glow effect */}
        <div className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <span className="font-serif font-bold text-lg md:text-xl text-primary tracking-wider leading-none">
          GEMPORIUMALL
        </span>
        <span className="text-[10px] text-primary/70 uppercase tracking-[0.2em] leading-none mt-1 hidden sm:block">
          Luxury & Elegance
        </span>
      </div>
    </Link>
  );
}