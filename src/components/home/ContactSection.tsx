'use client';

import React, { useState } from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CopyEmailButton } from '@/components/common/CopyEmailButton';
import { PERSONAL_INFO } from '@/data/profile';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/Icons';
import { Reveal } from '@/components/common/Reveal';

export function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleComposeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject || 'Software Engineering Inquiry'
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 border-t border-zinc-800/80 relative tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal direction="up">
          <SectionHeading
            badge="Direct Inquiries"
            title="Get in Touch"
            subtitle="Open for software engineering opportunities, backend development roles, and technical discussions."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <Reveal direction="left" delay={100}>
              <div className="p-5 rounded-xl bg-zinc-900/70 border border-zinc-800/80 hover:border-cyan-500/40 card-hover transition-all flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-cyan-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-zinc-500 block">Direct Email</span>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-sm font-semibold text-zinc-200 hover:text-cyan-400 transition-colors break-all"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-zinc-800/70">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all"
                  >
                    Send Email
                  </a>
                  <CopyEmailButton variant="badge" />
                </div>
              </div>
            </Reveal>

            {/* Phone Card */}
            <Reveal direction="left" delay={150}>
              <div className="p-5 rounded-xl bg-zinc-900/70 border border-zinc-800/80 hover:border-emerald-500/40 card-hover transition-all flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-emerald-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-zinc-500 block">Phone</span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="text-sm font-semibold text-zinc-200 hover:text-emerald-400 transition-colors font-mono"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition-all"
                >
                  Call
                </a>
              </div>
            </Reveal>

            {/* Location Card */}
            <Reveal direction="left" delay={200}>
              <div className="p-5 rounded-xl bg-zinc-900/70 border border-zinc-800/80 card-hover flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 block">Location</span>
                  <span className="text-sm font-semibold text-zinc-200 font-sans">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Profiles Card */}
            <Reveal direction="left" delay={250}>
              <div className="p-5 rounded-xl bg-zinc-900/70 border border-zinc-800/80 card-hover flex flex-col gap-3">
                <span className="text-xs font-mono text-zinc-500 block">Verified Profiles</span>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 rounded-lg bg-zinc-800/70 border border-zinc-700/60 hover:bg-zinc-800 hover:border-cyan-500 text-xs font-mono text-zinc-200 transition-all"
                  >
                    <GithubIcon className="w-4 h-4 text-cyan-400" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 rounded-lg bg-zinc-800/70 border border-zinc-700/60 hover:bg-zinc-800 hover:border-blue-500 text-xs font-mono text-zinc-200 transition-all"
                  >
                    <LinkedinIcon className="w-4 h-4 text-blue-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Direct Email Composer */}
          <div className="lg:col-span-7">
            <Reveal direction="right" delay={150}>
              <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-xl card-hover">
                <h3 className="text-lg font-bold text-white tracking-tight mb-2">
                  Send a Message
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed mb-6 font-mono">
                  Fill in your inquiry below. Submitting will launch your default email client with recipient and subject pre-filled for Mohamed.
                </p>

                <form onSubmit={handleComposeEmail} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono text-zinc-400 block mb-1.5">
                      Subject / Topic
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Software Engineering Opportunity / Interview"
                      className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500 font-sans"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-zinc-400 block mb-1.5">
                      Message Details
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Hello Mohamed, I reviewed your portfolio and would like to discuss..."
                      className="w-full px-4 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500 font-sans resize-none"
                      required
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-black transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Open Email Client</span>
                    </button>

                    {formSubmitted && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 animate-in fade-in">
                        <Check className="w-4 h-4" />
                        <span>Email client initialized!</span>
                      </span>
                    )}
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
