import React, { useContext, useRef } from "react";
import { AuthContext } from "../middleware/context";
import { FaGithub, FaChevronLeft, FaChevronRight, } from "react-icons/fa";
import paintshop from '../../public/image/paintshop.png'
import ecommerce from '../../public/image/ecommerce.png'
import { MdOutlineArrowOutward } from "react-icons/md";

function Project() {

  const { darkMode } = useContext(AuthContext);

  const scrollRef = useRef(null);

  const projects = [
    { img: ecommerce, title: "E-Commerce", desc: "MERN shopping website.", liveLink: "https://ecommerce-mernstack-frontend.onrender.com/", gitHubLink: "https://github.com/ujjwal-saini/Ecommerce-MernStack" },
    { img: paintshop, title: "Paint Shop App", desc: "Ecommerce Paint shop Application", liveLink: "https://paint-shop-omega.vercel.app/", gitHubLink: "https://github.com/ujjwal-saini/Paint-Shop" },
    { img: paintshop, title: "Dashboard", desc: "Admin dashboard UI.", liveLink: "", gitHubLink: "" },
    { img: paintshop, title: "Social App", desc: "Social media platform.", liveLink: "", gitHubLink: "" },
    { img: paintshop, title: "Movie App", desc: "Movie search application.", liveLink: "", gitHubLink: "" },
    { img: paintshop, title: "Task Manager", desc: "Task management app.", liveLink: "", gitHubLink: "" },
    { img: paintshop, title: "Blog App", desc: "Responsive blog website.", liveLink: "", gitHubLink: "" },
  ];

  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -350,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 350,
      behavior: "smooth",
    });
  };

  return (
    <div
      id="Project"
      className={`min-h-screen overflow-hidden px-5 lg:px-16 py-16 flex flex-col justify-center transition duration-300
      ${darkMode
          ? "bg-gradient-to-r from-black via-gray-900 to-black text-white"
          : "bg-white text-black"
        }`}
    >

      {/* Heading */}
      <div className="text-center mb-10">

        <h1
          className="text-4xl lg:text-6xl font-black mb-4
          text-transparent bg-clip-text bg-gradient-to-r
          from-blue-500 via-purple-500 to-pink-500"
        >
          My Projects
        </h1>

        <p
          className={`text-sm lg:text-lg
          ${darkMode ? "text-gray-400" : "text-gray-600"}`}
        >
          Some recent work and projects.
        </p>

      </div>

      {/* Navigation */}
      <div className="flex justify-end gap-4 mb-8">

        <button
          onClick={scrollLeft}
          className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white"
        >
          <FaChevronLeft />
        </button>

        <button
          onClick={scrollRight}
          className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-white"
        >
          <FaChevronRight />
        </button>

      </div>

      {/* Slider */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide snap-x snap-mandatory"
      >

        {projects.map((item, index) => (

          <div
            key={index}
            className="snap-center min-w-full sm:min-w-[48%] lg:min-w-[23.5%]
            p-[1px] rounded-3xl
            bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
          >

            <div
              className={`rounded-3xl p-5 h-full
              ${darkMode ? "bg-black" : "bg-white"}`}
            >

              {/* Image */}
              <img src={item.img}
                className={`h-44 rounded-2xl mb-5 flex items-center justify-center text-2xl font-bold
                ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}
              />



              {/* Content */}
              <h2 className="text-xl font-bold mb-3">
                {item.title}
              </h2>

              <p
                className={`text-sm leading-relaxed mb-5
                ${darkMode ? "text-gray-400" : "text-gray-600"}`}
              >
                {item.desc}
              </p>

              {/* Buttons */}
              <div className="flex items-center gap-3 flex-wrap">

                <a
                  href={item.liveLink}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl
                  bg-gradient-to-r from-cyan-600 to-purple-700
                  text-white text-sm no-underline"
                >
                  Live
                  <MdOutlineArrowOutward />
                </a>

                <a
                  href={item.gitHubLink}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm no-underline
                  ${darkMode
                      ? "border-white text-white"
                      : "border-black text-black"
                    }`}
                >
                  Github
                  <FaGithub />
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div >
  );
}

export default Project;