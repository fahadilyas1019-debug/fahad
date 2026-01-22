import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Projects", id: "projects" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const reduceMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  // Close menu on ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll background
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setScrolled(window.scrollY > 14));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock body scroll when menu open (mobile UX)
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : prev;
    return () => (document.body.style.overflow = prev);
  }, [open]);

  const navClass = useMemo(
    () =>
      [
        "border-b transition-colors duration-200",
        scrolled
          ? "bg-[#070A0F]/75 backdrop-blur-xl border-white/10"
          : "bg-transparent border-transparent",
      ].join(" "),
    [scrolled]
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <motion.nav
        className={navClass}
        initial={reduceMotion ? false : { y: -8, opacity: 0 }}
        animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => scrollToId("home")}
            className="flex items-center gap-3 select-none text-left"
            aria-label="Go to Home"
            type="button"
          >
            <span
              className="w-10 h-10 rounded-full grid place-items-center
                         border border-white/10 bg-gradient-to-r from-cyan-400/15 to-emerald-400/15
                         text-white font-semibold"
            >
              F
            </span>

            <div className="leading-tight">
              <div className="text-white font-semibold tracking-tight">
                Fahad Ilyas
              </div>
              <div className="text-white/55 text-xs">
                Software Engineer • Web • Mobile • Growth
              </div>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7">
            {LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => scrollToId(l.id)}
                type="button"
                className="group relative text-white/80 hover:text-white transition-colors text-sm"
              >
                {l.label}
                <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-gradient-to-r from-cyan-400 to-emerald-400 group-hover:w-full transition-all duration-300" />
              </button>
            ))}

            <button
              onClick={() => scrollToId("contact")}
              type="button"
              className="px-4 py-2.5 rounded-xl text-[#061018] font-semibold text-sm
                         bg-gradient-to-r from-cyan-400 to-emerald-400
                         hover:from-cyan-300 hover:to-emerald-300 transition
                         shadow-[0_10px_30px_rgba(34,211,238,0.15)]"
            >
              Let’s Talk
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden h-10 w-10 rounded-xl border border-white/10 bg-white/5
                       grid place-items-center text-white/85 hover:text-white hover:bg-white/10 transition"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle Menu"
            type="button"
          >
            {open ? <HiOutlineX size={22} /> : <HiOutlineMenuAlt3 size={22} />}
          </button>
        </div>

        {/* Mobile Menu (overlay panel for better UX) */}
        <AnimatePresence>
          {open && (
            <motion.div
              className="md:hidden fixed inset-0 top-16 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              {/* Backdrop */}
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="absolute inset-0 bg-black/55"
              />

              {/* Panel */}
              <motion.div
                initial={reduceMotion ? { opacity: 0 } : { y: -8, opacity: 0 }}
                animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { y: -8, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="relative border-t border-white/10 bg-[#070A0F]/90 backdrop-blur-xl"
              >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-2">
                  {LINKS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => scrollToId(l.id)}
                      type="button"
                      className="text-left px-4 py-3 rounded-xl text-white/85
                                 border border-transparent hover:border-white/10
                                 hover:bg-white/5 transition"
                    >
                      {l.label}
                    </button>
                  ))}

                  <button
                    onClick={() => scrollToId("contact")}
                    type="button"
                    className="mt-2 px-4 py-3 rounded-xl text-[#061018] font-semibold
                               bg-gradient-to-r from-cyan-400 to-emerald-400
                               hover:from-cyan-300 hover:to-emerald-300 transition"
                  >
                    Let’s Talk
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}