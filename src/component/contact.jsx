import React, { useContext } from "react";
import { AuthContext } from "../middleware/context";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {

  const { darkMode } = useContext(AuthContext);

  return (
    <div
      id="Contact"
      className={`min-h-screen px-5 lg:px-16 py-14 flex items-center transition duration-300
      ${darkMode
          ? "bg-gradient-to-r from-black via-gray-900 to-black text-white"
          : "bg-white text-black"
        }`}
    >

      <div className="w-full grid lg:grid-cols-2 gap-10 items-center">

        {/* Left */}
        <div>

          <h1
            className="text-4xl lg:text-6xl font-black mb-5
            text-transparent bg-clip-text bg-gradient-to-r
            from-blue-500 via-purple-500 to-pink-500"
          >
            Contact Me
          </h1>

          <p
            className={`text-sm lg:text-base leading-relaxed mb-8
            ${darkMode ? "text-gray-400" : "text-gray-600"}`}
          >
            Feel free to contact me for projects, collaboration,
            internships or freelance work.
          </p>

          {/* Info */}
          <div className="space-y-5">

            <div className="flex items-center gap-4">

              <div
                className="p-[1px] rounded-full
                bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              >
                <div
                  className={`p-3 rounded-full
                  ${darkMode ? "bg-black" : "bg-white"}`}
                >
                  <FaEnvelope />
                </div>
              </div>

              <div>
                <h3 className="font-semibold">Email</h3>
                <p className="text-sm text-gray-400">
                  ujjwalsaini073@gmail.com
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4">

              <div
                className="p-[1px] rounded-full
                bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              >
                <div
                  className={`p-3 rounded-full
                  ${darkMode ? "bg-black" : "bg-white"}`}
                >
                  <FaPhoneAlt />
                </div>
              </div>

              <div>
                <h3 className="font-semibold">Phone</h3>
                <p className="text-sm text-gray-400">
                  +91 936847 7303
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4">

              <div
                className="p-[1px] rounded-full
                bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              >
                <div
                  className={`p-3 rounded-full
                  ${darkMode ? "bg-black" : "bg-white"}`}
                >
                  <FaMapMarkerAlt />
                </div>
              </div>

              <div>
                <h3 className="font-semibold">Location</h3>
                <p className="text-sm text-gray-400">
                  Uttar Pardesh, India
                </p>
              </div>

            </div>

          </div>

          {/* Social */}
          <div className="flex items-center gap-4 mt-10">

            <a
              href="https://github.com/ujjwal-saini"
              className="p-[1px] rounded-full
              bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
            >
              <div
                className={`p-3 rounded-full
                ${darkMode ? "bg-black" : "bg-white"}`}
              >
                <FaGithub />
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/ujjwalsaini09/"
              className="p-[1px] rounded-full
              bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
            >
              <div
                className={`p-3 rounded-full
                ${darkMode ? "bg-black" : "bg-white"}`}
              >
                <FaLinkedinIn />
              </div>
            </a>

            <a
              href="https://www.instagram.com/ujjwalsaini_._?igsh=YnBwM2g0bjY1OXV4"
              className="p-[1px] rounded-full
              bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
            >
              <div
                className={`p-3 rounded-full
                ${darkMode ? "bg-black" : "bg-white"}`}
              >
                <FaInstagram />
              </div>
            </a>

          </div>

        </div>

        {/* Right Form */}
        <div
          className="p-[1px] rounded-3xl
          bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        >

          <div
            className={`rounded-3xl p-6 lg:p-8
            ${darkMode ? "bg-black" : "bg-white"}`}
          >

            <h2 className="text-2xl font-bold mb-6">
              Send Message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className={`w-full px-4 py-3 rounded-xl outline-none border
                ${darkMode
                    ? "bg-gray-900 border-gray-700 text-white"
                    : "bg-gray-100 border-gray-300 text-black"
                  }`}
              />

              <input
                type="email"
                placeholder="Your Email"
                className={`w-full px-4 py-3 rounded-xl outline-none border
                ${darkMode
                    ? "bg-gray-900 border-gray-700 text-white"
                    : "bg-gray-100 border-gray-300 text-black"
                  }`}
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className={`w-full px-4 py-3 rounded-xl outline-none border resize-none
                ${darkMode
                    ? "bg-gray-900 border-gray-700 text-white"
                    : "bg-gray-100 border-gray-300 text-black"
                  }`}
              ></textarea>

              <button
                className="w-full py-3 rounded-xl text-white font-semibold
                bg-gradient-to-r from-cyan-600 to-purple-700"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Contact;