import { motion } from "motion/react";
import { GraduationCap, Award, Github } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-[#F7F9FA] scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            About Me
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Education</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-lg text-gray-900">
                    Bachelor of Information Technology
                  </h4>
                  <p className="text-blue-600 font-medium">President University</p>
                  <p className="text-gray-600">2024 - Present</p>
                  <div className="mt-2">
                    <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      GPA: 3.74/4.00
                    </span>
                  </div>
                </div>
                <div className="border-t border-blue-100 pt-4">
                  <h4 className="font-semibold text-lg text-gray-900">
                    High School - Science
                  </h4>
                  <p className="text-blue-600 font-medium">SMAN 10 Jambi City</p>
                  <p className="text-gray-600">2020 - 2023</p>
                  <div className="mt-2">
                    <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      GPA: 87.53
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Recent Awards</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-blue-100">
                  <div className="flex items-start gap-2 mb-2">
                    <Award className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900">Best Innovation Award</h4>
                      <p className="text-base text-gray-600">ICEC Bangkok, Thailand - Feb 2026</p>
                    </div>
                  </div>
                  <p className="text-base text-gray-700 ml-7">
                    DeafVision - AI Smart Glasses for Deaf Communities
                  </p>
                </div>

                <div className="bg-white p-4 rounded-lg border border-blue-100">
                  <div className="flex items-start gap-2 mb-2">
                    <Award className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900">Best Visual Slides Award</h4>
                      <p className="text-base text-gray-600">ICEC Bangkok, Thailand - Feb 2026</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-blue-100">
                  <div className="flex items-start gap-2">
                    <Award className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900">Top Rank 8 - CTF Competition</h4>
                      <p className="text-base text-gray-600">President University - Apr 2026 & Oct 2025</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-blue-100">
                  <a
                    href="https://github.com/srhdna35"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2 hover:text-blue-600 transition-colors"
                  >
                    <Github className="w-5 h-5 text-gray-700 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900">GitHub Profile</h4>
                      <p className="text-base text-blue-600">github.com/srhdna35</p>
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}