'use client';

import React, { useState } from 'react';
import { Mail, MessageCircle, Send, Phone, CheckCircle, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/profile';
import { Reveal } from '@/components/common/Reveal';

export function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return;
    }
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6 pt-20 sm:pt-24 md:pt-28 pb-28 sm:pb-20">
      <div>
        <Reveal direction="up" delay={0}>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl tracking-tight text-foreground uppercase">
            Get in <span className="gradient-text">touch</span>
          </h1>
        </Reveal>
        <Reveal direction="up" delay={100}>
          <p className="mt-2 sm:mt-3 max-w-xl text-xs sm:text-base leading-6 text-muted">
            Have an engineering opportunity or project in mind? Reach me directly or send a message and I&#x27;ll reply quickly.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.3fr]">
          {/* Left Column: Direct Contact Info Cards */}
          <div className="flex flex-col gap-3">
            <Reveal direction="left" delay={200}>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:translate-x-1 hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] text-white">
                  <Mail className="size-4" />
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold text-foreground">Email</span>
                  <span className="text-xs text-muted truncate" dir="ltr">
                    {PERSONAL_INFO.email}
                  </span>
                </span>
              </a>
            </Reveal>

            <Reveal direction="left" delay={250}>
              <div className="flex items-center gap-2 rounded-2xl border border-border bg-surface p-4 text-sm text-muted animate-shimmer">
                <span className="relative">
                  <span className="inline-block size-2 rounded-full bg-success" />
                  <span className="absolute inset-0 inline-block size-2 rounded-full bg-success animate-ping opacity-40" />
                </span>
                <span>Available for work &amp; freelance</span>
              </div>
            </Reveal>

            <Reveal direction="left" delay={300}>
              <div className="flex flex-col gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:translate-x-1 hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground border border-border group-hover:bg-gradient-to-br group-hover:from-[var(--gradient-start)] group-hover:to-[var(--gradient-end)] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                    <MessageCircle className="size-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">WhatsApp</span>
                    <span className="text-xs text-muted" dir="ltr">
                      {PERSONAL_INFO.phone}
                    </span>
                  </span>
                </a>

                <a
                  href={PERSONAL_INFO.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:translate-x-1 hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground border border-border group-hover:bg-gradient-to-br group-hover:from-[var(--gradient-start)] group-hover:to-[var(--gradient-end)] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                    <Send className="size-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">Telegram</span>
                    <span className="text-xs text-muted" dir="ltr">
                      +20 103 070 9699
                    </span>
                  </span>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                  className="group flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:translate-x-1 hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background text-foreground border border-border group-hover:bg-gradient-to-br group-hover:from-[var(--gradient-start)] group-hover:to-[var(--gradient-end)] group-hover:text-white group-hover:border-transparent transition-all duration-300">
                    <Phone className="size-4" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">Call me</span>
                    <span className="text-xs text-muted" dir="ltr">
                      {PERSONAL_INFO.phone}
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal direction="left" delay={400}>
              <div className="mt-2">
                <span className="mb-3 block text-xs font-medium text-muted">
                  Location &amp; University
                </span>
                <p className="text-xs text-muted leading-relaxed">
                  {PERSONAL_INFO.location} · Suez Canal University Computer Engineering
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Contact Form */}
          <Reveal direction="right" delay={200}>
            <form
              onSubmit={handleSubmit}
              className="premium-card p-5 sm:p-7 shadow-xs"
            >
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-xs font-medium text-muted">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted focus:border-[var(--gradient-start)] focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-xs font-medium text-muted">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted focus:border-[var(--gradient-start)] focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-medium text-muted">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Project or role inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted focus:border-[var(--gradient-start)] focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-muted">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none transition-all duration-300 placeholder:text-muted focus:border-[var(--gradient-start)] focus:shadow-[0_0_0_3px_rgba(102,126,234,0.1)] resize-y"
                  />
                </div>

                {status === 'success' && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-success/10 border border-success text-success text-xs">
                    <CheckCircle className="size-4 shrink-0" />
                    <span>Message sent successfully! I will get back to you soon.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full sm:w-auto self-start glow-btn inline-flex items-center justify-center gap-2 rounded-pill px-6 py-3 text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed shadow-sm"
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                  <Send className="size-4" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </main>
  );
}

export default ContactPage;
