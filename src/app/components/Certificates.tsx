import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Award, X, MapPin, Calendar } from "lucide-react";

import certBestInnovation from "../../imports/cert-best-innovation.png";
import certBestVisualSlides from "../../imports/cert-best-visual-slides.png";
import certGoogleAIProfessional from "../../imports/cert-google-ai-professional.png";
import certCoursera from "../../imports/cert-coursera-program.png";
import certAIFundamentals from "../../imports/cert-ai-fundamentals.png";
import certAIBrainstormingPlanning from "../../imports/cert-ai-brainstorming-planning.png";
import certAIResearchInsights from "../../imports/cert-ai-research-insights.png";
import certAIWritingCommunicating from "../../imports/cert-ai-writing-communicating.png";
import certAIContentCreation from "../../imports/cert-ai-content-creation.png";
import certAIDataAnalysis from "../../imports/cert-ai-data-analysis.png";
import certAIAppBuilding from "../../imports/cert-ai-app-building.png";
import certStudentCatalysts from "../../imports/student-catalysts.png";

export function Certificates() {
  const [selected, setSelected] = useState<number | null>(null);

  const certificates = [
    {
      title: "Best Innovation Award",
      image: certBestInnovation,
      event: "International Essay Competition and English Camp (ICEC)",
      location: "Chulalongkorn University, Thailand",
      date: "12 February 2026",
      essay:
        "DeafVision - A Multimodal AI Smart Glasses Framework to Enhance Language Accessibility for Deaf Communities Across Social and Educational Context",
    },
    {
      title: "Best Visual Slides Award",
      image: certBestVisualSlides,
      event: "International Essay Competition and English Camp (ICEC)",
      location: "Chulalongkorn University, Thailand",
      date: "12 February 2026",
      essay:
        "DeafVision - A Multimodal AI Smart Glasses Framework to Enhance Language Accessibility for Deaf Communities Across Social and Educational Context",
    },
    {
      title: "Google AI Professional Certificate",
      image: certGoogleAIProfessional,
      event: "Google Career Certificates — 7-course program, offered through Coursera",
      location: "Online",
      date: "3 June 2026",
      essay:
        "Fluent in applying AI across brainstorming, research, communication, content creation, data analysis, and app building — including a portfolio of 20+ AI-assisted artifacts and a vibe-coded custom AI solution.",
    },
    {
      title: "Coursera Program Certificate",
      image: certCoursera,
      event: "Coursera Verified Certificate",
      location: "Online",
      date: "3 June 2026",
    },
    {
      title: "AI Fundamentals",
      image: certAIFundamentals,
      event: "Google Career Certificates, offered through Coursera",
      location: "Online",
      date: "3 June 2026",
    },
    {
      title: "AI for Brainstorming and Planning",
      image: certAIBrainstormingPlanning,
      event: "Google Career Certificates, offered through Coursera",
      location: "Online",
      date: "3 June 2026",
    },
    {
      title: "AI for Research and Insights",
      image: certAIResearchInsights,
      event: "Google Career Certificates, offered through Coursera",
      location: "Online",
      date: "3 June 2026",
    },
    {
      title: "AI for Writing and Communicating",
      image: certAIWritingCommunicating,
      event: "Google Career Certificates, offered through Coursera",
      location: "Online",
      date: "3 June 2026",
    },
    {
      title: "AI for Content Creation",
      image: certAIContentCreation,
      event: "Google Career Certificates, offered through Coursera",
      location: "Online",
      date: "3 June 2026",
    },
    {
      title: "AI for Data Analysis",
      image: certAIDataAnalysis,
      event: "Google Career Certificates, offered through Coursera",
      location: "Online",
      date: "3 June 2026",
    },
    {
      title: "AI for App Building",
      image: certAIAppBuilding,
      event: "Google Career Certificates, offered through Coursera",
      location: "Online",
      date: "3 June 2026",
    },
    {
      title: "StudentsCatalyst National Batch 6",
      image: certStudentCatalysts,
      event: "Certificate of Completion — Youth Catalyst Foundation",
      location: "Online",
      date: "6 June 2026",
      essay:
        "Awarded in recognition of outstanding commitment and achievement in successfully completing StudentsCatalyst National Batch 6.",
    },
  ];

  return (
    <section id="certificates" className="py-20 px-6 bg-blue-50 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-gray-900 mb-3 text-center"
        >
          Certificates & Awards
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-gray-600 text-center mb-12"
        >
          Click a certificate to view it full size
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(index)}
              className="group text-left bg-white rounded-2xl shadow-lg border border-blue-100 hover:border-gold hover:shadow-2xl hover:shadow-gold/20 transition-all cursor-pointer overflow-hidden flex flex-col"
            >
              <div className="relative overflow-hidden bg-gray-100">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <div className="p-5">
                <div className="flex items-start gap-3 mb-2.5">
                  <div className="w-9 h-9 bg-gold rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    <Award className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-semibold text-base text-gray-900 leading-tight group-hover:text-gold-foreground transition-colors">
                    {cert.title}
                  </h3>
                </div>

                <p className="text-sm text-gray-700 mb-2.5 line-clamp-2">{cert.event}</p>

                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-500" />
                    {cert.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" />
                    {cert.date}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-6"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative max-w-3xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-12 right-0 text-white hover:text-blue-300 transition-colors"
                aria-label="Close"
              >
                <X className="w-8 h-8" />
              </button>
              <img
                src={certificates[selected].image}
                alt={certificates[selected].title}
                className="w-full rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}