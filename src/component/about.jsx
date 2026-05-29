import React, { useContext } from "react";
import { AuthContext } from "../middleware/context";
import { FaCode, FaLaptopCode, FaDatabase } from "react-icons/fa";

function About() {

  const { darkMode } = useContext(AuthContext);

  return (
    <div
      id="About"
      className={`min-h-screen px-5 lg:px-16 py-16 flex items-center transition duration-300
      ${darkMode
          ? "bg-gradient-to-r from-black via-gray-900 to-black text-white"
          : "bg-white text-black"
        }`}
    >

      <div className="w-full flex flex-col lg:flex-row items-center gap-10">

        {/* Left Side */}
        <div className="flex-1 flex justify-center">

          <div
            className="w-[250px] h-[250px] sm:w-[300px] sm:h-[300px]
            lg:w-[380px] lg:h-[380px]
            rounded-3xl p-[2px]
            bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
          >

            <div
              className={`w-full h-full rounded-3xl flex items-center justify-center
              text-4xl lg:text-5xl font-black
              ${darkMode ? "bg-black" : "bg-white"}`}
            >
              IMAGE
            </div>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex-1 text-center lg:text-left">

          <h1
            className="text-4xl lg:text-5xl font-black mb-4
            text-transparent bg-clip-text bg-gradient-to-r
            from-blue-500 via-purple-500 to-pink-500"
          >
            About Me
          </h1>

          <p
            className={`text-base lg:text-lg leading-relaxed mb-8
            ${darkMode ? "text-gray-400" : "text-gray-600"}`}
          >
            I am a passionate MERN Stack Developer who loves building
            responsive and modern web applications using React.js,
            Node.js, Express.js, and MongoDB.
          </p>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            {/* Card 1 */}
            <div
              className={`p-5 rounded-2xl border
              ${darkMode
                  ? "border-gray-800 bg-gray-900/50"
                  : "border-gray-200 bg-gray-100"
                }`}
            >
              <FaCode className="text-3xl text-blue-500 mb-3 mx-auto lg:mx-0" />

              <h2 className="text-xl font-bold mb-2">
                Frontend
              </h2>

              <p
                className={`text-sm
                ${darkMode ? "text-gray-400" : "text-gray-600"}`}
              >
                React.js, Tailwind CSS, Redux & Responsive Design
              </p>
            </div>

            {/* Card 2 */}
            <div
              className={`p-5 rounded-2xl border
              ${darkMode
                  ? "border-gray-800 bg-gray-900/50"
                  : "border-gray-200 bg-gray-100"
                }`}
            >
              <FaLaptopCode className="text-3xl text-purple-500 mb-3 mx-auto lg:mx-0" />

              <h2 className="text-xl font-bold mb-2">
                Backend
              </h2>

              <p
                className={`text-sm
                ${darkMode ? "text-gray-400" : "text-gray-600"}`}
              >
                Node.js, Express.js, REST APIs & JWT Authentication
              </p>
            </div>

            {/* Card 3 */}
            <div
              className={`p-5 rounded-2xl border sm:col-span-2
              ${darkMode
                  ? "border-gray-800 bg-gray-900/50"
                  : "border-gray-200 bg-gray-100"
                }`}
            >
              <FaDatabase className="text-3xl text-pink-500 mb-3 mx-auto lg:mx-0" />

              <h2 className="text-xl font-bold mb-2">
                Database
              </h2>

              <p
                className={`text-sm
                ${darkMode ? "text-gray-400" : "text-gray-600"}`}
              >
                MongoDB, Mongoose & scalable database structure.
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default About;