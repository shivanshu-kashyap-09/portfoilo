import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaAward } from "react-icons/fa";

const Education = () => {
  const educationList = [
    {
      level: "Undergraduate",
      title: "BCA",
      school: "COER University, Roorkee",
      score: "CGPA: 8.9",
    },
    {
      level: "Senior Secondary",
      title: (
        <span>
          Intermediate (12<sup>th</sup>)
        </span>
      ),
      school: "S.V.M Ranipur, Haridwar",
      score: "82.4%",
    },
    {
      level: "Secondary",
      title: (
        <span>
          High School (10<sup>th</sup>)
        </span>
      ),
      school: "S.V.M Ranipur, Haridwar",
      score: "82.1%",
    },
  ];

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#faf7f2] text-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl"
          >
            Academic <span className="text-orange-500">Qualification</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {educationList.map((edu, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl p-6 sm:p-7 border border-orange-200/70 shadow-sm hover:shadow-xl hover:border-orange-400 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-200 flex items-center justify-center text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <FaGraduationCap size={20} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#faf7f2] text-gray-600 border border-orange-200/80 text-xs font-semibold">
                    {edu.level}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                  {edu.title}
                </h3>

                <p className="text-sm text-gray-600 font-medium mt-1.5 mb-5">
                  {edu.school}
                </p>
              </div>

              <div className="pt-4 border-t border-orange-100 flex items-center justify-between">
                <span className="text-xs font-medium text-gray-500">Score</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-600 border border-orange-200 text-sm font-bold">
                  <FaAward className="text-xs" />
                  {edu.score}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;