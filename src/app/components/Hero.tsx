import { motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState, useRef } from "react";
import { Mail, Linkedin, MapPin, Github, Instagram, ChevronDown } from "lucide-react";
import profilePhoto from "../../imports/WhatsApp_Image_2026-06-16_at_20.39.50__1_.jpeg";

const ROLES = [
  "Information Technology Student",
  "Full-Stack Developer",
  "Mobile App Developer",
  "UI/UX Enthusiast",
];

function TypewriterText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <span className="inline-block bg-blue-100 text-blue-700 px-6 py-3 rounded-full text-lg font-medium min-w-[280px]">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  );
}

export function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [8, -8]);
  const rotateY = useTransform(mouseX, [-300, 300], [-8, 8]);

  const sectionRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="min-h-screen flex items-center justify-center bg-blue-50 px-6 py-20 relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Animated grid dots background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #081F5C 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-6xl w-full relative z-10">
        <div className="text-center">
          {/* Profile photo with 3D tilt + float */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotateY: 180 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.1, type: "spring", stiffness: 100 }}
            className="mb-8 flex justify-center"
            style={{ perspective: 800 }}
          >
            <motion.div
              style={{ rotateX, rotateY }}
              animate={{ y: [0, -12, 0] }}
              transition={{ y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" }, rotateX: { duration: 0 }, rotateY: { duration: 0 } }}
              className="relative"
            >
              <div className="w-36 h-36 rounded-full mx-auto shadow-2xl shadow-blue-500/40 overflow-hidden border-4 border-blue-500 relative">
                <img
                  src={profilePhoto}
                  alt="Sarah Diana Vaulina Sitorus"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Spinning ring around photo */}
              <motion.div
                className="absolute inset-[-6px] rounded-full border-2 border-dashed border-blue-400 opacity-60"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              {/* Pulse ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-blue-500"
                animate={{ scale: [1, 1.4, 1.4], opacity: [0.6, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
            </motion.div>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring" }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4"
          >
            {"Sarah Diana Vaulina Sitorus".split(" ").map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
                className="inline-block mr-4"
              >
                {word}
              </motion.span>
            ))}
          </motion.h1>

          {/* Typewriter role */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mb-8"
          >
            <TypewriterText />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Information Technology student with hands-on experience in full-stack web development,
            security operations, and Android mobile development. Passionate about building clean,
            maintainable code and designing intuitive user experiences.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.4 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {[
              {
                label: "Get In Touch",
                icon: <Mail className="w-5 h-5" />,
                primary: true,
                onClick: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
              },
              {
                label: "LinkedIn",
                icon: <Linkedin className="w-5 h-5" />,
                href: "https://www.linkedin.com/in/sarah-diana-vaulina-sitorus-0b53b11ba/",
              },
              {
                label: "GitHub",
                icon: <Github className="w-5 h-5" />,
                href: "https://github.com/srhdna35",
              },
            ].map((btn, i) =>
              btn.href ? (
                <motion.a
                  key={i}
                  href={btn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.07, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl"
                >
                  {btn.icon}
                  {btn.label}
                </motion.a>
              ) : (
                <motion.button
                  key={i}
                  onClick={btn.onClick}
                  whileHover={{ scale: 1.07, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl cursor-pointer"
                >
                  {btn.icon}
                  {btn.label}
                </motion.button>
              )
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.6 }}
            className="flex flex-wrap justify-center gap-6 text-gray-600"
          >
            {[
              { icon: <Instagram className="w-5 h-5 text-blue-600" />, text: "@srhdna35", href: "https://www.instagram.com/srhdna35?igsh=NGNpcmEwYWx3NTBv&utm_source=qr" },
              { icon: <MapPin className="w-5 h-5 text-blue-600" />, text: "North Cikarang, Bekasi" },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.7 + i * 0.15 }}
              >
                {item.icon}
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll down indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-blue-500 opacity-70"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.7 }}
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}