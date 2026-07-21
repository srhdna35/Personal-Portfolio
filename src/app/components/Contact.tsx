import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Mail, Linkedin, MapPin, Github, Send, CheckCircle2, AlertCircle } from "lucide-react";

// Replace this with your own reCAPTCHA v2 Site Key from
// https://www.google.com/recaptcha/admin/create
const RECAPTCHA_SITE_KEY = "6LfsuVQtAAAAAJKj0bhEMko9GWvLeM6aRnbMOSiZ";

declare global {
  interface Window {
    grecaptcha?: {
      render: (container: HTMLElement, params: Record<string, unknown>) => number;
      getResponse: (id?: number) => string;
      reset: (id?: number) => void;
    };
  }
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const [sent, setSent] = useState(false);

  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);

  useEffect(() => {
    const renderRecaptcha = () => {
      if (
        window.grecaptcha &&
        recaptchaContainerRef.current &&
        widgetIdRef.current === null
      ) {
        widgetIdRef.current = window.grecaptcha.render(recaptchaContainerRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
        });
      }
    };

    if (window.grecaptcha) {
      renderRecaptcha();
    } else {
      const interval = setInterval(() => {
        if (window.grecaptcha) {
          renderRecaptcha();
          clearInterval(interval);
        }
      }, 300);
      return () => clearInterval(interval);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const token = window.grecaptcha?.getResponse(widgetIdRef.current ?? undefined);

    if (!token) {
      setCaptchaError(true);
      return;
    }

    setCaptchaError(false);

    const subject = encodeURIComponent(`Portfolio Contact from ${name || "Website Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:sarahdianavaulinasitorus48@gmail.com?subject=${subject}&body=${body}`;

    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
    if (widgetIdRef.current !== null) {
      window.grecaptcha?.reset(widgetIdRef.current);
    }
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Get In Touch</h2>
          <p className="text-xl text-gray-600 mb-12">
            I'm always open to discussing new opportunities, projects, or collaborations.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <motion.a
              href="mailto:sarahdianavaulinasitorus48@gmail.com"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-all cursor-pointer flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-7 h-7 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                <p className="text-sm text-blue-600 break-all">
                  sarahdianavaulinasitorus48@gmail.com
                </p>
              </div>
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/sarah-diana-vaulina-sitorus-0b53b11ba/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-all cursor-pointer flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Linkedin className="w-7 h-7 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-1">LinkedIn</h3>
                <p className="text-sm text-blue-600">sarah-diana-vaulina-sitorus</p>
              </div>
            </motion.a>

            <motion.a
              href="https://github.com/srhdna35"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-all cursor-pointer flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Github className="w-7 h-7 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-1">GitHub</h3>
                <p className="text-sm text-blue-600">github.com/srhdna35</p>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-2xl shadow-lg border border-blue-100 flex items-center gap-4"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-7 h-7 text-white" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-900 mb-1">Location</h3>
                <p className="text-sm text-gray-600">North Cikarang, Bekasi, Indonesia</p>
              </div>
            </motion.div>
          </div>

          {/* Send a Message form with captcha */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-lg border border-blue-100 text-left mb-12"
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-blue-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all bg-white resize-none"
                  placeholder="What would you like to talk about?"
                />
              </div>

              {/* Google reCAPTCHA */}
              <div>
                <div ref={recaptchaContainerRef} />
                {captchaError && (
                  <p className="flex items-center gap-1.5 text-sm text-red-500 mt-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    Please verify that you're not a robot before sending.
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg cursor-pointer font-medium"
              >
                <Send className="w-5 h-5" />
                Send Message
              </motion.button>

              {sent && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  Your email app should have opened with the message ready to send.
                </motion.div>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="border-t border-blue-100 pt-8"
          >
            <p className="text-gray-600">
              © 2026 Sarah Diana Vaulina Sitorus. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}