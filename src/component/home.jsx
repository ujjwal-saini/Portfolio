import React, { useContext } from "react";
import { AuthContext } from "../middleware/context";
import {
  FaTelegramPlane,
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

import { MdOutlineFileDownload } from "react-icons/md";

function Home() {

  const { darkMode } = useContext(AuthContext);

  // Social Links
  const socialLinks = [
    {
      icon: FaGithub,
      link: "https://github.com/ujjwal-saini",
    },

    {
      icon: FaLinkedinIn,
      link: "https://www.linkedin.com/in/ujjwalsaini09/",
    },

    {
      icon: FaInstagram,
      link: "https://www.instagram.com/ujjwalsaini_._?igsh=YnBwM2g0bjY1OXV4",
    },

    {
      icon: FaGithub,
      link: "https://github.com/",
    },
  ];

  return (
    <div
      className={`px-5 lg:px-16 min-h-screen transition duration-300
      ${darkMode
          ? "bg-gradient-to-r from-black via-gray-900 to-black text-white"
          : "bg-white text-black"
        }`}
    >

      <div className="w-full flex flex-col-reverse lg:flex-row items-center justify-between min-h-screen gap-10">

        {/* Left */}
        <div className="flex-1 flex items-center">

          <div className="w-full text-center lg:text-left">

            <p
              className={`text-2xl lg:text-3xl font-semibold mb-2
              ${darkMode ? "text-blue-400" : "text-blue-500"}`}
            >
              Hello, I am
            </p>

            <h1
              className={`text-5xl sm:text-6xl lg:text-7xl font-black mb-3 leading-tight
              ${darkMode ? "text-white" : "text-gray-900"}`}
            >
              Ujjwal Saini
            </h1>

            <h2
              className="text-4xl sm:text-5xl lg:text-7xl font-black mb-5
              text-transparent bg-clip-text bg-gradient-to-r
              from-blue-500 via-purple-600 to-pink-600"
            >
              MERN Developer
            </h2>

            <p
              className={`text-lg sm:text-xl lg:text-2xl my-7 leading-relaxed max-w-2xl
              ${darkMode ? "text-gray-400" : "text-gray-500"}`}
            >
              I build clean, responsive, and user-friendly web applications
              using React, Node.js, Express, and MongoDB.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center lg:items-start gap-5 lg:my-8">

              <a
                href="#"
                className="flex items-center justify-center gap-2
                bg-gradient-to-r from-cyan-600 to-purple-800
                text-white px-8 py-3 rounded-xl
                hover:scale-105 transition duration-300
                no-underline w-full sm:w-auto"
              >
                Download CV
                <MdOutlineFileDownload size={22} />
              </a>

              <div
                className="p-[1px] rounded-xl
                bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
                w-full sm:w-auto"
              >

                <a
                  href="#Contact"
                  className={`flex items-center justify-center gap-2 px-8 py-3 rounded-xl
                  transition duration-300
                  ${darkMode
                      ? "bg-black text-white"
                      : "bg-white text-black"
                    }`}
                >
                  Contact Me
                  <FaTelegramPlane />
                </a>

              </div>

            </div>

            {/* Social */}
            <div className="flex flex-col sm:flex-row items-center lg:items-center gap-5 mt-10">

              <h2 className="text-lg lg:text-xl">
                Follow me on
              </h2>

              <ul className="flex items-center gap-4 flex-wrap justify-center lg:justify-start">

                {socialLinks.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={index}
                      className="p-[1px] rounded-full
                      bg-gradient-to-r from-blue-500 via-purple-600 to-pink-600"
                    >

                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex items-center justify-center p-3 rounded-full
                        transition duration-300 hover:scale-110
                        ${darkMode ? "bg-black" : "bg-white"}`}
                      >
                        <Icon size={22} />
                      </a>

                    </li>
                  );
                })}

              </ul>

            </div>

          </div>

        </div>

        {/* Right */}
        <div className="flex-1 flex justify-center items-center">

          <div
            className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px]
            lg:w-[500px] lg:h-[500px]
            rounded-full bg-gradient-to-r
            from-blue-500 via-purple-600 to-pink-600
            p-[4px] shadow-2xl shadow-purple-500/30"
          >

            <div
              className={`w-full h-full rounded-full flex items-center justify-center text-5xl font-black
              ${darkMode ? "bg-black" : "bg-white"}`}
            >
              Image
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;