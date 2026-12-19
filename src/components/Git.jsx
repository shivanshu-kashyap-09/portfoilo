import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FaGithub,
  FaExternalLinkAlt,
  FaFire,
  FaChartBar,
  FaMedal,
  FaBookOpen,
  FaCodeBranch,
  FaHistory,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaStar,
} from 'react-icons/fa'
import github_profile from "../assets/github/github-profile.png"
import github_streak from "../assets/github/github-steak.png"
import github_trophies from "../assets/github/github-trophies.png"
import github_stats from "../assets/github/github-stats.png"
import github_shark from "../assets/achivements/github-shark.png"
import github_pair from "../assets/achivements/github-pair.png"
import github_quickdraw from "../assets/achivements/github-quickdraw.png"
import github_yolo from "../assets/achivements/github-yolo.png"

const Git = () => {
  const [activeTab, setActiveTab] = useState("overview")

  const tabs = [
    { id: "overview", label: "Overview", icon: FaBookOpen },
    { id: "repositories", label: "Repositories", count: 23, icon: FaCodeBranch },
    { id: "activity", label: "Activity Breakdown", icon: FaHistory },
  ]

  const cards = [
    {
      title: "Profile Overview",
      subtitle: "Repositories & Stats",
      icon: FaChartBar,
      img: github_profile,
      alt: "GitHub Profile",
      url: "https://github.com/shivanshu-kashyap-09"
    },
    {
      title: "Contribution Streak",
      subtitle: "Consistency & Activity",
      icon: FaFire,
      img: github_streak,
      alt: "GitHub Streak",
      url: "https://github.com/shivanshu-kashyap-09"
    },
    {
      title: "GitHub Trophies & Achievements",
      subtitle: "Badges, Pull Shark & Highlights",
      icon: FaMedal,
      img: github_trophies,
      alt: "GitHub Trophies",
      url: "https://github.com/shivanshu-kashyap-09?tab=achievements"
    },
    {
      title: "GitHub Contribution Stats",
      subtitle: "Languages & Metrics",
      icon: FaGithub,
      img: github_stats,
      alt: "GitHub Stats",
      url: "https://github.com/shivanshu-kashyap-09"
    }
  ]

  const focusAreas = [
    {
      area: "Full Stack Engineering",
      desc: "Architecting end-to-end web & mobile apps using React, React Native, Node.js, Express, FastAPI, MongoDB, and MySQL",
    },
    {
      area: "AI / ML & Deep Learning",
      desc: "Integrating LLM agents, TensorFlow models, OpenCV pipelines, and NumPy/Pandas workflows into live products",
    },
    {
      area: "Cloud & DevOps",
      desc: "Containerizing & shipping scalable services with Docker, Kubernetes, Git, Render, and Vercel",
    },
    {
      area: "Collaboration & Hiring",
      desc: "Open to Full-Time SDE / Full-Stack / AI-ML roles, startup MVPs, and open-source",
    },
  ]

  const yearBreakdown = [
    {
      year: "2026",
      total: "1,143",
      commits: "90",
      prs: "8",
      privateCount: "1,040",
      url: "https://github.com/shivanshu-kashyap-09?tab=overview&from=2026-01-01&to=2026-12-31",
    },
    {
      year: "2025",
      total: "460",
      commits: "199",
      prs: "61",
      privateCount: "188",
      url: "https://github.com/shivanshu-kashyap-09?tab=overview&from=2025-01-01&to=2025-12-31",
    },
    {
      year: "2024 (from Oct)",
      total: "15",
      commits: "8",
      prs: "0",
      privateCount: "0",
      url: "https://github.com/shivanshu-kashyap-09?tab=overview&from=2024-01-01&to=2024-12-31",
    },
  ]

  const githubBadges = [
    { name: "Pull Shark", tier: "Silver (x3)", img: github_shark },
    { name: "Pair Extraordinaire", tier: "Unlocked", img: github_pair },
    { name: "Quickdraw", tier: "Unlocked", img: github_quickdraw },
    { name: "YOLO", tier: "Unlocked", img: github_yolo },
  ]

  const publicProjects = [
    {
      name: "Nexora",
      desc: "Enterprise-grade, multi-tenant order orchestration and fulfillment engine for modern e-commerce networks.",
      stack: ["JavaScript", "Node.js", "React"],
      links: [
        { label: "Frontend", url: "https://github.com/shivanshu-kashyap-09/Nexora_Frontend" },
        { label: "Backend", url: "https://github.com/shivanshu-kashyap-09/NEXORA_Backend" },
      ],
    },
    {
      name: "Veda AI",
      desc: "AI Assessment Creator web application.",
      stack: ["JavaScript", "AI"],
      links: [
        { label: "Repository", url: "https://github.com/shivanshu-kashyap-09/veda-ai" },
      ],
    },
    {
      name: "Inventory Management System",
      desc: "Full-stack MERN Inventory Management System with Swagger API docs, Vite, Tailwind CSS, and Chart.js.",
      stack: ["MongoDB", "Express", "React", "Node.js"],
      links: [
        { label: "Repository", url: "https://github.com/shivanshu-kashyap-09/Inventory_Management_System_ethara" },
      ],
    },
    {
      name: "ChatApp",
      desc: "Real-time messaging application.",
      stack: ["JavaScript", "Socket.io"],
      links: [
        { label: "Repository", url: "https://github.com/shivanshu-kashyap-09/ChatApp" },
      ],
    },
    {
      name: "Developer Portfolio",
      desc: "Personal portfolio showcasing projects, skills, and experience.",
      stack: ["React", "Tailwind CSS"],
      links: [
        { label: "Live Site", url: "https://shivanshu-kashyap.onrender.com/" },
        { label: "Repo", url: "https://github.com/shivanshu-kashyap-09/portfoilo" },
      ],
    },
  ]

  const topLanguages = [
    { name: "JavaScript", count: 19 },
    { name: "Java", count: 6 },
    { name: "Python", count: 2 },
    { name: "TypeScript", count: 2 },
    { name: "Dart", count: 1 },
    { name: "C", count: 1 },
  ]

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-20 px-4 sm:px-6 text-gray-900">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="text-center sm:text-left">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl"
            >
              GitHub <span className="text-orange-500">Profile & Activity</span>
            </motion.h2>
          </div>

          <a
            href="https://github.com/shivanshu-kashyap-09"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 self-center sm:self-auto px-5 py-2.5 rounded-full bg-white border border-orange-200 text-gray-800 hover:bg-orange-500 hover:text-white hover:border-orange-500 shadow-sm transition-all duration-300 text-sm font-semibold"
          >
            <FaGithub size={18} />
            <span>@shivanshu-kashyap-09</span>
            <FaExternalLinkAlt size={12} />
          </a>
        </div>

        {/* GitHub Profile Tab Container */}
        <div className="bg-white rounded-3xl border border-orange-200/80 shadow-sm overflow-hidden mb-10">
          {/* GitHub-style Navigation Tabs */}
          <div className="bg-[#faf7f2] border-b border-orange-200/70 px-4 sm:px-6 pt-3 flex items-center gap-2 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer rounded-t-xl ${
                    isActive
                      ? "bg-white text-gray-900 border-t border-x border-orange-200/80 -mb-px"
                      : "text-gray-600 hover:text-orange-600 hover:bg-white/60"
                  }`}
                >
                  <Icon className={isActive ? "text-orange-500" : "text-gray-400"} size={14} />
                  <span>{tab.label}</span>
                  {tab.count && (
                    <span className="px-2 py-0.5 text-[11px] rounded-full bg-orange-100 text-orange-700 font-bold">
                      {tab.count}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          <div className="p-5 sm:p-8">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-8"
                >
                  {/* README.md Header */}
                  <div className="border border-orange-200/70 rounded-2xl overflow-hidden">
                    <div className="bg-[#faf7f2] px-4 py-2.5 border-b border-orange-200/70 flex items-center justify-between text-xs text-gray-600 font-mono">
                      <span>shivanshu-kashyap-09 / README.md</span>
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 font-sans font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Available for Opportunities
                      </span>
                    </div>

                    <div className="p-5 sm:p-6 space-y-6 text-left">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                          Hi, I'm Shivanshu Kashyap
                        </h3>
                        <p className="text-sm sm:text-base text-orange-600 font-semibold mt-1">
                          Full Stack Developer | MERN & FastAPI • AI-Powered Systems & Multi-Tenant Apps
                        </p>
                        <div className="flex flex-wrap items-center gap-4 mt-3 text-xs sm:text-sm text-gray-600">
                          <span className="inline-flex items-center gap-1.5">
                            <FaMapMarkerAlt className="text-orange-500" />
                            Uttarakhand, India
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <FaCalendarAlt className="text-orange-500" />
                            On GitHub since Oct 2024
                          </span>
                        </div>
                      </div>

                      <blockquote className="border-l-4 border-orange-500 pl-4 py-1 bg-[#faf7f2] rounded-r-xl text-sm text-gray-700 italic">
                        "Turning complex ideas into scalable, AI-powered products — from backend architecture to pixel-clean UI."
                      </blockquote>

                      {/* Focus Areas Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {focusAreas.map((item) => (
                          <div
                            key={item.area}
                            className="p-4 rounded-2xl bg-[#faf7f2] border border-orange-200/70"
                          >
                            <h4 className="text-sm font-bold text-gray-900 mb-1">
                              {item.area}
                            </h4>
                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* GitHub Achievement Badges */}
                      <div>
                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                          GitHub Achievements
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {githubBadges.map((badge) => (
                            <div
                              key={badge.name}
                              className="flex flex-col items-center text-center p-3 rounded-2xl bg-[#faf7f2] border border-orange-200/70"
                            >
                              <img
                                src={badge.img}
                                alt={badge.name}
                                className="w-12 h-12 object-contain mb-2"
                              />
                              <span className="text-xs font-bold text-gray-900">
                                {badge.name}
                              </span>
                              <span className="text-[11px] text-orange-600 font-medium">
                                {badge.tier}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "repositories" && (
                <motion.div
                  key="repositories"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left"
                >
                  {publicProjects.map((repo) => (
                    <div
                      key={repo.name}
                      className="p-5 rounded-2xl bg-[#faf7f2] border border-orange-200/70 hover:border-orange-400 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h4 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                            <FaCodeBranch className="text-orange-500 text-sm" />
                            <span>{repo.name}</span>
                          </h4>
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white border border-orange-200 text-gray-600 font-semibold">
                            Public
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                          {repo.desc}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-orange-200/60">
                        <div className="flex flex-wrap gap-1.5">
                          {repo.stack.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] px-2.5 py-0.5 rounded-full bg-white text-orange-600 border border-orange-200/80 font-semibold"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2">
                          {repo.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-gray-800 hover:text-orange-600 underline decoration-orange-400 underline-offset-4"
                            >
                              <span>{link.label}</span>
                              <FaExternalLinkAlt size={10} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "activity" && (
                <motion.div
                  key="activity"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6 text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#faf7f2] border border-orange-200/70">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                        All-Time Total (2024–2026)
                      </p>
                      <p className="text-lg sm:text-xl font-extrabold text-gray-900 mt-0.5">
                        1,618 Contributions • 23 Public Repositories
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {topLanguages.map((lang) => (
                        <span
                          key={lang.name}
                          className="text-xs px-2.5 py-1 rounded-full bg-white border border-orange-200 text-gray-700 font-semibold"
                        >
                          {lang.name} ({lang.count})
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Year-Wise Breakdown Table */}
                  <div className="overflow-x-auto rounded-2xl border border-orange-200/70">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-[#faf7f2] text-gray-700 border-b border-orange-200/70">
                        <tr>
                          <th className="px-4 py-3 font-bold">Year</th>
                          <th className="px-4 py-3 font-bold text-center">Total Contributions</th>
                          <th className="px-4 py-3 font-bold text-center">Public Commits</th>
                          <th className="px-4 py-3 font-bold text-center">Pull Requests</th>
                          <th className="px-4 py-3 font-bold text-center">Private Contributions</th>
                          <th className="px-4 py-3 font-bold text-right">GitHub</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-orange-100 bg-white">
                        {yearBreakdown.map((row) => (
                          <tr key={row.year} className="hover:bg-[#faf7f2]/70 transition-colors">
                            <td className="px-4 py-3 font-bold text-gray-900">{row.year}</td>
                            <td className="px-4 py-3 text-center font-extrabold text-orange-600">{row.total}</td>
                            <td className="px-4 py-3 text-center text-gray-700">{row.commits}</td>
                            <td className="px-4 py-3 text-center text-gray-700">{row.prs}</td>
                            <td className="px-4 py-3 text-center text-gray-700">{row.privateCount}</td>
                            <td className="px-4 py-3 text-right">
                              <a
                                href={row.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 hover:underline"
                              >
                                <span>View</span>
                                <FaExternalLinkAlt size={10} />
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 4 GitHub Visual Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {cards.map((card, idx) => {
            const Icon = card.icon
            return (
              <motion.a
                key={card.title}
                href={card.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-3xl p-5 sm:p-6 border border-orange-200/70 shadow-sm hover:shadow-xl hover:border-orange-400 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-orange-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-200 flex items-center justify-center text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <Icon size={18} />
                      </div>
                      <div className="text-left">
                        <h3 className="text-base sm:text-lg font-bold text-gray-900">
                          {card.title}
                        </h3>
                        <p className="text-xs text-gray-500">{card.subtitle}</p>
                      </div>
                    </div>
                    <FaExternalLinkAlt className="text-gray-400 group-hover:text-orange-500 transition-colors text-sm" />
                  </div>
                </div>

                <div className="bg-[#faf7f2] rounded-2xl p-4 sm:p-5 overflow-hidden border border-orange-100/80 flex items-center justify-center min-h-[180px]">
                  <img
                    src={card.img}
                    alt={card.alt}
                    className="w-full h-auto object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Git