import { motion } from "motion/react";
import { Briefcase, Users } from "lucide-react";

export function Experience() {
  const workExperience = [
    {
      role: "Data Input & Validation Staff (Part-Time)",
      company: "Academic Bureau - President University",
      period: "2024 - 2025",
      location: "Bekasi Regency, Indonesia",
      achievements: [
        "Processed, cleaned, and validated large datasets containing 1,000+ student records with 100% accuracy",
        "Conducted data quality assurance by identifying anomalies and resolving discrepancies",
        "Streamlined data retrieval processes to support data-driven administrative operations"
      ]
    }
  ];

  const organizations = [
    {
      role: "Student Member",
      org: "StudentCatalysts",
      period: "2025 - Present",
      achievements: [
        "Selected as Top 150 delegate nationwide from thousands of applicants",
        "Managed real client engagement with Maiimi (PT Mari Sini Bermimpi)",
        "Conducted 3 virtual consultations and audited 60-day marketing executions",
        "Co-developed brand communication strategy and playbook"
      ]
    },
    {
      role: "General Treasurer",
      org: "President University Student Council (PUSC)",
      period: "2024 - 2025",
      achievements: [
        "Managed organizational finances, budgeting and expense tracking",
        "Prepared financial reports ensuring transparency and accountability"
      ]
    },
    {
      role: "Chairperson of Student Council",
      org: "SMAN 10 Jambi City",
      period: "2022 - 2023",
      achievements: [
        "Coordinated school activities and collaborated with donors and sponsors",
        "Reviewed and approved all file licensing activities for school events"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-blue-50 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-gray-900 mb-12 text-center"
        >
          Experience
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Work Experience</h3>
            </div>

            {workExperience.map((exp, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100">
                <h4 className="font-semibold text-lg text-gray-900 mb-1">{exp.role}</h4>
                <p className="text-blue-600 font-medium mb-1">{exp.company}</p>
                <p className="text-sm text-gray-600 mb-4">{exp.period} • {exp.location}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-base text-gray-700">
                      <span className="text-blue-600 mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">Organizations</h3>
            </div>

            <div className="space-y-4">
              {organizations.map((org, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100">
                  <h4 className="font-semibold text-lg text-gray-900 mb-1">{org.role}</h4>
                  <p className="text-blue-600 font-medium mb-1">{org.org}</p>
                  <p className="text-sm text-gray-600 mb-3">{org.period}</p>
                  <ul className="space-y-2">
                    {org.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-blue-600 mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}