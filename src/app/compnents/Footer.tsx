"use client";
import React from "react";

const Footer = () => {
  return (
    <footer className="footer border-t border-t-[#33353F] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-inner z-10">
      <div className="container mx-auto p-8 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Animated Logo */}
        <span className="flex items-center gap-3 text-2xl font-extrabold tracking-widest">
          <span className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-blue-400 via-purple-500 to-pink-400 shadow-2xl border-4 border-white/20 overflow-visible">
            {/* Animated SVG Glow */}
            <svg width="60" height="60" viewBox="0 0 60 60" fill="none" className="absolute animate-spin-slow">
              <circle
                cx="30"
                cy="30"
                r="24"
                stroke="url(#paint0_linear)"
                strokeWidth="4"
                strokeDasharray="8 8"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="paint0_linear" x1="0" y1="0" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#60A5FA" />
                  <stop offset="0.5" stopColor="#A78BFA" />
                  <stop offset="1" stopColor="#F472B6" />
                </linearGradient>
              </defs>
            </svg>
            {/* Pulsing "A" */}
            <span className="relative z-10 text-white text-4xl font-black drop-shadow-lg select-none animate-bounce">A</span>
            {/* Animated Glow */}
            <span className="absolute w-24 h-24 rounded-full bg-pink-400 opacity-20 blur-2xl animate-pulse"></span>
            {/* Extra animated ring */}
            <span className="absolute w-28 h-28 border-2 border-blue-400 rounded-full opacity-30 animate-ping-slow"></span>
          </span>
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent drop-shadow-lg animate-gradient-x">
            Amna Portfolio
          </span>
        </span>
        <p className="text-slate-300 text-center md:text-right text-sm md:text-base">
          &copy; {new Date().getFullYear()} Syeda Hafiza Bibi Amna. All rights reserved.
        </p>
      </div>
      {/* Custom Animations */}
      <style jsx>{`
        .animate-spin-slow {
          animation: spin 6s linear infinite;
        }
        .animate-ping-slow {
          animation: ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        @keyframes spin {
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes ping {
          75%, 100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease-in-out infinite;
        }
        @keyframes gradient-x {
          0%, 100% {
            background-position: left center;
          }
          50% {
            background-position: right center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;