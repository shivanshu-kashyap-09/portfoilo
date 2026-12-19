import React from "react";
import { motion } from "framer-motion";
import {
  FaBook,
  FaCalendarAlt,
  FaExternalLinkAlt,
  FaFileAlt,
  FaUsers,
} from "react-icons/fa";
import techrxivImg from "../assets/publications/techrxiv-tunnel-signal.jpg";
import cambridgeImg from "../assets/publications/cambridge-6g-healthcare.jpg";

const Research = () => {
  const publications = [
    {
      type: "Research Paper (TechRxiv)",
      title: "Sensor-Based Digital Signal System for Tunnel Crossings",
      publisher: "TechRxiv",
      date: "May 27, 2025",
      doi: "10.36227/techrxiv.174837501.18281934/v1",
      link: "https://www.techrxiv.org/doi/full/10.36227/techrxiv.174837501.18281934/v1",
      authors: "Shivanshu Kashyap, Mohd Kaif, Vikash Kumar, Ankush Joshi",
      image: techrxivImg,
      summary:
        "Proposes a sensor-based digital signal system to improve safety at highway tunnel crossings by detecting oncoming vehicles from inside and outside (left & right) and providing real-time green/red signal alerts and distance indicators.",
      highlights: [],
      tags: [
        "Digital Signal System",
        "Highway Safety",
        "Sensor-Based Systems",
        "Vehicle Detection",
      ],
    },
    {
      type: "Book Chapters (Co-Author)",
      title: "The 6G Revolution in Healthcare: Reshaping the Future with Generative AI",
      publisher: "Cambridge Scholars Publishing",
      date: "Edited by Rajeev Kumar & Ankush Joshi",
      authors: "Co-Author • Chapters 3 & 4",
      image: cambridgeImg,
      summary:
        "Contributed two co-authored chapters exploring ethical AI & data science challenges and the foundational principles of 6G technology in healthcare.",
      highlights: [
        {
          label: "Chapter 3",
          title: "Ethical Challenges in AI and Data Science",
          coAuthors:
            "Shivanshu Kashyap, Ashish Gurung, Shivang Mani Tripathi, Vikash Kumar, and Sarvesh Kumar",
        },
        {
          label: "Chapter 4",
          title: "Foundations of 6G Technology and Exploring the Core Principles of 6G",
          coAuthors:
            "Ashish Gurung, Shivanshu Kashyap, Shivang Mani Tripathi, Rohan, and Vikash Kumar",
        },
      ],
      tags: [
        "6G Technology",
        "Healthcare Innovation",
        "Generative AI",
        "Data Science",
      ],
    },
  ];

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {publications.map((pub, index) => (
            <motion.article
              key={pub.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl overflow-hidden border border-orange-200/70 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all duration-300 flex flex-col justify-between text-left"
            >
              <div>
                {/* Preview Image */}
                <div className="bg-[#faf7f2] border-b border-orange-100 p-3 sm:p-4 h-56 sm:h-64 overflow-hidden flex items-center justify-center">
                  <img
                    src={pub.image}
                    alt={pub.title}
                    className="w-full h-full object-contain rounded-2xl group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200/80 text-xs font-semibold">
                      {pub.type.includes("Book") ? (
                        <FaBook className="text-[11px]" />
                      ) : (
                        <FaFileAlt className="text-[11px]" />
                      )}
                      {pub.type}
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
                      <FaCalendarAlt className="text-orange-500 text-[11px]" />
                      {pub.date}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors leading-snug">
                    {pub.title}
                  </h3>

                  <p className="text-sm font-semibold text-orange-600 mt-1.5">
                    {pub.publisher}
                  </p>

                  <p className="flex items-start gap-2 text-xs sm:text-sm text-gray-600 mt-2 mb-4">
                    <FaUsers className="text-orange-500 shrink-0 mt-1 text-xs" />
                    <span>{pub.authors}</span>
                  </p>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {pub.summary}
                  </p>

                  {pub.highlights.length > 0 && (
                    <div className="space-y-2.5 mb-5">
                      {pub.highlights.map((ch) => (
                        <div
                          key={ch.label}
                          className="p-3.5 rounded-2xl bg-[#faf7f2] border border-orange-200/70"
                        >
                          <p className="text-xs font-bold text-orange-600 uppercase tracking-wider">
                            {ch.label}
                          </p>
                          <p className="text-sm font-bold text-gray-900 mt-0.5">
                            {ch.title}
                          </p>
                          <p className="text-xs text-gray-600 mt-1">
                            {ch.coAuthors}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {pub.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-semibold px-2.5 py-0.5 bg-orange-50 text-orange-600 rounded-full border border-orange-200/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Action */}
              <div className="px-5 sm:px-7 py-4 border-t border-orange-100 flex flex-wrap items-center justify-between gap-3 bg-[#faf7f2]/50">
                {pub.doi ? (
                  <>
                    <span className="text-xs font-mono text-gray-500 truncate max-w-[240px] sm:max-w-xs">
                      DOI: {pub.doi}
                    </span>
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500 text-white text-xs sm:text-sm font-semibold hover:bg-orange-600 transition-colors shadow-sm"
                    >
                      <span>Read Paper</span>
                      <FaExternalLinkAlt size={11} />
                    </a>
                  </>
                ) : (
                  <span className="text-xs font-semibold text-gray-600">
                    Published with {pub.publisher}
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;