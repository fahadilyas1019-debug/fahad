import React from "react";
import { motion } from "framer-motion";
import Reveal from "./components/Reveal";
import {
  FaGraduationCap,
  FaBriefcase,
  FaLaptopCode,
  FaCertificate,
} from "react-icons/fa";

const education = [
  {
    year: "2021 – 2025",
    title: "BS Software Engineering",
    org: "PAF Karachi Institute of Economics & Technology (KIET)",
    meta: "Karachi, Pakistan",
  },
  {
    year: "2016 – 2019",
    title: "DAE (Intermediate)",
    org: "Memon Institute",
    meta: "Karachi, Pakistan",
  },
  {
    year: "2013 – 2016",
    title: "Hifz-ul-Quran",
    org: "Mahad Usman Bin Affan",
    meta: "Karachi, Pakistan",
  },
];

const experience = [
  {
    year: "2025 – Present",
    title: "Web & YouTube Manager",
    org: "Burooj Institute",
    points: [
      "Managed WordPress updates, speed improvements, and ongoing maintenance",
      "Handled YouTube publishing + SEO to improve reach and engagement",
      "Coordinated with academic/media teams for consistent digital presence",
    ],
  },
  {
    year: "2023 – 2024",
    title: "Digital Marketing Specialist",
    org: "Qaumi Akhbar Digital",
    points: [
      "Ran Google Ads + Meta (FB/IG) campaigns with tracking & optimization",
      "Improved SEO/SEM performance and increased traffic by up to 95%",
      "Enhanced keyword ranking and overall organic visibility",
    ],
  },
  {
    year: "2020 – 2022",
    title: "Web Developer",
    org: "RebornTek",
    points: [
      "Built responsive websites and WordPress solutions",
      "Converted Figma/PSD designs into production-ready pages",
      "Improved page speed, SEO basics, and UI consistency",
    ],
  },
];

const freelance = [
  {
    year: "2020 – Present",
    title: "Freelance Full‑Stack Developer",
    org: "Remote (USA-based clients)",
    points: [
      "React Native / Expo apps with Firebase (Auth, Firestore, notifications)",
      "React.js admin panels + REST API integrations",
      "WordPress (Elementor) + WooCommerce and Shopify e-commerce builds",
    ],
  },
  {
    year: "Recent Work",
    title: "Mobile Apps + Admin Panels",
    org: "Grocery / Halal meat / Business apps",
    points: [
      "Order flows, inventory, user management & roles",
      "Real-time data updates using Firebase",
      "Admin dashboards to manage operations",
    ],
  },
];

const certifications = [
  {
    year: "2018 – 2019",
    title: "Web Development (Coursework)",
    org: "Training Program",
    meta: "Front-end + WordPress fundamentals",
  },
  {
    year: "2017 – 2018",
    title: "Web Designing (Coursework)",
    org: "Training Program",
    meta: "UI layouts, responsive design basics",
  },
  {
    year: "2013 – 2016",
    title: "CIT (Computer Course)",
    org: "Training Program",
    meta: "Computer fundamentals",
  },
];

