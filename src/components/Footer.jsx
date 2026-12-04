import React from "react";
import { motion } from "framer-motion";
import { SiLeetcode, SiGmail } from "react-icons/si";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  const resumeFile = '/shivanshu_kashyap.pdf'
  return (
    <motion.footer
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-[#f3ece1] border-t border-orange-200/70 text-gray-900 pt-12 pb-6 px-6 w-full"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/2"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wide mb-2">
            <span className="text-orange-500 drop-shadow-lg">Shivanshu Kashyap</span>
          </h2>
          <p className="text-xl sm:text-2xl md:text-3xl mt-2 font-bold tracking-wider drop-shadow-md">
            Full Stack Developer
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6 sm:mt-10">
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="mailto:kashyapshivanshu63@gmail.com?subject=Hiring%20Inquiry"
              className="bg-orange-500 text-white border-2 border-orange-500 px-8 py-2 rounded-full hover:bg-orange-600 hover:border-orange-600 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-semibold"
            >
              Hire Me
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              href={resumeFile}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-orange-500 px-8 py-2 rounded-full hover:bg-orange-500 hover:text-white hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-semibold"
            >
              Resume
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center w-full md:w-1/2 space-y-6"
        >
          <h2 className="font-bold text-xl sm:text-2xl text-orange-500 drop-shadow-md">
            Let’s Connect
          </h2>

          <div className="flex flex-row gap-6 sm:gap-8 mt-2 flex-wrap justify-center">
            <motion.a
              whileHover={{ scale: 1.15, rotate: 5 }}
              href="https://github.com/shivanshu-kashyap-09"
              aria-label="GitHub"
              className="hover:text-orange-400 transition-all duration-300"
            >
              <FaGithub size={42} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, rotate: -5 }}
              href="https://www.linkedin.com/in/shivanshu-kashyap-18b426244/"
              aria-label="LinkedIn"
              className="hover:text-blue-600 transition-all duration-300"
            >
              <FaLinkedin size={42} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, rotate: 5 }}
              href="mailto:kashyapshivanshu63@gmail.com"
              aria-label="Gmail"
              className="hover:text-red-500 transition-all duration-300"
            >
              <SiGmail size={40} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15, rotate: -5 }}
              href="https://leetcode.com/u/Shivanshu_09/"
              aria-label="LeetCode"
              className="hover:text-yellow-400 transition-all duration-300"
            >
              <SiLeetcode size={40} />
            </motion.a>
          </div>

          <p className="text-sm text-gray-600 mt-4 text-center">
            © {new Date().getFullYear()} — Designed & Developed by{" "}
            <span className="text-orange-500 font-semibold">
              Shivanshu Kashyap
            </span>
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
        viewport={{ once: true }}
        className="border-t border-gray-200 mt-10 pt-4 text-center text-gray-500 text-sm"
      >
        Made with ❤️ using React & Tailwind CSS
      </motion.div>
    </motion.footer>
  );
};

export default Footer;