import { motion } from "motion/react";
import { Code, Database, Shield, Globe, Lock } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Web & Mobile Development",
      icon: <Code className="w-6 h-6" />,
      skills: [
        "React.js",
        "Python (Flask)",
        "JavaScript (Node.js)",
        "PHP",
        "Java (Android SDK)",
        "HTML & CSS / Tailwind CSS",
        "REST API",
        "Git",
        "SQL (MySQL, SQLite)",
        "SOLID Principles"
      ]
    },
    {
      title: "Cybersecurity & CTF",
      icon: <Lock className="w-6 h-6" />,
      skills: [
        "Capture The Flag (Crypto, Forensics, Steganography)",
        "MITRE ATT&CK Framework",
        "Diamond Model of Intrusion Analysis",
        "Cyber Kill Chain",
        "Threat Modeling & Risk Matrix",
        "Burp Suite",
        "Wireshark",
        "Nmap",
        "VirusTotal",
        "NetworkMiner"
      ]
    },
    {
      title: "QA & Testing",
      icon: <Shield className="w-6 h-6" />,
      skills: [
        "Manual Testing",
        "Functional & Regression Testing",
        "Bug Reporting",
        "Test Case Design"
      ]
    },
    {
      title: "UI/UX & Design",
      icon: <Globe className="w-6 h-6" />,
      skills: [
        "Figma (Wireframing & Prototyping)",
        "Canva",
        "User Flow Design",
        "Responsive UI Principles"
      ]
    },
    {
      title: "Data & Analysis",
      icon: <Database className="w-6 h-6" />,
      skills: [
        "Python (Pandas, NumPy, Matplotlib)",
        "SQL (MySQL, SQLite)",
        "Microsoft Excel",
        "Google Spreadsheets"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-[#F7F9FA] scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-gray-900 mb-12 text-center"
        >
          Skills & Expertise
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: index * 0.1 + idx * 0.05 }}
                    viewport={{ once: true }}
                    className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium border border-blue-200 hover:bg-blue-100 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-navy to-[#1c2f47] p-8 rounded-2xl shadow-xl text-white text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gold/20 rounded-full blur-3xl -mr-10 -mt-10" />
          <h3 className="text-2xl font-bold mb-4 relative">Key Strengths</h3>
          <div className="grid md:grid-cols-3 gap-6 relative">
            <div>
              <div className="text-4xl font-bold mb-2 text-gold-light">3.74</div>
              <p className="text-blue-100">GPA / 4.00</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-gold-light">1,000+</div>
              <p className="text-blue-100">Student Records Processed</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-gold-light">Top 8</div>
              <p className="text-blue-100">CTF Competitions</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}