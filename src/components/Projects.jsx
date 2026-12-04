import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaLock, FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

// Asset Imports
import portfolio from '../assets/achivements/portfolio.png'
import foodio from '../assets/achivements/foodio.png'
import aiTripmate from '../assets/achivements/aitripmate.png'
import aiChatBot from '../assets/achivements/aichatbot.png'
import chatApp from '../assets/achivements/chatapp.png'
import eventify from '../assets/achivements/eventify.png'
import kisanMitra from '../assets/achivements/kisanmitra.png'
import nirmaniix from '../assets/achivements/nirmaniix.png'
import infotechsm from '../assets/achivements/infotechsm.png'

const Projects = () => {
  const swiperRef = useRef(null)

  const projects = [
    {
      name: "Portfolio",
      live_link: "https://shivanshu-kashyap.onrender.com/",
      github_link: "https://github.com/shivanshu-kashyap-09/portfolio.git",
      image: portfolio,
      tags: ["React", "Tailwind", "Framer Motion"],
      description: "A high-performance personal portfolio featuring fluid animations and a mobile-first interactive UI."
    },
    {
      name: "Foodio",
      live_link: "https://foodios.onrender.com/",
      github_link: "https://github.com/shivanshu-kashyap-09/foodio.git",
      image: foodio,
      tags: ["React", "Node.js", "Socket.io", "MySQL"],
      description: "Production-ready food ordering platform with real-time WebSocket order tracking, AI chatbot, and Razorpay integration."
    },
    {
      name: "Ai-Tripmate",
      live_link: "https://ai-tripmate-ui.onrender.com/",
      github_link: "https://github.com/shivanshu-kashyap-09/Ai-Tripmate-ui.git",
      image: aiTripmate,
      tags: ["Spring Boot", "React", "MongoDB"],
      description: "AI-powered trip planner that generates personalized itineraries based on user preferences."
    },
    {
      name: "AI ChatBot",
      live_link: "https://chat-with-ai-30na.onrender.com/",
      github_link: "https://github.com/shivanshu-kashyap-09/chatbot.git",
      image: aiChatBot,
      tags: ["Groq AI", "React", "Node.js"],
      description: "Intelligent chatbot using Groq AI for context-aware responses and real-time interaction."
    },
    {
      name: "ChatApp",
      live_link: "https://chat-app.onrender.com/",
      github_link: "https://github.com/shivanshu-kashyap-09/chatApp.git",
      image: chatApp,
      tags: ["Socket.io", "React", "Express"],
      description: "Real-time messaging application with group chat features and JWT authentication."
    },
    {
      name: "Eventify",
      live_link: "https://eventify.onrender.com/",
      github_link: "https://github.com/shivanshu-kashyap-09/eventify.git",
      image: eventify,
      tags: ["MERN Stack", "OAuth2", "Tailwind"],
      description: "An event management platform for creating, managing, and RSVPing to events."
    },
    {
      name: "KisanMitra",
      live_link: "https://kisanmitra.onrender.com/",
      github_link: "https://github.com/rohan700976/AiFarmerAssistantWeb.git",
      image: kisanMitra,
      tags: ["MERN", "AI", "Agriculture"],
      description: "Agriculture assistance platform providing crop recommendations and weather updates."
    },
    {
      name: "Nirmaniix",
      live_link: "https://nirmaniix.online/",
      github_link: "Private Repository",
      image: nirmaniix,
      tags: ["MERN", "Management", "Construction"],
      description: "Project management platform tailored for construction tracking and resource collaboration."
    },
    {
      name: "InfoTech SM",
      live_link: "https://infotechsm.in/",
      github_link: "Private Repository",
      image: infotechsm,
      tags: ["Social Media", "MERN", "Real-time"],
      description: "A feature-rich social media platform with real-time notifications and post interactions."
    }
  ]

  return (
    <section className="bg-[#f5efe6] py-16 sm:py-20 px-4 sm:px-6 text-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="font-extrabold text-gray-900 tracking-tight text-3xl sm:text-5xl text-center sm:text-left"
          >
            Featured <span className="text-orange-500">Projects</span>
          </motion.h2>

          <div className="flex items-center justify-center gap-2.5">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full bg-white border border-orange-200 text-gray-700 hover:bg-orange-500 hover:text-white hover:border-orange-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaArrowLeft size={14} />
            </button>
            <button
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next project"
              className="w-10 h-10 rounded-full bg-white border border-orange-200 text-gray-700 hover:bg-orange-500 hover:text-white hover:border-orange-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            >
              <FaArrowRight size={14} />
            </button>
          </div>
        </div>

        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper
          }}
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3200,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            0: { slidesPerView: 1, spaceBetween: 16 },
            640: { slidesPerView: 1.5, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1024: { slidesPerView: 3, spaceBetween: 28 },
          }}
          className="pb-12 projects-swiper"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.name} className="h-auto">
              <article className="group bg-white rounded-3xl overflow-hidden border border-orange-200/70 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all duration-300 flex flex-col h-full">
                <div className="relative h-48 sm:h-52 overflow-hidden bg-[#faf7f2] border-b border-orange-100">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between text-left">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags?.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-semibold px-2.5 py-0.5 bg-orange-50 text-orange-600 rounded-full border border-orange-200/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {project.name}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3 min-h-[60px]">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-orange-100">
                    <a
                      href={project.live_link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500 text-white text-xs sm:text-sm font-semibold hover:bg-orange-600 transition-colors shadow-sm"
                    >
                      <span>Live Demo</span>
                      <FaExternalLinkAlt size={11} />
                    </a>

                    {project.github_link !== "Private Repository" ? (
                      <a
                        href={project.github_link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#faf7f2] border border-orange-200 text-gray-800 hover:border-orange-500 hover:text-orange-600 text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <FaGithub size={14} />
                        <span>Code</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 text-gray-500 text-xs font-medium">
                        <FaLock size={11} />
                        <span>Private</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .projects-swiper { padding-bottom: 48px !important; }
        .projects-swiper .swiper-wrapper { align-items: stretch; }
        .projects-swiper .swiper-slide { height: auto; display: flex; }
        .projects-swiper .swiper-pagination { bottom: 4px !important; }
        .projects-swiper .swiper-pagination-bullet { background: #d6c7b2 !important; opacity: 1; }
        .projects-swiper .swiper-pagination-bullet-active { background: #f97316 !important; }
      `}} />
    </section>
  )
}

export default Projects