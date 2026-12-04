import React from "react";
import { motion } from "framer-motion";
import shivanshu from "../assets/shivanshu.jpg";

const About = () => {
  return (
    <section className="min-h-screen relative overflow-hidden flex items-center bg-[#faf7f2] text-gray-900">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-orange-500 rounded-bl-full opacity-15"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-orange-500 rounded-tr-full opacity-15"></div>

      <div className="container mx-auto px-4 sm:px-6 py-12 lg:py-16 relative z-10 flex flex-col-reverse lg:flex-row items-center gap-12">
        <motion.div
          className="w-full lg:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative w-56 sm:w-72 md:w-80 lg:w-96 mt-4 lg:mt-0">
            <motion.div
              className="absolute inset-0 bg-orange-500 rounded-3xl transform rotate-6"
              initial={{ rotate: 12, opacity: 0 }}
              whileInView={{ rotate: 6, opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            ></motion.div>
            <motion.img
              src={shivanshu}
              alt="Professional Portrait"
              className="relative z-10 w-full h-auto rounded-3xl shadow-2xl transform -rotate-3"
              whileHover={{ rotate: 0, scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>

        <motion.div
          className="w-full lg:w-1/2 text-center lg:text-left space-y-5 sm:space-y-6"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <motion.h1
            className="text-3xl sm:text-5xl md:text-6xl font-bold"
            whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Hello, I'm <span className="text-orange-500">Shivanshu</span>
          </motion.h1>

          <motion.h2
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-orange-500"
            whileInView={{ y: [20, 0], opacity: [0, 1] }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Full Stack Developer
          </motion.h2>

          <motion.p
            className="leading-relaxed text-gray-600"
            whileInView={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 0.8 }}
          >
            BCA Graduate and Full Stack Developer with hands-on experience building scalable, production-ready web applications using React.js, Node.js, MongoDB, and MySQL. Skilled in designing REST APIs, cloud integration (AWS S3), Docker-based deployments, CI/CD workflows, and performance optimization. I have hands-on experience from my roles at Ebizon pvt ltd, LMS Athena, COER University, and HashedBit Innovations. <br /><br />

            I specialize in Java, JavaScript, Python, React, Spring Boot, Node.js, MongoDB, and MySQL, and have built projects including an AI Tripmate, Foodio, AI ChatBot, ChatApp.
          </motion.p>

          <motion.p
            className="leading-relaxed text-gray-600"
            whileInView={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ duration: 1 }}
          >
            Passionate about AI-driven solutions, efficient data handling, and continuous learning.
          </motion.p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <a
              href="#contact"
              className="inline-block bg-orange-500 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:bg-orange-600 transition-colors duration-300"
            >
              GET IN TOUCH!
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;