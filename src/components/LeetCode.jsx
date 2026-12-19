import React from "react";
import { motion } from "framer-motion";
import { SiLeetcode } from "react-icons/si";
import {
  FaExternalLinkAlt,
  FaFire,
  FaMedal,
  FaTrophy,
  FaCalendarCheck,
} from "react-icons/fa";
import leetcodeProfileImg from "../assets/leetcode-profile.jpg";
import leetcode2025 from "../assets/achivements/leetcode2025.png";
import leetcode365 from "../assets/achivements/leetcode365.jpg";
import leetcode200 from "../assets/achivements/leetcode200.png";
import leetcode100 from "../assets/achivements/leetcode100.png";
import leetcode50 from "../assets/achivements/leetcode50.png";

const LeetCode = () => {
  const difficulties = [
    {
      label: "Easy",
      solved: 402,
      total: 980,
      color: "bg-emerald-500",
      pill: "text-emerald-700 bg-emerald-50 border-emerald-200",
    },
    {
      label: "Medium",
      solved: 303,
      total: 2162,
      color: "bg-amber-500",
      pill: "text-amber-700 bg-amber-50 border-amber-200",
    },
    {
      label: "Hard",
      solved: 38,
      total: 1001,
      color: "bg-rose-500",
      pill: "text-rose-700 bg-rose-50 border-rose-200",
    },
  ];

  const stats = [
    { label: "Global Rank", value: "88,272", icon: FaTrophy },
    { label: "2025 Submissions", value: "1,311", icon: FaCalendarCheck },
    { label: "Active Days (2025)", value: "365", icon: FaCalendarCheck },
    { label: "Max Streak", value: "457 Days", icon: FaFire },
  ];

  const badges = [
    { name: "365 Days", img: leetcode365 },
    { name: "Annual 2025", img: leetcode2025 },
    { name: "200 Days", img: leetcode200 },
    { name: "100 Days", img: leetcode100 },
    { name: "50 Days", img: leetcode50 },
  ];

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-20 px-4 sm:px-6 text-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="text-center sm:text-left">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl"
            >
              LeetCode & <span className="text-orange-500">Problem Solving</span>
            </motion.h2>
          </div>

          <a
            href="https://leetcode.com/u/Shivanshu_09/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 self-center sm:self-auto px-5 py-2.5 rounded-full bg-white border border-orange-200 text-gray-800 hover:bg-orange-500 hover:text-white hover:border-orange-500 shadow-sm transition-all duration-300 text-sm font-semibold"
          >
            <SiLeetcode size={18} className="text-orange-500 group-hover:text-white" />
            <span>@Shivanshu_09</span>
            <FaExternalLinkAlt size={12} />
          </a>
        </div>

        {/* Top Bento Row: Solved Breakdown + Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-8">
          {/* Solved Breakdown Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-7 border border-orange-200/70 shadow-sm flex flex-col justify-between text-left"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-orange-100">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                    Problems Solved
                  </p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                      743
                    </span>
                    <span className="text-sm font-semibold text-gray-400">
                      / 4,143
                    </span>
                  </div>
                </div>

                <span className="px-3.5 py-1.5 rounded-full bg-orange-50 text-orange-600 border border-orange-200 text-xs font-bold">
                  50 Attempting
                </span>
              </div>

              <div className="space-y-4">
                {difficulties.map((diff) => {
                  const pct = Math.round((diff.solved / diff.total) * 100);
                  return (
                    <div key={diff.label}>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-xs font-bold ${diff.pill}`}
                        >
                          {diff.label}
                        </span>
                        <span className="font-bold text-gray-800">
                          {diff.solved}{" "}
                          <span className="text-gray-400 font-medium">
                            / {diff.total}
                          </span>
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-[#faf7f2] overflow-hidden border border-orange-100">
                        <div
                          className={`h-full rounded-full ${diff.color}`}
                          style={{ width: `${Math.max(pct, 4)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-orange-100">
              {["Java", "C", "Python", "DSA", "MernStack"].map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-[#faf7f2] border border-orange-200/80 text-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Stats & Badges Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-7 border border-orange-200/70 shadow-sm flex flex-col justify-between text-left"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6">
              {stats.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="p-4 rounded-2xl bg-[#faf7f2] border border-orange-200/70"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-500 mb-1">
                      <Icon className="text-orange-500" />
                      <span>{item.label}</span>
                    </div>
                    <p className="text-lg sm:text-2xl font-extrabold text-gray-900">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-orange-100">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                  <FaMedal className="text-orange-500" />
                  10 Badges Earned • Latest: 365 Days Badge
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {badges.map((badge) => (
                  <div
                    key={badge.name}
                    className="flex flex-col items-center text-center p-2.5 rounded-2xl bg-[#faf7f2] border border-orange-200/70"
                  >
                    <img
                      src={badge.img}
                      alt={badge.name}
                      className="w-11 h-11 object-contain mb-1.5"
                    />
                    <span className="text-[11px] font-bold text-gray-800">
                      {badge.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified Profile Screenshot Card */}
        <motion.a
          href="https://leetcode.com/u/Shivanshu_09/"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          viewport={{ once: true }}
          className="group block bg-white rounded-3xl p-4 sm:p-6 border border-orange-200/70 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all duration-300"
        >
          <div className="bg-[#faf7f2] rounded-2xl p-2 sm:p-3 overflow-hidden border border-orange-100">
            <img
              src={leetcodeProfileImg}
              alt="LeetCode Profile - Shivanshu_09"
              className="w-full h-auto object-contain rounded-xl group-hover:scale-[1.01] transition-transform duration-300"
            />
          </div>
        </motion.a>
      </div>
    </section>
  );
};

export default LeetCode;