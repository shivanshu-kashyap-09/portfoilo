import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaFire, FaChartBar, FaMedal } from 'react-icons/fa'
import github_profile from "../assets/github/github-profile.png"
import github_streak from "../assets/github/github-steak.png"

const Git = () => {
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
      img: "https://github-profile-trophy.vercel.app/?username=shivanshu-kashyap-09&theme=flat&no-bg=true&margin-w=4&margin-h=4&column=3",
      alt: "GitHub Trophies",
      url: "https://github.com/shivanshu-kashyap-09?tab=achievements"
    },
    {
      title: "GitHub Contribution Stats",
      subtitle: "Languages & Metrics",
      icon: FaGithub,
      img: "https://github-readme-stats.vercel.app/api?username=shivanshu-kashyap-09&show_icons=true&theme=default&hide_border=true&bg_color=faf7f2&title_color=f97316&icon_color=f97316&text_color=374151",
      alt: "GitHub Stats",
      url: "https://github.com/shivanshu-kashyap-09"
    }
  ]

  return (
    <section className="bg-[#faf7f2] py-16 sm:py-20 px-4 sm:px-6 text-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="text-center sm:text-left">
            <motion.h2
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl"
            >
              GitHub <span className="text-orange-500">Activity & Achievements</span>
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
                transition={{ duration: 0.5, delay: idx * 0.15 }}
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
