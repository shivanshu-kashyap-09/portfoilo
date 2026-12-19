import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBookOpen,
  FaCalendarAlt,
  FaExpandAlt,
  FaExternalLinkAlt,
  FaFileAlt,
  FaTimes,
  FaUsers,
} from "react-icons/fa";
import techrxivImg from "../assets/publications/techrxiv-tunnel-signal.jpg";
import cambridgeImg from "../assets/publications/cambridge-6g-healthcare.jpg";

const Research = () => {
  const [previewImage, setPreviewImage] = useState(null);

  return (
    <section className="bg-[#f5efe6] py-16 sm:py-20 px-4 sm:px-6 text-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl"
          >
            Research & <span className="text-orange-500">Publications</span>
          </motion.h2>
        </div>

        <div className="space-y-8">
          {/* Publication 1: TechRxiv Research Paper */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl border border-orange-200/70 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Preview */}
            <button
              type="button"
              onClick={() =>
                setPreviewImage({
                  src: techrxivImg,
                  title: "Sensor-Based Digital Signal System for Tunnel Crossings",
                })
              }
              className="lg:col-span-5 bg-[#faf7f2] p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-orange-100 flex flex-col items-center justify-center relative group cursor-pointer"
            >
              <img
                src={techrxivImg}
                alt="Sensor-Based Digital Signal System for Tunnel Crossings"
                className="w-full max-h-72 object-contain rounded-2xl shadow-sm group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 group-hover:text-orange-600 transition-colors">
                <FaExpandAlt size={11} />
                Click to view full paper snapshot
              </span>
            </button>

            {/* Right Content */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between text-left">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200 text-xs font-bold">
                    <FaFileAlt size={11} />
                    Research Paper • TechRxiv
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                    <FaCalendarAlt className="text-orange-500" size={11} />
                    May 27, 2025
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug">
                  Sensor-Based Digital Signal System for Tunnel Crossings
                </h3>

                <p className="flex items-start gap-2 text-sm text-gray-600 font-medium mt-3">
                  <FaUsers className="text-orange-500 shrink-0 mt-1 text-xs" />
                  <span>Shivanshu Kashyap, Mohd Kaif, Vikash Kumar, Ankush Joshi</span>
                </p>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mt-4">
                  Proposes a real-time sensor-based digital signal system for highway tunnel crossings that detects oncoming vehicles from inside and outside (left & right) and displays dynamic green/red alerts with vehicle distance indicators to prevent blind-spot collisions.
                </p>

                <div className="flex flex-wrap gap-2 mt-5">
                  {[
                    "Digital Signal System",
                    "Highway Safety",
                    "Sensor-Based Systems",
                    "Vehicle Detection",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-3 py-1 bg-[#faf7f2] text-gray-700 rounded-full border border-orange-200/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-orange-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-gray-500 break-all">
                  DOI: 10.36227/techrxiv.174837501.18281934/v1
                </span>
                <a
                  href="https://www.techrxiv.org/doi/full/10.36227/techrxiv.174837501.18281934/v1"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange-500 text-white text-xs sm:text-sm font-semibold hover:bg-orange-600 transition-colors shadow-sm shrink-0"
                >
                  <span>Read Full Paper</span>
                  <FaExternalLinkAlt size={11} />
                </a>
              </div>
            </div>
          </motion.article>

          {/* Publication 2: Cambridge Scholars Publishing Book Chapters */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl border border-orange-200/70 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Left Preview */}
            <button
              type="button"
              onClick={() =>
                setPreviewImage({
                  src: cambridgeImg,
                  title: "The 6G Revolution in Healthcare — Cambridge Scholars Publishing",
                })
              }
              className="lg:col-span-5 bg-[#faf7f2] p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-orange-100 flex flex-col items-center justify-center relative group cursor-pointer"
            >
              <img
                src={cambridgeImg}
                alt="The 6G Revolution in Healthcare"
                className="w-full max-h-72 object-contain rounded-2xl shadow-sm group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 group-hover:text-orange-600 transition-colors">
                <FaExpandAlt size={11} />
                Click to view full poster
              </span>
            </button>

            {/* Right Content */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between text-left">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200 text-xs font-bold">
                    <FaBookOpen size={11} />
                    Co-Author • Cambridge Scholars Publishing
                  </span>
                  <span className="text-xs font-semibold text-gray-500">
                    Edited by Rajeev Kumar & Ankush Joshi
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-snug">
                  The 6G Revolution in Healthcare: Reshaping the Future with Generative AI
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                  <div className="p-4 rounded-2xl bg-[#faf7f2] border border-orange-200/70">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-500 text-white text-[11px] font-bold mb-2">
                      Chapter 3
                    </span>
                    <h4 className="text-sm font-bold text-gray-900 leading-snug">
                      Ethical Challenges in AI and Data Science
                    </h4>
                    <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                      Shivanshu Kashyap, Ashish Gurung, Shivang Mani Tripathi, Vikash Kumar, and Sarvesh Kumar
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#faf7f2] border border-orange-200/70">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-500 text-white text-[11px] font-bold mb-2">
                      Chapter 4
                    </span>
                    <h4 className="text-sm font-bold text-gray-900 leading-snug">
                      Foundations of 6G Technology and Exploring the Core Principles of 6G
                    </h4>
                    <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                      Ashish Gurung, Shivanshu Kashyap, Shivang Mani Tripathi, Rohan, and Vikash Kumar
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-orange-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {[
                    "6G Technology",
                    "Healthcare Innovation",
                    "Generative AI",
                    "Data Science",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-3 py-1 bg-[#faf7f2] text-gray-700 rounded-full border border-orange-200/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewImage(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-3 mb-3 border-b border-orange-100">
                <p className="text-sm sm:text-base font-bold text-gray-900 truncate">
                  {previewImage.title}
                </p>
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  aria-label="Close preview"
                  className="w-9 h-9 rounded-full bg-[#faf7f2] text-gray-700 hover:bg-orange-500 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <FaTimes size={14} />
                </button>
              </div>
              <img
                src={previewImage.src}
                alt={previewImage.title}
                className="w-full max-h-[75vh] object-contain rounded-2xl bg-[#faf7f2]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Research;