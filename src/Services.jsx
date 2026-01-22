import React from "react";
import { motion } from "framer-motion";
import Reveal from "./components/Reveal";
import {
  FaCode,
  FaMobileAlt,
  FaShoppingBag,
  FaSearch,
  FaBullhorn,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";

const services = [
  {
    title: "Web Development",
    icon: FaCode,
    points: [
      "React.js UI + PHP integrations (APIs, admin panels)",
      "WordPress (Elementor) + custom themes & plugins",
      "WooCommerce (advanced setup, payments, shipping, variations)",
      "Advanced Tailwind CSS + Bootstrap responsive UI",
    ],
  },
{
  title: "Mobile Apps",
  icon: FaMobileAlt,
  points: [
    "React Native / Expo custom apps (modern UI/UX)",
    "Firebase Auth + Google Sign-In + Firestore",
    "Real-time features (tracking, live updates, notifications)",
    "E-commerce apps (cart, checkout, orders) optimized for conversion",
    "Testing + Play Store publishing (AAB, release, updates)",
  ],
},
 {
  title: "E-Commerce",
  icon: FaShoppingBag,
  points: [
    "Shopify stores & customization",
    "WooCommerce store development",
    "Conversion-focused landing pages",
    "Payment gateways + shipping/tax setup (Stripe, PayPal, etc.)",
    "Speed + SEO optimization + analytics tracking (GA4, pixels)",
  ],
},
  {
    title: "SEO & Performance",
    icon: FaSearch,
    points: [
      "Technical SEO (structure + indexing)",
      "Speed optimization (Core Web Vitals)",
      "On-page SEO + performance fixes",
    ],
  },
  {
    title: "Digital Marketing",
    icon: FaBullhorn,
    points: [
      "Google Ads + Meta Ads (FB/IG)",
      "SEO/SEM strategy + reporting",
      "Tracking setup (pixels, events, analytics)",
    ],
  },
  {
    title: "YouTube Growth & Automation",
    icon: FaYoutube,
    points: [
      "Viral topic research + content ideas (fast growth)",
      "Clickable thumbnails + titles (CTR optimization)",
      "YouTube SEO (keywords, tags, chapters, metadata)",
      "Monetization setup (YPP, ads, affiliates, brand deals prep)",
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Services() {
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="services" className="relative py-20 sm:py-24">
      {/* subtle glow */}
      <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_20%_20%,rgba(16,185,129,0.10),transparent_60%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <p className="text-white/60 text-sm tracking-wide uppercase">
            Services
          </p>

          <div className="mt-2 flex items-end justify-between gap-6 flex-wrap">
            <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.01em]">
              What I can build and manage for you
            </h2>

            <button
              onClick={() => scrollToId("contact")}
              className="inline-flex items-center gap-2 text-sm sm:text-base
                         text-white/80 hover:text-white transition"
            >
              Let’s talk <FaArrowRight className="text-white/70" />
            </button>
          </div>

          <p className="mt-4 text-white/65 max-w-3xl text-sm sm:text-base leading-relaxed">
            End-to-end development + growth support—clean UI, solid engineering,
            and marketing execution that improves visibility and conversions.
          </p>
        </Reveal>

        {/* Cards (fast + smooth) */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {services.map((s) => (
            <motion.div key={s.title} variants={item} className="h-full">
              <div
                className="group h-full rounded-2xl border border-white/10 bg-white/[0.04]
                           backdrop-blur-md p-5 sm:p-6
                           hover:bg-white/[0.06] hover:border-cyan-400/25 transition
                           shadow-[0_18px_60px_rgba(0,0,0,0.30)]"
              >
                {/* Title row */}
                <div className="flex items-center gap-3">
                  <span
                    className="h-11 w-11 rounded-xl bg-gradient-to-r from-cyan-400/20 to-emerald-400/20
                               border border-white/10 grid place-items-center text-white
                               group-hover:from-cyan-400/30 group-hover:to-emerald-400/30 transition"
                    aria-hidden="true"
                  >
                    <s.icon />
                  </span>

                  <h3 className="text-white font-semibold text-base sm:text-lg">
                    {s.title}
                  </h3>
                </div>

                {/* Points */}
                <ul className="mt-4 space-y-2.5 text-white/70 text-sm sm:text-[15px] leading-relaxed">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span className="mt-[0.55rem] h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 flex-shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                {/* bottom subtle line */}
                <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <p className="mt-4 text-white/55 text-xs sm:text-sm">
                  Clean delivery • Responsive UI • Performance-first
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}