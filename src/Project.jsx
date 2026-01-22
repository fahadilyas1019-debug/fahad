// Projects.jsx (optimized + fixed app modal sizing for 1024x1024 images)
import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import Reveal from "./components/Reveal";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import { FaExternalLinkAlt, FaWordpress } from "react-icons/fa";
import {
  MdClose,
  MdLockOutline,
  MdAdminPanelSettings,
  MdSearch,
  MdChevronLeft,
  MdChevronRight,
} from "react-icons/md";
import { SiReact, SiFirebase, SiShopify } from "react-icons/si";

const FILTERS = ["All", "Mobile Apps", "WordPress", "Shopify"];

const projects = [
  {
    title: "Plano World Market",
    subtitle: "Grocery shopping platform (Web + Mobile + Admin)",
  tech: ["WordPress", "SEO", "Performance","E-commerce store"],
    link: "https://planoworldmarket.com/",
    image: "/h.webp",
    category: ["Mobile Apps"],
    kind: "web",
  },
  {
    title: "Qaumi Akhbar",
    subtitle: "Urdu news website (WordPress) + SEO optimization",
    tech: ["WordPress", "SEO", "Performance"],
    link: "https://qaumiakhbar.com/",
    image: "/q.webp",
    category: ["WordPress"],
    kind: "web",
  },
  {
    title: "One Jewellery Shop",
    subtitle: "Shopify e-commerce store",
    tech: ["Shopify", "Theme Customization"],
    link: "https://onejewelleryshop.com/",
    image: "/o.webp",
    category: ["Shopify"],
    kind: "web",
  },
  {
    title: "Modest Clothing",
    subtitle: "Shopify fashion store (PK + global customers)",
    tech: ["Shopify", "E-commerce", "UI/UX"],
    link: "https://www.shopmodest.pk/",
    image: "/m.webp",
    category: ["Shopify"],
    kind: "web",
  },
  {
    title: "Swiss Pharma",
    subtitle: "Corporate website (WordPress)",
    tech: ["WordPress", "Performance", "SEO-ready"],
    link: "https://swisspharma.org/",
    image: "/sf.webp",
    category: ["WordPress"],
    kind: "web",
  },
  {
    title: "EUROCON (HVAC OEM Engineering)",
    subtitle: "Corporate website (WordPress)",
    tech: ["WordPress", "Corporate UI"],
    link: "https://eurocon.com.pk/",
    image: "/u.webp",
    category: ["WordPress"],
    kind: "web",
  },
  {
    title: "Scissors Thread",
    subtitle: "Industrial product website (WordPress)",
    tech: ["WordPress", "Catalog UI"],
    link: "https://scissorsthread.com/",
    image: "/s.webp",
    category: ["WordPress"],
    kind: "web",
  },
  {
    title: "Halal Meat App",
    subtitle: "Mobile commerce app + React admin panel",
    tech: ["React Native", "Firebase", "React Admin"],
    link: null,
    image: "/ha.webp",
    category: ["Mobile Apps"],
    kind: "app",
  },
  {
    title: "Anari Grocery (Karachi)",
    subtitle: "Grocery app + admin panel",
    tech: ["React Native", "Firebase", "React Admin"],
    link: null,
    image: "/aa.webp",
    category: ["Mobile Apps"],
    kind: "app",
  },
];

const techIcon = (t) => {
  const key = t.toLowerCase();
  if (key.includes("react native")) return <SiReact className="text-cyan-300" />;
  if (key === "react") return <SiReact className="text-cyan-300" />;
  if (key.includes("firebase")) return <SiFirebase className="text-emerald-300" />;
  if (key.includes("shopify")) return <SiShopify className="text-emerald-300" />;
  if (key.includes("wordpress")) return <FaWordpress className="text-cyan-300" />;
  if (key.includes("admin")) return <MdAdminPanelSettings className="text-emerald-300" />;
  if (key.includes("seo")) return <MdSearch className="text-cyan-200" />;
  return <span className="h-2 w-2 rounded-full bg-white/40" />;
};

function TechPill({ text }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-white/70">
      <span className="text-sm leading-none">{techIcon(text)}</span>
      {text}
    </span>
  );
}

function Media({ src, alt, kind = "web", priority = false }) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  // Cards: web -> cover looks best, app -> contain (so UI not cropped)
  const fitClass = kind === "app" ? "object-contain" : "object-cover";

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
      {!loaded && !error && (
        <div className="absolute inset-0 bg-white/[0.04]">
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-white/0 via-white/10 to-white/0" />
        </div>
      )}

      {!error && (
        <img
          src={src}
          alt={alt}
          width={1024}
          height={1024}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          // If React warns about fetchpriority, remove this prop:
          fetchpriority={priority ? "high" : "auto"}
          className={`absolute inset-0 h-full w-full ${fitClass} ${
            loaded ? "opacity-100" : "opacity-0"
          } transition-opacity duration-300`}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
        />
      )}

      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_20%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(55%_55%_at_70%_70%,rgba(16,185,129,0.10),transparent_60%)] opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

      <div className="absolute bottom-3 left-3 text-white/80 text-xs border border-white/10 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full">
        Preview
      </div>
    </div>
  );
}

