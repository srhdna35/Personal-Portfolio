import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Code2, Smartphone, BarChart3, GraduationCap, Plane, ArrowUpRight, Github, Lock, Maximize2, X } from "lucide-react";

import projectEduCorp from "../../imports/project-educorp.png";
import projectPrism from "../../imports/project-prism.png";
import projectBookingDoctor from "../../imports/project-booking-doctor.png";
import project16BitEncryption from "../../imports/project-16bit-encryption.png";
import projectStatisticCalculator from "../../imports/project-statistic-calculator.png";
import projectTriviliki from "../../imports/project-triviliki.png";

export function Projects() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const projects = [
    {
      title: "EduCorp LMS - Learning Management System",
      date: "2026 (Ongoing)",
      icon: <GraduationCap className="w-5 h-5" />,
      image: projectEduCorp,
      description: "Multi-role learning management system frontend for corporate training",
      highlights: [
        "Built with React.js, Tailwind CSS v4, and Vite",
        "Scaffolded pages and components for 4 user roles: Employee, Manager, HR, and Trainer",
        "Designed a mock service layer built to swap seamlessly to real API endpoints"
      ],
      tags: ["React.js", "Tailwind v4", "Vite", "Frontend Architecture"],
      repo: "https://github.com/stitchhhhhhh/stitch",
      status: "In Progress"
    },
    {
      title: "PRISM - Predictive Real-Time Industrial Self Managing System",
      date: "May 2026",
      icon: <BarChart3 className="w-5 h-5" />,
      image: projectPrism,
      description: "AI-driven predictive maintenance system for industrial automation",
      highlights: [
        "Designed technical architecture and user interfaces in cross-functional team",
        "Utilized Figma to create system wireframes and prototypes",
        "Contributed to requirements analysis and feature scoping in agile workflow"
      ],
      tags: ["AI", "Figma", "Agile", "Industrial Automation"],
      repo: "https://github.com/annisaregita07/PRISM-PROJECT"
    },
    {
      title: "BookingDoctor - Android Mobile Application",
      date: "January 2026",
      icon: <Smartphone className="w-5 h-5" />,
      image: projectBookingDoctor,
      description: "Android mobile application for doctor appointment booking",
      highlights: [
        "Built with Java and Android SDK",
        "Designed native UI screens for doctor listing and scheduling",
        "Conducted functional testing to verify user flows and resolve bugs"
      ],
      tags: ["Java", "Android SDK", "UI Design", "QA Testing"],
      repo: "https://github.com/srhdna35/BookingDoctor"
    },
    {
      title: "16-Bit Encryption and Decryption in C++",
      date: "January - April 2026",
      icon: <Lock className="w-5 h-5" />,
      image: project16BitEncryption,
      description: "C++ implementation of a 16-bit encryption and decryption algorithm with SRM Cyber Audit dashboard",
      highlights: [
        "Implemented custom 16-bit encryption and decryption logic in C++",
        "Applied bitwise operations for data transformation",
        "Explored fundamental cryptography concepts through hands-on coding"
      ],
      tags: ["C++", "Cryptography", "Bitwise Operations"],
      repo: "https://github.com/annisaregita07/16-Bit-Encryption-and-Decryption-in-Cpp"
    },
    {
      title: "Statistic Calculator - Web Application",
      date: "June 2025",
      icon: <Code2 className="w-5 h-5" />,
      image: projectStatisticCalculator,
      description: "Python-based web application for automated quantitative data analysis",
      highlights: [
        "Built with Python and Flask framework",
        "Applied clean code principles and SOLID practices",
        "Performed end-to-end functional testing for calculation accuracy"
      ],
      tags: ["Python", "Flask", "Clean Code", "Testing"],
      repo: "https://github.com/srhdna35/statistic_calculator"
    },
    {
      title: "Triviliki - Flight Ticket Booking Platform",
      date: "January - April 2025",
      icon: <Plane className="w-5 h-5" />,
      image: projectTriviliki,
      description: "Web platform for browsing and booking flight tickets, built with a team",
      highlights: [
        "Worked as Full-Stack Developer within a team",
        "Built booking flow from search to confirmation",
        "Collaborated on both frontend and backend implementation"
      ],
      tags: ["Full-Stack", "Team Project", "Web Development"],
      repo: "https://github.com/ilfa99/triviliki"
    }
  ];

  return (
    <section id="portfolio" className="py-20 px-6 bg-[#F7F9FA] scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-gray-900 mb-3 text-center"
        >
          Portfolio
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-gray-600 text-center mb-12"
        >
          Click a screenshot to preview or open its repository on GitHub
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group bg-white rounded-2xl shadow-lg border border-blue-100 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-200/50 transition-all overflow-hidden flex flex-col"
            >
              {/* Photo Banner */}
              <div 
                className="relative overflow-hidden bg-gray-100 h-48 cursor-pointer group/img"
                onClick={() => setSelectedImage(index)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover/img:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity flex items-end justify-between p-4">
                  <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-semibold px-3 py-1.5 rounded-lg shadow flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-blue-600" />
                    Preview Screenshot
                  </span>
                </div>

                {project.status && (
                  <span className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                    {project.status}
                  </span>
                )}
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:bg-blue-700 transition-colors">
                    {project.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-base text-gray-900 leading-snug group-hover:text-blue-700 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-blue-600 font-medium mt-0.5">{project.date}</p>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 text-sm leading-relaxed">{project.description}</p>

                <ul className="space-y-1.5 mb-4">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-gray-600">
                      <span className="text-blue-600 flex-shrink-0 mt-0.5">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-0.5 rounded-md text-[11px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-900 transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative max-w-4xl w-full bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 bg-gray-950/80 border-b border-gray-800 text-white">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                    {projects[selectedImage].icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-base leading-tight">
                      {projects[selectedImage].title}
                    </h3>
                    <p className="text-xs text-gray-400">{projects[selectedImage].date}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-3 bg-black flex justify-center max-h-[70vh] overflow-auto">
                <img
                  src={projects[selectedImage].image}
                  alt={projects[selectedImage].title}
                  className="w-full h-auto object-contain rounded-lg max-h-[65vh]"
                />
              </div>

              <div className="p-4 bg-gray-950 border-t border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-gray-300 max-w-xl">
                  {projects[selectedImage].description}
                </p>
                <a
                  href={projects[selectedImage].repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors flex-shrink-0"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}