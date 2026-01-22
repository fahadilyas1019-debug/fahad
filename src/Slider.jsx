import React from "react";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  FaLinkedin,
  FaYoutube,
  FaEnvelope,
  FaWhatsapp,
  FaDownload,
} from "react-icons/fa";

import ProfileImg from "../public/fa.png";
import Pdf from "../public/webcv.pdf";

const stats = [
  { value: "5+ Years", label: "Professional Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "80K+", label: "YouTube Subscribers Managed" },
  { value: "95%", label: "Traffic / Growth Results" },
];

export default function Slider() {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative pt-24 md:pt-28 min-h-screen overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#070A0F]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_20%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(50%_50%_at_10%_80%,rgba(16,185,129,0.10),transparent_60%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55 }}
            className="order-2 lg:order-1 flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="absolute -inset-6 blur-2xl bg-cyan-400/10" />
              <motion.img
                src={ProfileImg}
                alt="Fahad Ilyas"
                className="relative w-[260px] xs:w-[290px] sm:w-[360px] lg:w-[630px] h-auto
                           object-cover rounded-2xl border border-white/10
                           shadow-[0_24px_90px_rgba(0,0,0,0.55)]"
                initial={{ scale: 0.98, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.03 }}
            className="order-1 lg:order-2"
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full
                         border border-white/10 bg-white/5 text-white/80 text-xs sm:text-sm
                         backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-300/80" />
              FAHAD ILYAS — Software Engineer • Web AI • Digital Growth
            </div>

            {/* Headline */}
            <h1
              className="mt-4 text-white font-semibold tracking-[-0.02em] leading-[1.05]
                         text-[clamp(2.05rem,4.6vw,2.6rem)] max-w-xl"
            >
              I build{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
                high-performing
              </span>{" "}
              <span className="text-white/70">Web & Mobile</span> products that{" "}
              <span className="text-white">convert</span>.
            </h1>

            {/* Typewriter skills */}
            <div className="mt-4 text-white/75 text-sm sm:text-base md:text-lg">
              <span className="mr-2">Focused on:</span>
              <span className="font-semibold text-white">
                <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  <Typewriter
                    words={[
                      "React.js & Next.js",
                      "React Native Apps",
                      "PHP & WordPress",
                      "Shopify Stores",
                      "SQL Server & MySQL",
                      "YouTube Automation",
                      "SEO & Digital Marketing",
                      "Web AI Integrations",
                    ]}
                    loop={0}
                    cursor
                    cursorStyle="|"
                    typeSpeed={65}
                    deleteSpeed={40}
                    delaySpeed={1100}
                  />
                </span>
              </span>
            </div>

            {/* Summary */}
            <p className="mt-5 text-white/65 leading-relaxed max-w-xl text-sm sm:text-base">
              Software Engineer with 5+ years of experience building scalable web
              apps, e-commerce stores, and cross-platform mobile products. Strong
              in React/React Native, PHP/WordPress, Shopify, Firebase, and
              databases (SQL Server, MySQL). I also help brands grow through
              YouTube automation + SEO, delivering up to 95% engagement
              improvement and managing AOne TV News (80K+ subscribers).
            </p>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => scrollToId("contact")}
                className="px-5 py-3 rounded-md text-[#061018] font-semibold
                           bg-gradient-to-r from-cyan-400 to-emerald-400
                           hover:from-cyan-300 hover:to-emerald-300 transition
                           shadow-[0_12px_36px_rgba(34,211,238,0.12)]"
              >
                Hire Me
              </button>

              <button
                onClick={() => scrollToId("about")}
                className="px-5 py-3 rounded-md border border-white/15 text-white/90
                           hover:bg-white/5 transition"
              >
                About
              </button>

              <a
                href={Pdf}
                download
                className="px-5 py-3 rounded-md border border-white/15 text-white/90
                           hover:bg-white/5 transition inline-flex items-center gap-2"
              >
                <FaDownload />
                Download CV
              </a>
            </div>

            {/* Social */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                className="h-11 w-11 rounded-md border border-white/10 bg-white/5 grid place-items-center
                           text-white/80 hover:text-white hover:border-cyan-400/40 hover:bg-white/10 transition"
                href="https://www.linkedin.com/in/YOUR-LINKEDIN"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                className="h-11 w-11 rounded-md border border-white/10 bg-white/5 grid place-items-center
                           text-white/80 hover:text-white hover:border-emerald-400/40 hover:bg-white/10 transition"
                href="https://www.youtube.com/@aonetvnews"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                title="YouTube"
              >
                <FaYoutube />
              </a>

              <a
                className="h-11 w-11 rounded-md border border-white/10 bg-white/5 grid place-items-center
                           text-white/80 hover:text-white hover:border-cyan-400/40 hover:bg-white/10 transition"
                href="mailto:p4pakistan098@gmail.com"
                aria-label="Email"
                title="Email"
              >
                <FaEnvelope />
              </a>

              <a
                className="h-11 w-11 rounded-md border border-white/10 bg-white/5 grid place-items-center
                           text-white/80 hover:text-white hover:border-emerald-400/40 hover:bg-white/10 transition"
                href="https://wa.me/923162502498"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <FaWhatsapp />
              </a>

              <div className="text-white/55 text-sm">
                YouTube: AOne TV News (80K+)
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="mt-12 lg:mt-14"
        >
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-white/10
                       bg-white/[0.04] backdrop-blur-md p-4 sm:p-5"
          >
            {stats.map((s) => (
              <div key={s.label} className="px-2 sm:px-3 py-2">
                <div className="text-white text-xl sm:text-2xl lg:text-3xl font-semibold">
                  {s.value}
                </div>
                <div className="text-white/60 text-xs sm:text-sm mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}