"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

// NavLink and MenuOverlay remain unchanged...

const NavLink = ({ href, title }: { href: string; title: string }) => (
  <Link
    href={href}
    className="block py-2 pl-3 pr-4 text-[#ADB7BE] sm:text-xl rounded md:p-0 hover:text-white"
  >
    {title}
  </Link>
);

const MenuOverlay = ({ links }: { links: Array<{ title: string; path: string }> }) => (
  <ul className="flex flex-col py-4 items-center">
    {links.map((link, index) => (
      <li key={index}>
        <NavLink href={link.path} title={link.title} />
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);

  const navLinks = [
    { title: "About", path: "#about" },
    { title: "Projects", path: "#projects" },
    { title: "Contact", path: "#contact" },
  ];

  return (
    <nav className="fixed w-full top-0 left-0 right-0 z-50 bg-slate-900 bg-opacity-100">
      <div className="flex items-center justify-between border border-zinc-600 p-3 rounded-[9999px] mx-4 my-2">
        {/* Left Part - Animated Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-blue-400 via-purple-500 to-pink-400 shadow-xl border-4 border-white/20 overflow-visible">
            <svg width="44" height="44" viewBox="0 0 60 60" fill="none" className="absolute animate-spin-slow">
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
            <span className="relative z-10 text-white text-2xl font-black drop-shadow-lg select-none animate-bounce">A</span>
            <span className="absolute w-16 h-16 rounded-full bg-pink-400 opacity-20 blur-2xl animate-pulse"></span>
            <span className="absolute w-20 h-20 border-2 border-blue-400 rounded-full opacity-30 animate-ping-slow"></span>
          </span>
          {/* <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent font-extrabold text-xl tracking-widest group-hover:scale-105 transition-transform">
            Syeda Hafiza Bibi Amna Portfolio
          </span> */}
        </Link>

        {/* Mid Part - Navigation Links */}
        <div className="hidden md:flex flex-row space-x-4">
          {navLinks.map((link, index) => (
            <NavLink key={index} href={link.path} title={link.title} />
          ))}
        </div>

        {/* Right Part - Social Buttons */}
        <div className="flex space-x-3 items-center">
          <div className="hidden md:flex space-x-3">
            <button
              className="text-white bg-blue-500 px-4 py-2 rounded-full hover:bg-blue-600"
              onClick={() => window.open('https://www.linkedin.com/in/syeda-hafiza-bibi-amna-461a2a280/', '_blank')}
            >
              LinkedIn
            </button>
            <button
              className="border cursor-pointer border-gray-500 px-4 py-2 text-white rounded-full"
              onClick={() => window.open('https://github.com/SyedaHafizaBibiAmna', '_blank')}
            >
              Github
            </button>
          </div>
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            {!navbarOpen ? (
              <button
                onClick={() => setNavbarOpen(true)}
                className="flex items-center px-3 py-2 rounded text-slate-200 hover:text-white"
              >
                <Bars3Icon className="h-5 w-5" />
              </button>
            ) : (
              <button
                onClick={() => setNavbarOpen(false)}
                className="flex items-center px-3 py-2 rounded text-slate-200 hover:text-white"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </div>
      {navbarOpen ? <MenuOverlay links={navLinks} /> : null}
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
      `}</style>
    </nav>
  );
};

export default Navbar;