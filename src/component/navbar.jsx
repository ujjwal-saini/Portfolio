import React, { useContext, useState } from "react";
import { AuthContext } from "../middleware/context";

function AppNavbar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const { darkMode, setDarkMode } = useContext(AuthContext);

  const navButtons = [
    { name: "Home" },
    { name: "About" },
    { name: "Skill" },
    { name: "Project" },
    { name: "Experience" },
    { name: "Contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50  py-4 shadow-md transition duration-300
      ${darkMode ? "bg-gradient-to-r from-black via-gray-900 to-black text-white" : "bg-white text-black"}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        <a href="#Home" className="text-3xl font-bold">
          Portfolio
        </a>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Nav Links */}
        <div className={`absolute lg:static top-20 left-0 w-full lg:w-auto flex flex-col lg:flex-row items-center gap-4 lg:flex
            transition-all duration-300 ${menuOpen ? "flex" : "hidden lg:flex"}
            ${darkMode ? " lg:bg-transparent" : "bg-white lg:bg-transparent"}p-5 lg:p-0`}>
          {navButtons.map((item, index) => (
            <a
              key={index}
              href={`#${item.name}`}
              onClick={() => {
                setActiveIndex(index);
                setMenuOpen(false);
              }}
              className={`px-4 py-2 rounded-lg transition duration-300 
                ${activeIndex === index
                  ? "relative"
                  : darkMode
                    ? "text-white"
                    : "text-black"}`}>
              {item.name}
              {activeIndex === index && (
                <span className="absolute -bottom-4 left-0 w-full  h-0.5 bg-purple-800 mx-auto transition-all duration-500"></span>
              )}
            </a>
          ))}

          {/* Dark Mode Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`
              px-4 py-2 rounded-lg transition duration-300
              ${darkMode
                ? "bg-white text-black"
                : "bg-black text-white"
              }
            `}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default AppNavbar;