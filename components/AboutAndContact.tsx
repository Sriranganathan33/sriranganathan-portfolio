"use client";

import { motion } from "framer-motion";
import { Download, Mail, Phone, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export default function AboutAndContact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please enter a message (at least 10 characters).");
      return;
    }
    setError("");
    setSent(true);
  };

  const mailtoHref = `mailto:${PROFILE.contact.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim()}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  )}`;

  return (
    <>
      {/* About & Philosophy */}
      <section
        id="about"
        className="relative z-20 bg-[#121212] py-32 px-4 md:px-12 border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-3">
              About Me
            </p>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-8">
              {PROFILE.about.heading}
            </h2>
            <div className="space-y-5 text-gray-300 text-base md:text-lg leading-relaxed">
              {PROFILE.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white/[0.03] border border-white/10 p-8 md:p-10"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500 mb-3">
              Engineering Philosophy
            </p>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
              {PROFILE.philosophy.heading}
            </h3>
            <div className="space-y-4 text-gray-300 leading-relaxed mb-8">
              {PROFILE.philosophy.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <p className="text-sm font-mono text-gray-400 border-t border-white/10 pt-5">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
              {PROFILE.contact.heading}
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              {PROFILE.contact.description}
            </p>

            <div className="space-y-3 pt-4">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 p-4 text-sm text-white hover:bg-white/10 transition-colors"
              >
                <Mail className="w-4 h-4 text-gray-300" />
                <span>{PROFILE.contact.email}</span>
              </a>

              <a
                href={PROFILE.contact.phoneHref}
                className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 p-4 text-sm text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4 text-gray-300" />
                <span>{PROFILE.contact.phone}</span>
              </a>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white hover:bg-white/10"
                >
                  LinkedIn
                </a>
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-white hover:bg-white/10"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.contact.resumeUrl}
                  download="Sriranganathan_J_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#121212] text-xs font-semibold hover:bg-gray-200"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white/[0.03] border border-white/10 p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-[#121212] border border-white/10 px-4 py-3 text-sm text-white focus:border-white/40 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-[#121212] border border-white/10 px-4 py-3 text-sm text-white focus:border-white/40 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role or project..."
                  className="w-full rounded-xl bg-[#121212] border border-white/10 px-4 py-3 text-sm text-white focus:border-white/40 focus:outline-none resize-none"
                />
              </div>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              {sent && (
                <div className="rounded-xl bg-white/5 border border-white/15 p-4 text-xs text-gray-200 space-y-2">
                  <p className="font-semibold text-white">
                    Form validated — ready to send
                  </p>
                  <p className="text-gray-400">
                    No backend email service is configured yet, so this message
                    was not sent automatically.
                  </p>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white text-[#121212] font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open in Email Client</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#121212] text-sm font-semibold hover:bg-gray-200 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Prepare Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
