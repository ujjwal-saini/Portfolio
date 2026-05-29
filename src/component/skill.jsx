import React, { useContext } from "react";
import { AuthContext } from "../middleware/context";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
} from "react-icons/fa";
import { BiLogoBootstrap } from "react-icons/bi";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
} from "react-icons/si";

function Skill() {

  const { darkMode } = useContext(AuthContext);

  const skills = [
    { name: "HTML", icon: <FaHtml5 />, color: "text-orange-500" },
    { name: "CSS", icon: <FaCss3Alt />, color: "text-blue-500" },
    { name: "JavaScript", icon: <FaJs />, color: "text-yellow-400" },
    { name: "React JS", icon: <FaReact />, color: "text-cyan-400" },
    { name: "Node JS", icon: <FaNodeJs />, color: "text-green-500" },
    { name: "Express JS", icon: <SiExpress />, color: "text-gray-400" },
    { name: "MongoDB", icon: <SiMongodb />, color: "text-green-400" },
    { name: "Tailwind", icon: <SiTailwindcss />, color: "text-cyan-500" },
    { name: "Bootsrap", icon: <BiLogoBootstrap />, color: "text-cyan-500" },
    { name: "GitHub", icon: <FaGithub />, color: "text-white" },
  ];

  return (
    <div
      id="Skill"
      className={`min-h-screen px-5 lg:px-16 py-16 transition duration-300
      ${darkMode
          ? "bg-gradient-to-r from-black via-gray-900 to-black text-white"
          : "bg-white text-black"
        }`}
    >

      {/* Heading */}
      <div className="text-center mb-14">

        <h1
          className="text-4xl lg:text-6xl font-black mb-4
          text-transparent bg-clip-text bg-gradient-to-r
          from-blue-500 via-purple-500 to-pink-500"
        >
          My Skills
        </h1>

        <p
          className={`text-base lg:text-lg max-w-2xl mx-auto
          ${darkMode ? "text-gray-400" : "text-gray-600"}`}
        >
          Technologies and tools I use to build modern,
          scalable and responsive web applications.
        </p>

      </div>

      {/* Skills */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">

        {skills.map((item, index) => (
          <div
            key={index}
            className={`p-[1px] rounded-2xl bg-gradient-to-r
            from-blue-500 via-purple-500 to-pink-500`}
          >

            <div
              className={`rounded-2xl p-6 h-full flex flex-col items-center justify-center
              hover:scale-105 transition duration-300
              ${darkMode ? "bg-black" : "bg-white"}`}
            >

              <div className={`text-5xl mb-4 ${item.color}`}>
                {item.icon}
              </div>

              <h2 className="text-lg font-semibold">
                {item.name}
              </h2>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Skill;