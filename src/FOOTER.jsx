import React from "react";
import {
  FaChrome,
  FaLinkedin,
  FaYoutube,
  FaEnvelope,
  FaWhatsapp,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  const linkCls =
    "text-white/65 hover:text-white transition-colors duration-200";

  const iconCls =
    "h-10 w-10 rounded-xl border border-white/10 bg-white/5 grid place-items-center " +
    "text-white/80 hover:text-white hover:bg-white/10 hover:border-cyan-400/25 " +
    "transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/30";

  return (
    <footer className="relative border-t border-white/10 bg-[#070A0F]">
      {/* lightweight glow */}
      <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_20%_20%,rgba(34,211,238,0.08),transparent_60%),radial-gradient(55%_55%_at_80%_30%,rgba(16,185,129,0.06),transparent_60%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Top */}
        <div className="grid gap-8 lg:gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-white font-semibold tracking-tight text-lg sm:text-xl">
                  Fahad Ilyas
                </div>
                <p className="text-white/60 text-sm mt-2 leading-relaxed max-w-xl">
                  Software Engineer • Web & Mobile Developer • Web AI • Digital Marketing • YouTube Growth
                </p>
                <div className="mt-4 text-white/55 text-sm">Karachi, Pakistan</div>
              </div>

              {/* Back to top (desktop) */}
              <button
                onClick={scrollTop}
                className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl
                           border border-white/10 bg-white/5 text-white/80 hover:text-white
                           hover:bg-white/10 hover:border-cyan-400/25 transition-colors duration-200"
                aria-label="Back to top"
                type="button"
              >
                <FaArrowUp className="text-sm" />
                <span className="text-sm">Top</span>
              </button>
            </div>

            {/* Accent line */}
            <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-white font-semibold">Quick Links</div>
            <nav className="mt-3 flex flex-col gap-2 text-sm">
              <a className={linkCls} href="#about">
                About
              </a>
              <a className={linkCls} href="#services">
                Services
              </a>
              <a className={linkCls} href="#projects">
                Projects
              </a>
              <a className={linkCls} href="#contact">
                Contact
              </a>
            </nav>
          </div>

          {/* Social */}
          <div>
            <div className="text-white font-semibold">Connect</div>

            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="https://unityteck.blogspot.com/"
                target="_blank"
                rel="noreferrer"
                className={iconCls}
                aria-label="Website"
                title="Website"
              >
                <FaChrome />
              </a>

              <a
                href="https://www.linkedin.com/in/fahadmilyas"
                target="_blank"
                rel="noreferrer"
                className={iconCls}
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://www.youtube.com/@aonetvnews"
                target="_blank"
                rel="noreferrer"
                className={iconCls}
                aria-label="YouTube"
                title="YouTube"
              >
                <FaYoutube />
              </a>

              <a
                href="mailto:p4pakistan098@gmail.com"
                className={iconCls}
                aria-label="Email"
                title="Email"
              >
                <FaEnvelope />
              </a>

              <a
                href="https://wa.me/923162502498"
                target="_blank"
                rel="noreferrer"
                className={iconCls}
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>

            <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />

            {/* Back to top (mobile) */}
            <button
              onClick={scrollTop}
              className="mt-5 inline-flex sm:hidden items-center justify-center gap-2 w-full px-4 py-3 rounded-xl
                         border border-white/10 bg-white/5 text-white/80 hover:text-white
                         hover:bg-white/10 hover:border-cyan-400/25 transition-colors duration-200"
              aria-label="Back to top"
              type="button"
            >
              <FaArrowUp className="text-sm" />
              <span className="text-sm">Back to top</span>
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-white/50 text-sm">
            © {year} Fahad Ilyas. All rights reserved.
          </div>
          <div className="text-white/50 text-sm">
            Built with React + TailwindCSS
          </div>
        </div>
      </div>
    </footer>
  );
}