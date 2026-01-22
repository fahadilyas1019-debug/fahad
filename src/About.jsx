import React from "react";
import { FaDownload } from "react-icons/fa";
import Reveal from "./components/Reveal";

export default function About() {
  const highlights = [
    {
      title: "5+ years experience",
      desc: "Building modern web & mobile products with clean UI and strong performance.",
    },
    {
      title: "Web & Mobile Stack",
      desc: "React.js, Next.js, React Native, Firebase, WordPress, Shopify.",
    },
    {
      title: "Databases & Backend",
      desc: "SQL Server, MySQL, REST APIs, integrations, automation workflows.",
    },
    {
      title: "Growth & Content",
      desc: "SEO/SEM + YouTube growth (AOne TV News: 80K+ subscribers), up to 95% engagement lift.",
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-24">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_80%_20%,rgba(34,211,238,0.12),transparent_55%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="flex items-start lg:items-end justify-between gap-6 flex-wrap">
            <div className="max-w-3xl">
              <p className="text-white/60 text-sm tracking-wide uppercase">
                About
              </p>

              <h2 className="text-white mt-2 font-semibold tracking-[-0.01em] leading-tight text-2xl sm:text-3xl lg:text-4xl">
                Software Engineer focused on{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                  performance, UI/UX
                </span>{" "}
                and growth
              </h2>

              <p className="text-white/65 mt-4 leading-relaxed text-sm sm:text-base">
                I build fast, modern web apps, cross-platform mobile apps, and
                e-commerce experiences. I also support product growth with
                SEO/SEM, YouTube SEO, automation, and data-driven marketing—
                making sure great products reach the right audience.
              </p>

              {/* mini tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "React / Php",
                  "React Native",
                  "WordPress / Shopify",
                  "SQL Server / MySQL",
                  "SEO + YouTube Growth",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs sm:text-sm
                               border border-white/10 bg-white/5 text-white/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="/webcv.pdf"
              download
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md
                         border border-white/15 text-white/90 hover:bg-white/5 transition
                         backdrop-blur-md"
            >
              <FaDownload className="text-white/80" />
              Download CV
            </a>
          </div>
        </Reveal>

        {/* Cards */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.04]
                           backdrop-blur-md p-5 sm:p-6 text-white/75
                           hover:border-cyan-400/25 hover:bg-white/[0.06] transition"
              >
                <div className="h-2 w-12 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 mb-4" />

                <h3 className="text-white font-semibold text-base sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm sm:text-base leading-relaxed text-white/65">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}