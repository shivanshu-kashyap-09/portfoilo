import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaCheckCircle, FaMapMarkerAlt, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const Experience = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const experiences = [
    {
      initials: "EB",
      role: "Trainee Web Analyst",
      shortCompany: "Ebizon Pvt. Ltd.",
      company: "Ebizon pvt ltd",
      location: "Onsite",
      duration: "Aug 2026 – Present",
      current: true,
      tags: ["eCommerce", "REST APIs", "UI Debugging", "Performance"],
      points: [
        "Developed and customized responsive eCommerce web applications.",
        "Debugged and resolved application, API, UI, and performance issues.",
        "Collaborated with developers and project teams to analyze requirements, and deliver timely solutions."
      ]
    },
    {
      initials: "LA",
      role: "Software Developer Intern",
      shortCompany: "LMS Athena",
      company: "LMS Athena",
      location: "Onsite",
      duration: "Feb 2026 – May 2026",
      tags: ["React.js", "Node.js", "REST APIs", "AWS S3", "Agile"],
      points: [
        "Developed new features for a SaaS LMS using React.js, Node.js, and REST APIs.",
        "Integrated AWS S3 for scalable media storage, reducing upload latency by an estimated 35%.",
        "Participated in daily Agile stand-ups, sprint planning, and peer code reviews in a cross-functional team."
      ]
    },
    {
      initials: "CU",
      role: "Web Development Intern",
      shortCompany: "COER University",
      company: "COER University",
      location: "Roorkee, Uttarakhand",
      duration: "May 2025 – Jul 2025",
      tags: ["Responsive Web", "On-Page SEO", "Semantic HTML", "CSS Optimization"],
      points: [
        "Rebuilt and maintained the official university website, improving mobile responsiveness.",
        "Implemented on-page SEO improvements (meta tags, semantic HTML, image optimisation).",
        "Reduced average page load time by optimising CSS and compressing assets."
      ]
    },
    {
      initials: "HB",
      role: "Software Developer Intern",
      shortCompany: "HashedBit Innovations",
      company: "HashedBit Innovations Pvt. Ltd.",
      location: "Remote",
      duration: "Feb 2025 – May 2025",
      tags: ["React.js", "Node.js", "Git", "Production Deployment"],
      points: [
        "Contributed to live production features using React.js and Node.js in an Agile team environment.",
        "Debugged and resolved critical UI issues, improving component render performance.",
        "Gained hands-on experience with production deployment workflows, Git branching, and code reviews."
      ]
    }
  ];

  const activeExp = experiences[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? experiences.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === experiences.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#f5efe6] text-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl"
          >
            Work <span className="text-orange-500">Experience</span>
          </motion.h2>
        </div>

        <div className="bg-white rounded-3xl border border-orange-200/70 shadow-md p-4 sm:p-6 md:p-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Company Selector Sidebar */}
            <div
              role="tablist"
              aria-label="Work experience companies"
              className="flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 lg:w-72 shrink-0 border-b lg:border-b-0 lg:border-r border-orange-100 lg:pr-6"
            >
              {experiences.map((exp, index) => {
                const isSelected = index === selectedIndex;
                return (
                  <button
                    key={exp.shortCompany}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(index)}
                    className={`relative text-left p-3 sm:p-3.5 rounded-2xl transition-colors duration-200 shrink-0 lg:shrink cursor-pointer flex items-center gap-3 ${
                      isSelected
                        ? "text-gray-900"
                        : "text-gray-600 hover:bg-[#faf7f2] hover:text-gray-900"
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="activeExpTab"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        className="absolute inset-0 bg-gradient-to-r from-orange-50 to-amber-50/70 border border-orange-300 rounded-2xl shadow-sm"
                      />
                    )}

                    <div
                      className={`relative z-10 w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-orange-500 text-white shadow-sm"
                          : "bg-[#faf7f2] border border-orange-200/80 text-orange-600"
                      }`}
                    >
                      {exp.initials}
                    </div>

                    <div className="relative z-10 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold truncate">
                          {exp.shortCompany}
                        </p>
                        {exp.current && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-gray-500 truncate mt-0.5">
                        {exp.duration}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Experience Detail Panel */}
            <div className="flex-1 flex flex-col justify-between text-left min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedIndex}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    {/* Header Banner */}
                    <div className="bg-gradient-to-r from-[#fff7ed] to-[#faf7f2] rounded-2xl p-4 sm:p-5 border border-orange-200/60 mb-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-gray-700 border border-orange-200/80 text-xs font-semibold shadow-2xs">
                            <FaCalendarAlt className="text-orange-500 text-[11px]" />
                            {activeExp.duration}
                          </span>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-gray-600 border border-orange-200/80 text-xs font-medium shadow-2xs">
                            <FaMapMarkerAlt className="text-orange-500 text-[11px]" />
                            {activeExp.location}
                          </span>
                        </div>

                        {activeExp.current && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            Current Role
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900">
                        {activeExp.role}
                      </h3>

                      <p className="flex items-center gap-2 text-sm sm:text-base text-orange-600 font-semibold mt-1">
                        <FaBriefcase className="shrink-0 text-xs" />
                        <span>{activeExp.company}</span>
                      </p>
                    </div>

                    {/* Key Contributions */}
                    <div className="mb-6">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                        Key Responsibilities & Impact
                      </h4>
                      <ul className="space-y-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                        {activeExp.points.map((point, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <FaCheckCircle className="text-orange-500 shrink-0 mt-1 text-sm" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Focus Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {activeExp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[#faf7f2] border border-orange-200/80 text-orange-700 text-xs font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Controls */}
                  <div className="pt-4 border-t border-orange-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-500">
                      0{selectedIndex + 1} / 0{experiences.length}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={handlePrev}
                        aria-label="Previous experience"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#faf7f2] border border-orange-200/80 text-gray-700 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors text-xs font-semibold cursor-pointer"
                      >
                        <FaArrowLeft size={10} />
                        <span>Prev</span>
                      </button>
                      <button
                        onClick={handleNext}
                        aria-label="Next experience"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#faf7f2] border border-orange-200/80 text-gray-700 hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-colors text-xs font-semibold cursor-pointer"
                      >
                        <span>Next</span>
                        <FaArrowRight size={10} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
