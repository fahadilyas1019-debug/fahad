import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaWhatsapp, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" }); // success | error

  const onChange = (key) => (e) => {
    setForm((p) => ({ ...p, [key]: e.target.value }));
  };

  const submitEmail = async (e) => {
    e.preventDefault();
    setStatus({ type: "", msg: "" });
    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          // optional:
          reply_to: form.email,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus({ type: "success", msg: "Message sent successfully. I’ll reply soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ type: "error", msg: "Failed to send. Please try again or WhatsApp me." });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-20">
      <div className="absolute inset-0 bg-[radial-gradient(55%_55%_at_20%_20%,rgba(34,211,238,0.10),transparent_60%),radial-gradient(55%_55%_at_80%_30%,rgba(16,185,129,0.10),transparent_60%)]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-white/60 text-sm tracking-wide uppercase">Contact</p>
          <h2 className="text-white text-2xl sm:text-3xl font-semibold mt-2 tracking-tight">
            Contact me for projects or opportunities
          </h2>
          <p className="text-white/65 mt-3 text-sm sm:text-base leading-relaxed">
            I’m available for Web Development, Mobile Apps, Shopify/WordPress, SEO/Digital Marketing,
            and YouTube Management.
          </p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-6 items-start">
          {/* Left: Contact cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            <a
              href="mailto:p4pakistan098@gmail.com"
              className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-5 hover:bg-white/[0.06] transition"
            >
              <div className="flex items-center gap-3">
                <span className="h-11 w-11 rounded-xl border border-white/10 bg-gradient-to-r from-cyan-400/15 to-emerald-400/15 grid place-items-center text-white">
                  <FaEnvelope />
                </span>
                <div>
                  <div className="text-white font-semibold">Email</div>
                  <div className="text-white/60 text-sm">p4pakistan098@gmail.com</div>
                </div>
              </div>
            </a>

            <a
              href="https://wa.me/923162502498"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-5 hover:bg-white/[0.06] transition"
            >
              <div className="flex items-center gap-3">
                <span className="h-11 w-11 rounded-xl border border-white/10 bg-gradient-to-r from-cyan-400/15 to-emerald-400/15 grid place-items-center text-white">
                  <FaWhatsapp />
                </span>
                <div>
                  <div className="text-white font-semibold">WhatsApp</div>
                  <div className="text-white/60 text-sm">+92 316 2502498</div>
                </div>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/fahadmilyas"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-5 hover:bg-white/[0.06] transition"
            >
              <div className="flex items-center gap-3">
                <span className="h-11 w-11 rounded-xl border border-white/10 bg-gradient-to-r from-cyan-400/15 to-emerald-400/15 grid place-items-center text-white">
                  <FaLinkedin />
                </span>
                <div>
                  <div className="text-white font-semibold">LinkedIn</div>
                  <div className="text-white/60 text-sm">/in/fahadmilyas</div>
                </div>
              </div>
            </a>

            <a
              href="https://www.youtube.com/@aonetvnews"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-5 hover:bg-white/[0.06] transition"
            >
              <div className="flex items-center gap-3">
                <span className="h-11 w-11 rounded-xl border border-white/10 bg-gradient-to-r from-cyan-400/15 to-emerald-400/15 grid place-items-center text-white">
                  <FaYoutube />
                </span>
                <div>
                  <div className="text-white font-semibold">YouTube</div>
                  <div className="text-white/60 text-sm">@aonetvnews (80K+)</div>
                </div>
              </div>
            </a>
          </div>

          {/* Right: Form */}
          <form
            onSubmit={submitEmail}
            className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-6"
          >
            <h3 className="text-white font-semibold tracking-tight">Send a Message</h3>

            {status.msg ? (
              <div
                className={[
                  "mt-4 rounded-xl border px-4 py-3 text-sm",
                  status.type === "success"
                    ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-100"
                    : "border-red-400/25 bg-red-400/10 text-red-100",
                ].join(" ")}
              >
                {status.msg}
              </div>
            ) : null}

            <div className="mt-5 grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-white/65 text-sm">Name</label>
                <input
                  value={form.name}
                  onChange={onChange("name")}
                  className="mt-2 w-full rounded-md bg-[#070A0F] border border-white/10 px-3 py-3 text-white/90 outline-none focus:border-cyan-400/40"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="text-white/65 text-sm">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={onChange("email")}
                  className="mt-2 w-full rounded-md bg-[#070A0F] border border-white/10 px-3 py-3 text-white/90 outline-none focus:border-emerald-400/40"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="text-white/65 text-sm">Message</label>
              <textarea
                value={form.message}
                onChange={onChange("message")}
                className="mt-2 w-full min-h-[130px] rounded-md bg-[#070A0F] border border-white/10 px-3 py-3 text-white/90 outline-none focus:border-cyan-400/40"
                placeholder="Tell me about your project..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-5 w-full sm:w-auto px-6 py-3 rounded-md text-[#061018] font-semibold
                         bg-gradient-to-r from-cyan-400 to-emerald-400
                         hover:from-cyan-300 hover:to-emerald-300 transition
                         disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}