import React from "react";
import { motion } from "framer-motion";
import {
  FaAws,
  FaCode,
  FaDatabase,
  FaPlug,
  FaRobot,
  FaServer,
  FaShieldAlt,
  FaTools,
  FaUsersCog,
  FaVideo,
} from "react-icons/fa";
import {
  SiExpress,
  SiFastapi,
  SiIntellijidea,
  SiK6,
  SiLighthouse,
  SiPostgresql,
  SiPostman,
  SiRazorpay,
  SiSocketdotio,
  SiSwagger,
  SiXampp,
} from "react-icons/si";

import java from "../assets/skills/java.png";
import python from "../assets/skills/python.jpeg";
import js from "../assets/skills/js.png";
import c from "../assets/skills/c.png";
import html from "../assets/skills/html.png";
import css from "../assets/skills/css.png";
import react from "../assets/skills/react.png";
import tailwindcss from "../assets/skills/tailwind-css.png";
import node from "../assets/skills/node.png";
import flask from "../assets/skills/flask.png";
import springboot from "../assets/skills/springboot.png";
import mysql from "../assets/skills/mysql.png";
import mongodb from "../assets/skills/mongodb.png";
import redis from "../assets/skills/redis.png";
import github from "../assets/skills/github.png";
import docker from "../assets/skills/docker.png";

const Skills = () => {
  const categories = [
    {
      title: "Languages",
      items: [
        { img: java, label: "Java" },
        { img: js, label: "JavaScript" },
        { img: python, label: "Python" },
        { img: c, label: "C" },
        { icon: FaDatabase, label: "SQL", iconColor: "text-blue-600" },
      ],
    },
    {
      title: "Frontend",
      items: [
        { img: react, label: "React.js" },
        { img: tailwindcss, label: "Tailwind CSS" },
        { img: html, label: "HTML5" },
        { img: css, label: "CSS3" },
      ],
    },
    {
      title: "Backend & APIs",
      items: [
        { img: springboot, label: "Spring Boot" },
        { img: node, label: "Node.js" },
        { icon: SiExpress, label: "Express.js", iconColor: "text-gray-800" },
        { icon: SiFastapi, label: "FastAPI", iconColor: "text-emerald-600" },
        { img: flask, label: "Flask" },
        { icon: SiSocketdotio, label: "Socket.io", iconColor: "text-gray-900" },
        { icon: FaPlug, label: "REST APIs", iconColor: "text-orange-500" },
      ],
    },
    {
      title: "Databases & Caching",
      items: [
        { img: mongodb, label: "MongoDB" },
        { icon: SiPostgresql, label: "PostgreSQL", iconColor: "text-sky-700" },
        { img: mysql, label: "MySQL" },
        { img: redis, label: "Redis" },
      ],
    },
    {
      title: "Cloud, DevOps & Testing",
      items: [
        { icon: FaAws, label: "AWS S3", iconColor: "text-amber-600" },
        { icon: FaServer, label: "AWS EC2", iconColor: "text-orange-600" },
        { img: docker, label: "Docker" },
        { img: github, label: "Git & GitHub" },
        { icon: SiLighthouse, label: "Lighthouse", iconColor: "text-orange-500" },
        { icon: SiK6, label: "k6 Framework", iconColor: "text-purple-600" },
        { icon: FaShieldAlt, label: "Burp Suite", iconColor: "text-orange-600" },
      ],
    },
    {
      title: "Tools, AI & Integrations",
      items: [
        { icon: SiPostman, label: "Postman", iconColor: "text-orange-500" },
        { icon: FaTools, label: "Apidog", iconColor: "text-indigo-600" },
        { icon: SiSwagger, label: "Swagger API", iconColor: "text-emerald-600" },
        { icon: FaRobot, label: "AI / Groq AI", iconColor: "text-violet-600" },
        { icon: SiRazorpay, label: "Razorpay", iconColor: "text-blue-600" },
        { icon: FaUsersCog, label: "CRM Tools", iconColor: "text-teal-600" },
        { icon: SiXampp, label: "XAMPP", iconColor: "text-orange-600" },
        { icon: FaCode, label: "VS Code", iconColor: "text-sky-600" },
        { icon: SiIntellijidea, label: "IntelliJ IDEA", iconColor: "text-rose-600" },
        { icon: FaRobot, label: "Antigravity", iconColor: "text-orange-500" },
        { icon: FaVideo, label: "Zoom", iconColor: "text-blue-500" },
      ],
    },
  ];

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#f5efe6] text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <motion.h2
            className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Technical <span className="text-orange-500">Skills</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-6 border border-orange-200/70 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-orange-100">
                <h3 className="text-lg font-bold text-gray-900">{cat.title}</h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200/80">
                  {cat.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {cat.items.map(({ img, icon: Icon, iconColor, label }) => (
                  <div
                    key={label}
                    className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-[#faf7f2] border border-orange-200/70 hover:border-orange-400 hover:bg-orange-50/70 transition-all duration-200"
                  >
                    {img ? (
                      <img
                        src={img}
                        alt={label}
                        className="w-5 h-5 object-contain rounded-sm group-hover:scale-110 transition-transform duration-200"
                      />
                    ) : (
                      Icon && (
                        <Icon
                          className={`w-4 h-4 shrink-0 ${iconColor || "text-orange-500"} group-hover:scale-110 transition-transform duration-200`}
                        />
                      )
                    )}
                    <span className="text-xs sm:text-sm font-semibold text-gray-800">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;