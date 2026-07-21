import { motion } from "motion/react";
import { Code2, Smartphone, BarChart3, GraduationCap, Plane, ArrowUpRight, Github, Lock } from "lucide-react";

export function Projects() {
  const projects = [
    {
      title: "EduCorp LMS - Learning Management System",
      date: "2026 (Ongoing)",
      icon: <GraduationCap className="w-6 h-6" />,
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
      icon: <BarChart3 className="w-6 h-6" />,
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
      icon: <Smartphone className="w-6 h-6" />,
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
      icon: <Lock className="w-6 h-6" />,
      description: "C++ implementation of a 16-bit encryption and decryption algorithm",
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
      icon: <Code2 className="w-6 h-6" />,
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
      icon: <Plane className="w-6 h-6" />,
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
          Click any project to view its source code on GitHub
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-lg border border-blue-100 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-200/50 transition-all cursor-pointer flex flex-col"
            >
              {/* Corner GitHub indicator */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border border-blue-200 flex items-center justify-center text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-4 h-4" />
              </div>

              {project.status && (
                <span className="absolute top-4 left-4 bg-amber-100 text-amber-700 text-xs font-medium px-3 py-1 rounded-full">
                  {project.status}
                </span>
              )}

              <div className={`flex items-start gap-4 mb-4 ${project.status ? "mt-8" : ""}`}>
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:bg-blue-700 transition-colors">
                  {project.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900 mb-1 leading-tight group-hover:text-blue-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-blue-600">{project.date}</p>
                </div>
              </div>

              <p className="text-gray-700 mb-4 text-sm">{project.description}</p>

              <ul className="space-y-2 mb-4">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-blue-600 mt-1 flex-shrink-0">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-3 border-t border-blue-100 flex items-center gap-2 text-sm font-medium text-blue-600 group-hover:text-blue-700">
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}