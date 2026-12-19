import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaAward, FaCalendarAlt } from "react-icons/fa";

import hackathon5 from "../assets/achivements/hackathon5.jpg";
import java from "../assets/achivements/java-basic.png";
import ai_ml from "../assets/achivements/ai-ml.jpeg";
import poster from "../assets/achivements/poster.jpeg";
import hackathon4 from "../assets/achivements/hackathon4.jpeg";
import leetcode50 from "../assets/achivements/leetcode50.png";
import leetcode100 from "../assets/achivements/leetcode100.png";
import leetcode200 from "../assets/achivements/leetcode200.png";
import leetcode365 from "../assets/achivements/leetcode365.jpg";
import leetcode2025 from "../assets/achivements/leetcode2025.png";

import githubPair from "../assets/achivements/github-pair.png";
import githubShark from "../assets/achivements/github-shark.png";
import githubQuickdraw from "../assets/achivements/github-quickdraw.png";
import githubYolo from "../assets/achivements/github-yolo.png";

const Achivements = () => {
  const [filter, setFilter] = useState("All");

  const achivements = [
    { name: "Pair Extraordinaire", org: "GitHub", time: "March 2025", category: "GitHub", img: githubPair },
    { name: "Pull Shark (x3)", org: "GitHub", time: "March 2025", category: "GitHub", img: githubShark },
    { name: "Quickdraw", org: "GitHub", time: "March 2025", category: "GitHub", img: githubQuickdraw },
    { name: "YOLO", org: "GitHub", time: "March 2025", category: "GitHub", img: githubYolo },
    { name: "Hackathon 2025", org: "COER University", time: "October 2025", category: "Certificates", img: hackathon5 },
    { name: "AI-Machine Learning", org: "Reliance Foundation", time: "May 2025", category: "Certificates", img: ai_ml },
    { name: "Poster Presentation in ML Technology", org: "IIT Roorkee", time: "April 2025", category: "Certificates", img: poster },
    { name: "Hackathon 4.0", org: "COER University", time: "October 2024", category: "Certificates", img: hackathon4 },
    { name: "Java (Basic)", org: "HackerRank", time: "October 2024", category: "Certificates", img: java },
    { name: "Research Publication", org: "TechRxiv (DOI: 10.36227...)", time: "2025", category: "Certificates", img: poster },
    { name: "50 Days Badge", org: "Leetcode", time: "February 2025", category: "LeetCode", img: leetcode50 },
    { name: "100 Days Badge", org: "Leetcode", time: "April 2025", category: "LeetCode", img: leetcode100 },
    { name: "200 Days Badge", org: "Leetcode", time: "July 2025", category: "LeetCode", img: leetcode200 },
    { name: "365 Days Badge", org: "Leetcode", time: "2025", category: "LeetCode", img: leetcode365 },
    { name: "Annual Badge 2025", org: "Leetcode", time: "October 2025", category: "LeetCode", img: leetcode2025 },
  ];

  const filtered = filter === "All"
    ? achivements
    : achivements.filter((item) => item.category === filter);

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-20 px-4 sm:px-6 text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl text-center md:text-left"
          >
            Certificates & <span className="text-orange-500">Achievements</span>
          </motion.h2>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-white border border-orange-200/80 shadow-sm">
              {["All", "Certificates", "LeetCode", "GitHub"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    filter === tab
                      ? "bg-orange-500 text-white shadow-sm"
                      : "text-gray-600 hover:text-orange-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filtered.map((achiv) => (
              <motion.article
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={achiv.name}
                className="group relative h-64 sm:h-72 w-full rounded-3xl overflow-hidden shadow-md border border-orange-200/60 bg-gray-900 cursor-pointer"
              >
                {/* Background Image / Card preview */}
                <img
                  src={achiv.img}
                  alt={achiv.name}
                  className="absolute inset-0 h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Light constant black overlay */}
                <div className="absolute inset-0 bg-black/40" />

                {/* Bottom title (default view) */}
                <div className="absolute inset-x-0 bottom-0 p-5 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end transform transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-500/90 text-white text-[10px] font-semibold tracking-wide">
                      <FaCalendarAlt className="text-[9px]" />
                      {achiv.time}
                    </span>
                    <span className="text-[10px] font-medium text-gray-300 bg-black/40 px-2 py-0.5 rounded-full">
                      {achiv.category}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-orange-400 transition-colors leading-snug">
                    {achiv.name}
                  </h3>
                </div>

                {/* Hover Details overlay */}
                <div className="absolute inset-0 p-6 z-20 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/70 backdrop-blur-xs">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-semibold mb-3 shadow-md">
                    <FaCalendarAlt className="text-xs" />
                    {achiv.time}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white mb-2 leading-tight">
                    {achiv.name}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs sm:text-sm text-orange-200 font-medium bg-white/10 px-3 py-1.5 rounded-full border border-white/10 shadow-sm mt-1">
                    <FaAward className="text-orange-400 shrink-0" />
                    <span>{achiv.org}</span>
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Achivements;