function ProjectCard({ p, onOpen, priority = false, reduceMotion = false }) {
  return (
    <div className="p-[1px] rounded-2xl bg-gradient-to-r from-cyan-400/25 via-white/10 to-emerald-400/25">
      <motion.button
        type="button"
        onClick={() => onOpen(p)}
        whileHover={reduceMotion ? undefined : { y: -6 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: "spring", stiffness: 220, damping: 18 }}
        className="group w-full text-left h-full rounded-2xl border border-white/10 bg-white/[0.04]
                   backdrop-blur-md p-5 sm:p-6 hover:bg-white/[0.06] transition"
      >
        <div className="relative">
          <Media src={p.image} alt={p.title} kind={p.kind} priority={priority} />

          <div className="absolute top-3 right-3">
            {p.link ? (
              <span className="h-10 w-10 rounded-xl border border-white/10 bg-black/40 backdrop-blur-md grid place-items-center text-white/80 group-hover:text-white group-hover:border-cyan-400/40 transition">
                <FaExternalLinkAlt size={14} />
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-black/40 backdrop-blur-md text-white/70 text-xs">
                <MdLockOutline />
                Private
              </span>
            )}
          </div>
        </div>

        <div className="mt-5">
          <h3 className="text-white font-semibold text-base sm:text-lg leading-tight tracking-tight">
            {p.title}
          </h3>
          <p className="text-white/65 text-sm mt-1 leading-relaxed">{p.subtitle}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <TechPill key={t} text={t} />
          ))}
        </div>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
          <span className="text-sm font-semibold bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
            Click to view details
          </span>
          <div className="h-2 w-16 rounded-full bg-gradient-to-r from-cyan-400/40 to-emerald-400/40 opacity-60 group-hover:opacity-100 transition" />
        </div>
      </motion.button>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close modal"
            className="absolute inset-0 bg-black/70"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-5xl rounded-2xl border border-white/10 bg-[#070A0F]/95 backdrop-blur-xl
                       shadow-[0_30px_120px_rgba(0,0,0,0.6)] overflow-hidden"
            initial={reduceMotion ? { opacity: 0 } : { y: 18, opacity: 0, scale: 0.985 }}
            animate={reduceMotion ? { opacity: 1 } : { y: 0, opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: 10, opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.22 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_20%,rgba(34,211,238,0.10),transparent_55%),radial-gradient(55%_55%_at_70%_70%,rgba(16,185,129,0.08),transparent_60%)] pointer-events-none" />

            <div className="relative p-5 sm:p-6 border-b border-white/10 flex items-start justify-between gap-4">
              <div>
                <div className="text-white font-semibold text-lg sm:text-xl tracking-tight">
                  {project.title}
                </div>
                <div className="text-white/65 text-sm mt-1">{project.subtitle}</div>
              </div>

              <button
                onClick={onClose}
                className="h-10 w-10 rounded-xl border border-white/10 bg-white/5 grid place-items-center text-white/80 hover:text-white hover:bg-white/10 transition"
                aria-label="Close"
              >
                <MdClose size={20} />
              </button>
            </div>

            <div className="relative p-5 sm:p-6 grid lg:grid-cols-2 gap-6 items-start">
              {/* Image */}
              <div className="w-full">
                <div
                  className={[
                    "rounded-xl overflow-hidden border border-white/10 bg-white/[0.03]",
                    // FIX: app screenshots are 1024x1024 => make modal preview square and wider
                    project.kind === "app" ? "max-w-[520px] mx-auto" : "",
                  ].join(" ")}
                >
                  <div className={project.kind === "app" ? "aspect-square" : "aspect-[16/10]"}>
                    <img
                      src={project.image}
                      alt={project.title}
                      width={1024}
                      height={1024}
                      loading="eager"
                      decoding="async"
                      className={[
                        "w-full h-full bg-black/30",
                        // FIX: square app images should fill square without blank sides
                        project.kind === "app" ? "object-cover" : "object-contain",
                      ].join(" ")}
                      style={{ maxHeight: "70vh" }}
                    />
                  </div>
                </div>
              </div>

              {/* Details */}
              <div>
                <div className="text-white/80 text-sm leading-relaxed">
                  Technologies used:
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <TechPill key={t} text={t} />
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-3 rounded-md text-[#061018] font-semibold
                                 bg-gradient-to-r from-cyan-400 to-emerald-400
                                 hover:from-cyan-300 hover:to-emerald-300 transition inline-flex items-center gap-2"
                    >
                      <FaExternalLinkAlt size={14} />
                      Visit Live
                    </a>
                  ) : (
                    <div className="px-5 py-3 rounded-md border border-white/15 text-white/70">
                      Demo available on request
                    </div>
                  )}

                  <button
                    onClick={onClose}
                    className="px-5 py-3 rounded-md border border-white/15 text-white/90 hover:bg-white/5 transition"
                  >
                    Close
                  </button>
                </div>

                <div className="mt-6 text-white/55 text-sm">
                  Tip: Press ESC to close.
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();

  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  // Mobile slider
  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const filtered = useMemo(() => {
    const list =
      active === "All" ? [...projects] : projects.filter((p) => p.category?.includes(active));

    // WordPress -> Shopify -> Mobile Apps
    const priority = (p) => {
      if (p.category?.includes("WordPress")) return 0;
      if (p.category?.includes("Shopify")) return 1;
      if (p.category?.includes("Mobile Apps")) return 2;
      return 9;
    };

    return list.sort((a, b) => priority(a) - priority(b));
  }, [active]);

  useEffect(() => {
    setActiveSlide(0);
    sliderRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [active]);

  const scrollToIndex = useCallback((index) => {
    const el = sliderRef.current;
    if (!el) return;
    const w = el.clientWidth || 1;
    el.scrollTo({ left: w * index, behavior: "smooth" });
  }, []);

  const onSliderScroll = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const w = el.clientWidth || 1;
    setActiveSlide(Math.round(el.scrollLeft / w));
  }, []);

  const next = () => scrollToIndex(Math.min(activeSlide + 1, filtered.length - 1));
  const prev = () => scrollToIndex(Math.max(activeSlide - 1, 0));

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_70%_20%,rgba(34,211,238,0.10),transparent_60%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-white/60 text-sm tracking-wide uppercase">Projects</p>
          <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold mt-2 tracking-tight">
            Selected work and recent builds
          </h2>
          <p className="text-white/65 mt-3 max-w-2xl text-sm sm:text-base leading-relaxed">
            On mobile, swipe or use arrows. Tap a card to open details.
          </p>
        </Reveal>

        {/* Filters */}
        <Reveal delay={0.05}>
          <div className="mt-7 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div className="flex gap-2 flex-nowrap w-max">
              {FILTERS.map((f) => {
                const isActive = active === f;
                return (
                  <motion.button
                    key={f}
                    onClick={() => setActive(f)}
                    whileTap={{ scale: 0.98 }}
                    className={[
                      "px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm border transition whitespace-nowrap",
                      isActive
                        ? "text-[#061018] border-transparent bg-gradient-to-r from-cyan-400 to-emerald-400"
                        : "text-white/75 border-white/10 bg-white/5 hover:bg-white/10",
                    ].join(" ")}
                  >
                    {f}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* MOBILE: carousel */}
        <div className="sm:hidden mt-10">
          <div className="relative">
            <div
              ref={sliderRef}
              onScroll={onSliderScroll}
              className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x"
            >
              {filtered.map((p, i) => (
                <div key={p.title} className="min-w-full snap-start px-4 pb-4">
                  <ProjectCard
                    p={p}
                    onOpen={setSelected}
                    priority={i === activeSlide || i === activeSlide + 1}
                    reduceMotion={reduceMotion}
                  />
                </div>
              ))}
            </div>

            {filtered.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl border border-white/10 bg-black/40 backdrop-blur-md text-white/80 hover:text-white hover:bg-black/55 transition grid place-items-center"
                  aria-label="Previous"
                >
                  <MdChevronLeft size={22} />
                </button>

                <button
                  type="button"
                  onClick={next}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-xl border border-white/10 bg-black/40 backdrop-blur-md text-white/80 hover:text-white hover:bg-black/55 transition grid place-items-center"
                  aria-label="Next"
                >
                  <MdChevronRight size={22} />
                </button>
              </>
            )}
          </div>

          {filtered.length > 1 && (
            <div className="mt-4 flex justify-center gap-2">
              {filtered.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollToIndex(i)}
                  className={
                    activeSlide === i
                      ? "h-2.5 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all"
                      : "h-2.5 w-2.5 rounded-full bg-white/20 transition-all"
                  }
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* DESKTOP/TABLET GRID */}
        <motion.div
          layout
          className="hidden sm:grid mt-10 grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, idx) => (
              <motion.div
                key={p.title}
                layout
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.99 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }}
                transition={{ duration: 0.22, delay: Math.min(idx * 0.03, 0.12) }}
              >
                <ProjectCard
                  p={p}
                  onOpen={setSelected}
                  priority={idx < 3}
                  reduceMotion={reduceMotion}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}