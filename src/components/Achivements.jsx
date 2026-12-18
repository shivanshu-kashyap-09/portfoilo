import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { FaAward, FaCalendarAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import hackathon5 from "../assets/achivements/hackathon5.jpg";
import java from "../assets/achivements/java-basic.png";
import ai_ml from "../assets/achivements/ai-ml.jpeg";
import poster from "../assets/achivements/poster.jpeg";
import hackathon4 from "../assets/achivements/hackathon4.jpeg";
import leetcode50 from "../assets/achivements/leetcode50.png";
import leetcode100 from "../assets/achivements/leetcode100.png";
import leetcode200 from "../assets/achivements/leetcode200.png";
import leetcode2025 from "../assets/achivements/leetcode2025.png";

const Achivements = () => {
  const [filter, setFilter] = useState("All");
  const swiperRef = useRef(null);

  const achivements = [
    { name: "Hackathon 2025", org: "COER University", time: "October 2025", category: "Certificates", img: hackathon5 },
    { name: "AI-Machine Learning", org: "Reliance Foundation", time: "May 2025", category: "Certificates", img: ai_ml },
    { name: "Poster Presentation in ML Technology", org: "IIT Roorkee", time: "April 2025", category: "Certificates", img: poster },
    { name: "Hackathon 4.0", org: "COER University", time: "October 2024", category: "Certificates", img: hackathon4 },
    { name: "Java (Basic)", org: "HackerRank", time: "October 2024", category: "Certificates", img: java },
    { name: "Research Publication", org: "TechRxiv (DOI: 10.36227...)", time: "2025", category: "Certificates", img: poster },
    { name: "50 Days Badge", org: "Leetcode", time: "February 2025", category: "LeetCode", img: leetcode50 },
    { name: "100 Days Badge", org: "Leetcode", time: "April 2025", category: "LeetCode", img: leetcode100 },
    { name: "200 Days Badge", org: "Leetcode", time: "July 2025", category: "LeetCode", img: leetcode200 },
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
              {["All", "Certificates", "LeetCode"].map((tab) => (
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

            <div className="flex items-center gap-2">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous achievement"
                className="w-10 h-10 rounded-full bg-white border border-orange-200 text-gray-700 hover:bg-orange-500 hover:text-white hover:border-orange-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <FaArrowLeft size={14} />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next achievement"
                className="w-10 h-10 rounded-full bg-white border border-orange-200 text-gray-700 hover:bg-orange-500 hover:text-white hover:border-orange-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
              >
                <FaArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <Swiper
          key={filter}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          loop={filtered.length > 4}
          autoplay={{
            delay: 2800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 16 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 4, spaceBetween: 20 },
          }}
          className="pb-12 achievements-swiper"
        >
          {filtered.map((achiv) => (
            <SwiperSlide key={achiv.name} className="h-full flex flex-col">
              <article className="group bg-white border border-orange-200/70 rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all duration-300 flex flex-col h-full">
                <div className="bg-[#faf7f2] rounded-2xl h-44 sm:h-48 w-full overflow-hidden p-3 flex items-center justify-center mb-4 border border-orange-100">
                  <img
                    src={achiv.img}
                    alt={achiv.name}
                    className="h-full w-full object-contain rounded-xl group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex flex-col flex-1 justify-between text-left px-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200/80 text-[11px] font-semibold">
                        <FaCalendarAlt className="text-[10px]" />
                        {achiv.time}
                      </span>
                      <span className="text-[11px] font-medium text-gray-500">
                        {achiv.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                      {achiv.name}
                    </h3>
                  </div>

                  <p className="flex items-center gap-1.5 text-sm text-gray-600 font-medium mt-3 pt-3 border-t border-orange-100">
                    <FaAward className="text-orange-500 shrink-0 text-xs" />
                    <span>{achiv.org}</span>
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .achievements-swiper { padding-bottom: 48px !important; }
        .achievements-swiper .swiper-wrapper { align-items: stretch; }
        .achievements-swiper .swiper-slide { height: auto; display: flex; width: 100% !important; flex-shrink: 0; }
        .achievements-swiper .swiper-pagination { bottom: 4px !important; }
        .achievements-swiper .swiper-pagination-bullet { background: #d6c7b2 !important; opacity: 1; }
        .achievements-swiper .swiper-pagination-bullet-active { background: #f97316 !important; }
      `}} />
    </section>
  );
};

export default Achivements;