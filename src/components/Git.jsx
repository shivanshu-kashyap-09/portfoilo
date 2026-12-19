import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaBookOpen, FaCodeBranch, FaProjectDiagram, FaCube, FaStar } from 'react-icons/fa'
import github_trophies from "../assets/github/github-trophies.png"
import github_stats from "../assets/github/github-stats.png"
import github_shark from "../assets/achivements/github-shark.png"
import github_pair from "../assets/achivements/github-pair.png"
import github_quickdraw from "../assets/achivements/github-quickdraw.png"
import github_yolo from "../assets/achivements/github-yolo.png"

const Git = () => {
  const focusAreas = [
    {
      area: "🚀 Full Stack Engineering",
      desc: "Architecting end-to-end web & mobile apps using React, React Native, Node.js, Express, FastAPI, MongoDB, and MySQL",
    },
    {
      area: "🤖 AI / ML & Deep Learning",
      desc: "Integrating LLM agents, TensorFlow models, OpenCV pipelines, and NumPy/Pandas workflows into live products",
    },
    {
      area: "☁️ Cloud & DevOps",
      desc: "Containerizing & shipping scalable services with Docker, Kubernetes, Git, Render, and Vercel",
    },
    {
      area: "🤝 Collaboration & Hiring",
      desc: "Open to Full-Time SDE / Full-Stack / AI-ML roles, startup MVPs, and open-source — Let's connect!",
      link: "mailto:kashyapshivanshu63@gmail.com",
    },
  ]

  const yearBreakdown = [
    { year: "2026", total: "1,143", commits: "90", prs: "8", privateCount: "1,040", url: "https://github.com/shivanshu-kashyap-09?tab=overview&from=2026-01-01&to=2026-12-31" },
    { year: "2025", total: "460", commits: "199", prs: "61", privateCount: "188", url: "https://github.com/shivanshu-kashyap-09?tab=overview&from=2025-01-01&to=2025-12-31" },
    { year: "2024 (from Oct)", total: "15", commits: "8", prs: "0", privateCount: "0", url: "https://github.com/shivanshu-kashyap-09?tab=overview&from=2024-01-01&to=2024-12-31" },
  ]

  const achievements = [
    { name: "Pull Shark", note: "(Silver)", img: github_shark },
    { name: "Pair Extraordinaire", note: "", img: github_pair },
    { name: "Quickdraw", note: "", img: github_quickdraw },
    { name: "YOLO", note: "", img: github_yolo },
  ]

  const projects = [
    {
      name: "Nexora",
      desc: "Enterprise-grade, multi-tenant order orchestration and fulfillment engine for modern e-commerce networks.",
      stack: "JavaScript, Node.js, React",
      links: [
        { label: "Frontend", url: "https://github.com/shivanshu-kashyap-09/Nexora_Frontend" },
        { label: "Backend", url: "https://github.com/shivanshu-kashyap-09/NEXORA_Backend" },
      ],
    },
    {
      name: "Veda AI",
      desc: "AI Assessment Creator web application.",
      stack: "JavaScript",
      links: [{ label: "Repository", url: "https://github.com/shivanshu-kashyap-09/veda-ai" }],
    },
    {
      name: "Inventory Management System",
      desc: "Full-stack MERN Inventory Management System with Swagger API docs, Vite, Tailwind CSS, and Chart.js.",
      stack: "MongoDB, Express, React, Node.js",
      links: [{ label: "Repository", url: "https://github.com/shivanshu-kashyap-09/Inventory_Management_System_ethara" }],
    },
    {
      name: "ChatApp",
      desc: "Real-time messaging application.",
      stack: "JavaScript",
      links: [{ label: "Repository", url: "https://github.com/shivanshu-kashyap-09/ChatApp" }],
    },
    {
      name: "Developer Portfolio",
      desc: "Personal portfolio showcasing projects, skills, and experience.",
      stack: "Web",
      links: [
        { label: "Live Site", url: "https://shivanshu-kashyap.onrender.com/" },
        { label: "Repo", url: "https://github.com/shivanshu-kashyap-09/portfoilo" },
      ],
    },
  ]

  const techGroups = [
    {
      title: "Languages",
      badges: [
        "https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E",
        "https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white",
        "https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54",
        "https://img.shields.io/badge/java-%23ED8B00.svg?style=for-the-badge&logo=openjdk&logoColor=white",
        "https://img.shields.io/badge/dart-%230175C2.svg?style=for-the-badge&logo=dart&logoColor=white",
        "https://img.shields.io/badge/c-%2300599C.svg?style=for-the-badge&logo=c&logoColor=white",
        "https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white",
        "https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white",
      ],
    },
    {
      title: "Frontend & Mobile",
      badges: [
        "https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB",
        "https://img.shields.io/badge/react_native-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB",
        "https://img.shields.io/badge/redux-%23593d88.svg?style=for-the-badge&logo=redux&logoColor=white",
        "https://img.shields.io/badge/-React%20Query-FF4154?style=for-the-badge&logo=react%20query&logoColor=white",
        "https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white",
        "https://img.shields.io/badge/React%20Hook%20Form-%23EC5990.svg?style=for-the-badge&logo=reacthookform&logoColor=white",
        "https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white",
        "https://img.shields.io/badge/radix%20ui-161618.svg?style=for-the-badge&logo=radix-ui&logoColor=white",
      ],
    },
    {
      title: "Backend & APIs",
      badges: [
        "https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white",
        "https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB",
        "https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi",
        "https://img.shields.io/badge/flask-%23000.svg?style=for-the-badge&logo=flask&logoColor=white",
        "https://img.shields.io/badge/spring-%236DB33F.svg?style=for-the-badge&logo=spring&logoColor=white",
        "https://img.shields.io/badge/laravel-%23FF2D20.svg?style=for-the-badge&logo=laravel&logoColor=white",
        "https://img.shields.io/badge/Socket.io-black?style=for-the-badge&logo=socket.io&badgeColor=010101",
        "https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens",
      ],
    },
    {
      title: "AI / ML & Data",
      badges: [
        "https://img.shields.io/badge/TensorFlow-%23FF6F00.svg?style=for-the-badge&logo=TensorFlow&logoColor=white",
        "https://img.shields.io/badge/opencv-%23white.svg?style=for-the-badge&logo=opencv&logoColor=white",
        "https://img.shields.io/badge/numpy-%23013243.svg?style=for-the-badge&logo=numpy&logoColor=white",
        "https://img.shields.io/badge/pandas-%23150458.svg?style=for-the-badge&logo=pandas&logoColor=white",
      ],
    },
    {
      title: "Databases & Caching",
      badges: [
        "https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white",
        "https://img.shields.io/badge/mysql-4479A1.svg?style=for-the-badge&logo=mysql&logoColor=white",
        "https://img.shields.io/badge/redis-%23DD0031.svg?style=for-the-badge&logo=redis&logoColor=white",
        "https://img.shields.io/badge/sqlite-%2307405e.svg?style=for-the-badge&logo=sqlite&logoColor=white",
      ],
    },
    {
      title: "DevOps, Cloud & Tools",
      badges: [
        "https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white",
        "https://img.shields.io/badge/kubernetes-%23326ce5.svg?style=for-the-badge&logo=kubernetes&logoColor=white",
        "https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white",
        "https://img.shields.io/badge/Render-%46E3B7.svg?style=for-the-badge&logo=render&logoColor=white",
        "https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white",
        "https://img.shields.io/badge/netlify-%23000000.svg?style=for-the-badge&logo=netlify&logoColor=%2300C7B7",
        "https://img.shields.io/badge/heroku-%23430098.svg?style=for-the-badge&logo=heroku&logoColor=white",
        "https://img.shields.io/badge/Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white",
        "https://img.shields.io/badge/-Swagger-%23Clojure?style=for-the-badge&logo=swagger&logoColor=white",
        "https://img.shields.io/badge/web3.js-F16822?style=for-the-badge&logo=web3.js&logoColor=white",
        "https://img.shields.io/badge/WordPress-%23117AC9.svg?style=for-the-badge&logo=WordPress&logoColor=white",
      ],
    },
  ]

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-20 px-4 sm:px-6 text-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl text-center sm:text-left"
          >
            GitHub <span className="text-orange-500">Profile</span>
          </motion.h2>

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

        {/* Authentic GitHub Dark Profile Shell */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-[#0d1117] text-[#e6edf3] rounded-2xl border border-[#30363d] shadow-2xl overflow-hidden"
        >
          {/* Top GitHub Profile Nav Bar */}
          <div className="bg-[#010409] border-b border-[#30363d] px-4 sm:px-6 pt-3 flex items-center gap-5 overflow-x-auto text-sm">
            <span className="inline-flex items-center gap-2 pb-3 border-b-2 border-[#f78166] font-semibold text-white whitespace-nowrap">
              <FaBookOpen className="text-[#7d8590]" />
              Overview
            </span>
            <a
              href="https://github.com/shivanshu-kashyap-09?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 pb-3 text-[#7d8590] hover:text-[#e6edf3] whitespace-nowrap"
            >
              <FaCodeBranch />
              Repositories
              <span className="px-2 py-0.5 text-xs rounded-full bg-[#30363d] text-[#e6edf3]">23</span>
            </a>
            <a
              href="https://github.com/shivanshu-kashyap-09?tab=projects"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 pb-3 text-[#7d8590] hover:text-[#e6edf3] whitespace-nowrap"
            >
              <FaProjectDiagram />
              Projects
            </a>
            <a
              href="https://github.com/shivanshu-kashyap-09?tab=packages"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 pb-3 text-[#7d8590] hover:text-[#e6edf3] whitespace-nowrap"
            >
              <FaCube />
              Packages
            </a>
            <a
              href="https://github.com/shivanshu-kashyap-09?tab=stars"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 pb-3 text-[#7d8590] hover:text-[#e6edf3] whitespace-nowrap"
            >
              <FaStar />
              Stars
            </a>
          </div>

          <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left GitHub Sidebar (Achievements + Highlights + Organizations) */}
            <div className="lg:col-span-4 space-y-5">
              <div className="rounded-xl border border-[#30363d] bg-[#161b22]/60 p-4">
                <img
                  src={github_trophies}
                  alt="GitHub Achievements, Highlights & Organizations"
                  className="w-full h-auto rounded-lg object-contain"
                />
              </div>
            </div>

            {/* Right Main README.md Box */}
            <div className="lg:col-span-8 border border-[#30363d] rounded-xl bg-[#0d1117] overflow-hidden text-left">
              <div className="px-4 py-2.5 border-b border-[#30363d] bg-[#161b22] text-xs font-mono text-[#e6edf3] flex items-center justify-between">
                <span>shivanshu-kashyap-09 / README.md</span>
                <a
                  href="https://github.com/shivanshu-kashyap-09"
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#58a6ff] hover:underline font-sans"
                >
                  View on GitHub ↗
                </a>
              </div>

              <div className="p-5 sm:p-7 space-y-8 text-sm">
                {/* Centered Hero Block */}
                <div className="text-center space-y-4 pb-6 border-b border-[#30363d]">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    👋 Hi, I'm Shivanshu Kashyap
                  </h3>
                  <div className="flex justify-center">
                    <img
                      src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1000&color=F97316&center=true&vCenter=true&width=620&lines=Full+Stack+Developer+%7C+MERN+%26+FastAPI;Building+AI-Powered+Systems+%26+Multi-Tenant+Apps;Exploring+Deep+Learning+%26+LLM+Agents;Open+to+Full-Time+Roles+%26+Freelance+Builds"
                      alt="Typing SVG"
                      className="max-w-full h-auto"
                    />
                  </div>
                  <div className="flex flex-wrap justify-center gap-2">
                    <a href="https://shivanshu-kashyap.onrender.com/" target="_blank" rel="noreferrer">
                      <img src="https://img.shields.io/badge/Live%20Portfolio-shivanshu--kashyap.onrender.com-f97316?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio" className="h-7" />
                    </a>
                    <a href="mailto:kashyapshivanshu63@gmail.com?subject=Hiring%20Inquiry%20-%20Full%20Stack%20%2F%20AI-ML%20Developer">
                      <img src="https://img.shields.io/badge/Hire%20Me-Available%20for%20Opportunities-22c55e?style=for-the-badge&logo=handshake&logoColor=white" alt="Hire Me" className="h-7" />
                    </a>
                    <a href="https://www.linkedin.com/in/shivanshu-kashyap-18b426244/" target="_blank" rel="noreferrer">
                      <img src="https://img.shields.io/badge/LinkedIn-%230077B5.svg?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" className="h-7" />
                    </a>
                    <a href="https://instagram.com/shivanshu_kashyap_09" target="_blank" rel="noreferrer">
                      <img src="https://img.shields.io/badge/Instagram-%23E4405F.svg?style=for-the-badge&logo=Instagram&logoColor=white" alt="Instagram" className="h-7" />
                    </a>
                    <a href="mailto:kashyapshivanshu63@gmail.com">
                      <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" className="h-7" />
                    </a>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8b949e]">
                    📍 <strong className="text-[#e6edf3]">Uttarakhand, India</strong> • 🗓️ <strong className="text-[#e6edf3]">On GitHub since Oct 2024</strong>
                  </p>
                </div>

                {/* About Me */}
                <div className="space-y-4 pb-6 border-b border-[#30363d]">
                  <h4 className="text-lg font-bold text-white">👨‍💻 About Me</h4>
                  <blockquote className="border-l-4 border-[#30363d] pl-4 text-[#8b949e] italic">
                    "Turning complex ideas into scalable, AI-powered products — from backend architecture to pixel-clean UI."
                  </blockquote>
                  <p className="text-[#c9d1d9] leading-relaxed">
                    I'm a <strong className="text-white">Full Stack Developer & AI/ML Enthusiast</strong> from <strong className="text-white">Uttarakhand, India</strong>, passionate about engineering production-grade web applications and intelligent software systems. Whether it's designing multi-tenant order-orchestration engines (<a href="https://github.com/shivanshu-kashyap-09/NEXORA_Backend" target="_blank" rel="noreferrer" className="text-[#58a6ff] hover:underline font-semibold">Nexora</a>), building AI assessment platforms (<a href="https://github.com/shivanshu-kashyap-09/veda-ai" target="_blank" rel="noreferrer" className="text-[#58a6ff] hover:underline font-semibold">Veda AI</a>), or shipping full-stack MERN & FastAPI apps, I focus on <strong className="text-white">clean architecture, performance, and real-world impact</strong>.
                  </p>

                  <div className="overflow-x-auto rounded-lg border border-[#30363d]">
                    <table className="w-full text-xs sm:text-sm">
                      <thead className="bg-[#161b22] text-white border-b border-[#30363d]">
                        <tr>
                          <th className="px-3.5 py-2.5 text-left font-semibold">Focus Area</th>
                          <th className="px-3.5 py-2.5 text-left font-semibold">What I Do</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#30363d]">
                        {focusAreas.map((item) => (
                          <tr key={item.area} className="hover:bg-[#161b22]/50">
                            <td className="px-3.5 py-2.5 font-semibold text-white whitespace-nowrap">{item.area}</td>
                            <td className="px-3.5 py-2.5 text-[#c9d1d9]">
                              {item.link ? (
                                <a href={item.link} className="hover:text-[#58a6ff]">
                                  {item.desc}
                                </a>
                              ) : (
                                item.desc
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Real GitHub Activity */}
                <div className="space-y-4 pb-6 border-b border-[#30363d]">
                  <h4 className="text-lg font-bold text-white">📊 Real GitHub Activity (Year-Wise Breakdown)</h4>
                  <div className="overflow-x-auto rounded-lg border border-[#30363d]">
                    <table className="w-full text-xs sm:text-sm">
                      <thead className="bg-[#161b22] text-white border-b border-[#30363d]">
                        <tr>
                          <th className="px-3 py-2 text-left">Year</th>
                          <th className="px-3 py-2 text-center">Total Contributions</th>
                          <th className="px-3 py-2 text-center">Public Commits</th>
                          <th className="px-3 py-2 text-center">Pull Requests</th>
                          <th className="px-3 py-2 text-center">Private Contributions</th>
                          <th className="px-3 py-2 text-right">View on GitHub</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#30363d]">
                        {yearBreakdown.map((row) => (
                          <tr key={row.year}>
                            <td className="px-3 py-2 font-semibold text-white">{row.year}</td>
                            <td className="px-3 py-2 text-center font-bold text-white">{row.total}</td>
                            <td className="px-3 py-2 text-center font-mono text-[#c9d1d9]">{row.commits}</td>
                            <td className="px-3 py-2 text-center font-mono text-[#c9d1d9]">{row.prs}</td>
                            <td className="px-3 py-2 text-center font-mono text-[#c9d1d9]">{row.privateCount}</td>
                            <td className="px-3 py-2 text-right">
                              <a href={row.url} target="_blank" rel="noreferrer" className="text-[#58a6ff] hover:underline">
                                View ↗
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p className="text-xs sm:text-sm text-[#c9d1d9] border-l-4 border-[#30363d] pl-3">
                    <strong className="text-white">All-Time Total (2024–2026):</strong> <strong className="text-white">1,618 Contributions</strong> • <strong className="text-white">Public Repositories: 23</strong> • <strong className="text-white">Top Languages:</strong> JavaScript (19), Java (6), Python (2), TypeScript (2), Dart (1), C (1)
                  </p>

                  <div className="rounded-xl overflow-hidden border border-[#30363d] bg-[#161b22]/50 p-2">
                    <img
                      src={github_stats}
                      alt="GitHub Stats, Most Used Languages & Streak"
                      className="w-full h-auto rounded-lg object-contain"
                    />
                  </div>
                </div>

                {/* GitHub Achievements */}
                <div className="space-y-4 pb-6 border-b border-[#30363d]">
                  <h4 className="text-lg font-bold text-white">🏆 GitHub Achievements</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    {achievements.map((item) => (
                      <div key={item.name} className="p-3 rounded-lg border border-[#30363d] bg-[#161b22]/60 flex flex-col items-center">
                        <img src={item.img} alt={item.name} className="w-16 h-16 object-contain mb-2" />
                        <span className="text-xs font-bold text-white">{item.name}</span>
                        {item.note && <span className="text-[11px] text-[#8b949e] italic">{item.note}</span>}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Featured Public Projects */}
                <div className="space-y-4 pb-6 border-b border-[#30363d]">
                  <h4 className="text-lg font-bold text-white">🚀 Featured Public Projects</h4>
                  <div className="overflow-x-auto rounded-lg border border-[#30363d]">
                    <table className="w-full text-xs sm:text-sm">
                      <thead className="bg-[#161b22] text-white border-b border-[#30363d]">
                        <tr>
                          <th className="px-3 py-2 text-left">Project</th>
                          <th className="px-3 py-2 text-left">Description</th>
                          <th className="px-3 py-2 text-left">Stack</th>
                          <th className="px-3 py-2 text-right">Links</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#30363d]">
                        {projects.map((p) => (
                          <tr key={p.name}>
                            <td className="px-3 py-2.5 font-bold text-white whitespace-nowrap">{p.name}</td>
                            <td className="px-3 py-2.5 text-[#c9d1d9]">{p.desc}</td>
                            <td className="px-3 py-2.5 text-[#8b949e] whitespace-nowrap">{p.stack}</td>
                            <td className="px-3 py-2.5 text-right whitespace-nowrap space-x-2">
                              {p.links.map((l) => (
                                <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="text-[#58a6ff] hover:underline">
                                  {l.label}
                                </a>
                              ))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Tech Stack Badges */}
                <div className="space-y-4">
                  <h4 className="text-lg font-bold text-white">💻 Tech Stack</h4>
                  <div className="space-y-3">
                    {techGroups.map((group) => (
                      <div key={group.title}>
                        <p className="text-xs font-bold text-[#e6edf3] mb-1.5">{group.title}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {group.badges.map((src, i) => (
                            <img key={i} src={src} alt={group.title} className="h-6 rounded-xs" loading="lazy" />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Git