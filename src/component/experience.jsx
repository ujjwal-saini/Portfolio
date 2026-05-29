import React, { useContext } from "react";
import { AuthContext } from "../middleware/context";
import { FaBriefcase } from "react-icons/fa";
import { MdOutlineArrowOutward } from "react-icons/md";

function Experience() {

  const { darkMode } = useContext(AuthContext);

  const experiences = [
    {
      role: "Industrial Training",
      company: "CodeQuotient",
      year: "June 2024 - July 2024",
      desc: "Completed 45-days industrial training program in web development.",
      certificate: "#",
    },

    {
      role: "Industrial Training",
      company: "CodeQuotient",
      year: "June 2025 - July 2025",
      desc: "Completed 6-8 weeks industrial training in MERN stack development.",
      certificate: "#",
    },

    {
      role: "MERN Stack Training",
      company: "Codesquad Noida Sector 63",
      year: "6 Months",
      desc: "Completed 6 months MERN Stack training with full stack projects.",
      certificate: "#",
    },
  ];

  return (
    <div
      id="Experience"
      className={`min-h-screen px-5 lg:px-16 py-14 flex flex-col justify-center transition duration-300
      ${darkMode
          ? "bg-gradient-to-r from-black via-gray-900 to-black text-white"
          : "bg-white text-black"
        }`}
    >

      {/* Heading */}
      <div className="text-center mb-10">

        <h1
          className="text-4xl lg:text-5xl font-black mb-3
          text-transparent bg-clip-text bg-gradient-to-r
          from-blue-500 via-purple-500 to-pink-500"
        >
          Experience
        </h1>

        <p
          className={`text-sm lg:text-base
          ${darkMode ? "text-gray-400" : "text-gray-600"}`}
        >
          My internships and MERN stack training journey.
        </p>

      </div>

      {/* Timeline */}
      <div className="relative border-l-2 border-purple-500 ml-2 lg:ml-8 space-y-6">

        {experiences.map((item, index) => (

          <div key={index} className="relative pl-8">

            {/* Circle */}
            <div
              className="absolute -left-[11px] top-2
              w-5 h-5 rounded-full
              bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
              flex items-center justify-center"
            >
              <FaBriefcase className="text-white text-[10px]" />
            </div>

            {/* Card */}
            <div
              className="p-[1px] rounded-2xl
              bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
            >

              <div
                className={`rounded-2xl p-4
                ${darkMode ? "bg-black" : "bg-white"}`}
              >

                {/* Top */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1 mb-3">

                  <div>

                    <h2 className="text-lg lg:text-xl font-bold">
                      {item.role}
                    </h2>

                    <h3 className="text-purple-500 text-sm lg:text-base font-semibold">
                      {item.company}
                    </h3>

                  </div>

                  <span
                    className={`text-xs lg:text-sm
                    ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                  >
                    {item.year}
                  </span>

                </div>

                {/* Description */}
                <p
                  className={`text-xs lg:text-sm leading-relaxed mb-4
                  ${darkMode ? "text-gray-400" : "text-gray-600"}`}
                >
                  {item.desc}
                </p>

                {/* Button */}
                <a
                  href={item.certificate}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2
                  px-4 py-2 rounded-xl text-xs lg:text-sm no-underline
                  bg-gradient-to-r from-cyan-600 to-purple-700 text-white"
                >
                  View Certificate
                  <MdOutlineArrowOutward />
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Experience;