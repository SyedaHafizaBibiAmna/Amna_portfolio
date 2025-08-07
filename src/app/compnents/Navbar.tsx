// "use client";
// import Link from "next/link";
// import React, { useState } from "react";
// import NavLink from "./NavLink";
// import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
// import MenuOverlay from "./MenuOverlay";

// const navLinks = [
//   {
//     title: "Home",
//     href: "/",
//   },
//   {
//     title: "About",
//     href: "/about",
//   },
//   {
//     title: "Projects",
//     href: "/projects",
//   },
//   {
//     title: "Contact",
//     href: "/contact",
//   },
// ];

// const Navbar = () => {
//   const [navbarOpen, setNavbarOpen] = useState(false);

//   return (
//     <nav className="fixed w-full top-0 left-0 right-0 z-10 bg-slate-900 bg-opacity-100">
//   <div className="flex items-center justify-between border border-zinc-600 p-3 rounded-[9999px] mx-4 my-2">
//         {/* Left Part - Logo */}
//         <Link
//           href={"/"}
//           className="text-xl text-slate-300 cursor-pointer font-bold"
//         >
//           Syeda Hafiza <span className="text-slate-400 font-bold">Bibi Amna</span>
//         </Link>

//         {/* Mid Part - Navigation Links */}
//         <div className="hidden md:flex flex-row space-x-4">
//           {navLinks.map((link, index) => (
//             <NavLink key={index} href={link.href} title={link.title} />
//           ))}
//         </div>

//         {/* Right Part - Social Buttons */}
//         <div className="flex space-x-3 items-center">
//           {/* Added hidden class for mobile */}
//           <div className="hidden md:flex space-x-3">
//             <button 
//               className="text-white bg-blue-500 px-4 py-2 rounded-full hover:bg-blue-600"
//               onClick={() => window.open('https://linkedin.com', '_blank')}
//             >
//               Linkedin
//             </button>
//             <button 
//               className="border cursor-pointer border-gray-500 px-4 py-2 text-white rounded-full"
//               onClick={() => window.open('https://github.com', '_blank')}
//             >
//               Github
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             {!navbarOpen ? (
//               <button
//                 onClick={() => setNavbarOpen(true)}
//                 className="flex items-center px-3 py-2 rounded text-slate-200 hover:text-white"
//               >
//                 <Bars3Icon className="h-5 w-5" />
//               </button>
//             ) : (
//               <button
//                 onClick={() => setNavbarOpen(false)}
//                 className="flex items-center px-3 py-2 rounded text-slate-200 hover:text-white"
//               >
//                 <XMarkIcon className="h-5 w-5" />
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//       {navbarOpen ? <MenuOverlay links={navLinks} /> : null}
//     </nav>
//   );
// };

// export default Navbar;
"use client";
import Link from "next/link";
import React, { useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

// Define the NavLink component
const NavLink = ({ href, title }: { href: string; title: string }) => {
  return (
    <Link
      href={href}
      className="block py-2 pl-3 pr-4 text-[#ADB7BE] sm:text-xl rounded md:p-0 hover:text-white"
    >
      {title}
    </Link>
  );
};

// Define the MenuOverlay component
const MenuOverlay = ({ links }: { links: Array<{ title: string; path: string }> }) => {
  return (
    <ul className="flex flex-col py-4 items-center">
      {links.map((link, index) => (
        <li key={index}>
          <NavLink href={link.path} title={link.title} />
        </li>
      ))}
    </ul>
  );
};

// Main Navbar component
const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);

  const navLinks = [
    // {
    //   title: "Home",
    //   path: "/",
    // },
    {
      title: "About",
      path: "#about",
    },
    {
      title: "Projects",
      path: "#projects",
    },
    {
      title: "Contact",
      path: "#contact",
    },
  ];

  return (
    <nav className="fixed w-full top-0 left-0 right-0 z-50 bg-slate-900 bg-opacity-100">
      <div className="flex items-center justify-between border border-zinc-600 p-3 rounded-[9999px] mx-4 my-2">
        {/* Left Part - Logo */}
        <Link
          href={"/"}
          className="text-xl text-slate-200 cursor-pointer font-bold"
        >
          Syeda Hafiza <span className="text-slate-400 font-bold">Bibi Amna</span>
        </Link>

        {/* Mid Part - Navigation Links */}
        <div className="hidden md:flex flex-row space-x-4">
          {navLinks.map((link, index) => (
            <NavLink key={index} href={link.path} title={link.title} />
          ))}
        </div>

        {/* Right Part - Social Buttons */}
        <div className="flex space-x-3 items-center">
          {/* Added hidden class for mobile */}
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
    </nav>
  );
};

export default Navbar;