const skills = [
  "React",
  "React Native",
  "WordPress (Elementor)",
  "WooCommerce",
  "Shopify",
  "Firebase",
  "PHP",
  "SQL / MySQL",
  "SEO/SEM",
  "Google Ads",
  "YouTube SEO",
  "Tailwind CSS",
  "Bootstrap",
  "UI/UX",
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.06 },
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

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/10
                 bg-white/[0.04] backdrop-blur-md px-5 py-4
                 hover:bg-white/[0.06] hover:border-cyan-400/25 transition"
    >
      {/* gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0
                   bg-[radial-gradient(70%_70%_at_15%_20%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(60%_60%_at_85%_70%,rgba(16,185,129,0.10),transparent_60%)]
                   opacity-80"
      />

      <div className="relative flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            className="h-11 w-11 rounded-xl border border-white/10
                       bg-gradient-to-r from-cyan-400/25 to-emerald-400/25
                       grid place-items-center text-white
                       shadow-[0_10px_40px_rgba(34,211,238,0.10)]"
            aria-hidden="true"
          >
            <Icon />
          </span>

          <div>
            <h3 className="text-white font-semibold tracking-tight leading-tight">
              {title}
            </h3>
            {subtitle ? (
              <p className="text-white/60 text-xs sm:text-sm mt-0.5">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>

        <div className="hidden sm:block h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 opacity-80" />
      </div>
    </div>
  );
}

function TimelineCard({ entry, showPoints = false }) {
  return (
    <div
      className="group relative rounded-2xl border border-white/10 bg-white/[0.04]
                 backdrop-blur-md p-5 sm:p-6 hover:bg-white/[0.06]
                 hover:border-cyan-400/25 transition"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-semibold text-white/70 border border-white/10 bg-white/5 px-2.5 py-1 rounded-full">
          {entry.year}
        </span>

        <span
          className="h-9 w-9 rounded-xl border border-white/10
                     bg-gradient-to-r from-cyan-400/15 to-emerald-400/15
                     group-hover:from-cyan-400/25 group-hover:to-emerald-400/25 transition"
        />
      </div>

      <h4 className="mt-4 text-white font-semibold tracking-tight leading-snug">
        {entry.title}
      </h4>
      <p className="text-white/65 text-sm mt-1">{entry.org}</p>
      {entry.meta ? (
        <p className="text-white/50 text-xs mt-1">{entry.meta}</p>
      ) : null}

      {showPoints && entry.points?.length ? (
        <ul className="mt-4 space-y-2.5 text-white/65 text-sm">
          {entry.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span className="mt-[0.55rem] h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 flex-shrink-0" />
              <span className="leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="relative py-20 sm:py-24">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_20%_20%,rgba(34,211,238,0.10),transparent_60%),radial-gradient(55%_55%_at_80%_50%,rgba(16,185,129,0.08),transparent_60%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-white/75 text-xs sm:text-sm">
              5+ Years Experience • Web + Mobile + Growth
            </div>

            <h2 className="mt-4 font-semibold tracking-tight leading-tight text-2xl sm:text-3xl lg:text-4xl">
              <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-emerald-300 bg-clip-text text-transparent">
                Resume & Professional Timeline
              </span>
            </h2>

            <p className="mt-3 text-white/65 text-sm sm:text-base leading-relaxed">
              I deliver clean UI/UX, fast performance, and scalable builds.
              Alongside web & mobile development, I bring strong SEO/digital
              marketing and YouTube growth experience to help brands increase
              visibility, conversions, and revenue.
            </p>
          </div>
        </Reveal>

        {/* Layout */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-6 lg:grid-cols-12"
        >
          {/* Left */}
          <motion.div variants={item} className="lg:col-span-8 space-y-6">
            <SectionTitle
              icon={FaBriefcase}
              title="Experience"
              subtitle="Roles, impact, and responsibilities"
            />
            <div className="space-y-4">
              {experience.map((x) => (
                <TimelineCard key={x.year + x.title} entry={x} showPoints />
              ))}
            </div>

            <SectionTitle
              icon={FaLaptopCode}
              title="Freelance / Remote"
              subtitle="Client work (apps, e-commerce, admin panels)"
            />
            <div className="space-y-4">
              {freelance.map((f) => (
                <TimelineCard key={f.year + f.title} entry={f} showPoints />
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div variants={item} className="lg:col-span-4 space-y-6">
            <SectionTitle
              icon={FaGraduationCap}
              title="Education"
              subtitle="Academic background"
            />
            <div className="space-y-4">
              {education.map((e) => (
                <TimelineCard key={e.year + e.title} entry={e} />
              ))}
            </div>

            <SectionTitle
              icon={FaCertificate}
              title="Certifications"
              subtitle="Courses & training"
            />
            <div className="space-y-4">
              {certifications.map((c) => (
                <TimelineCard key={c.year + c.title} entry={c} />
              ))}
            </div>

            {/* Skills */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-5 sm:p-6">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_70%_at_15%_20%,rgba(34,211,238,0.10),transparent_55%),radial-gradient(60%_60%_at_85%_70%,rgba(16,185,129,0.08),transparent_60%)] opacity-80" />

              <div className="relative">
                <h4 className="text-white font-semibold tracking-tight">
                  Core Skills
                </h4>
                <p className="mt-2 text-white/65 text-sm leading-relaxed">
                  Web & mobile development + growth stack for building and
                  scaling products.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-white/70
                                 hover:bg-white/10 transition"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}