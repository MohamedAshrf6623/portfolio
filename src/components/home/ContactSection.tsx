'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, FileText, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon, TelegramIcon } from '@/components/common/Icons';
import { PERSONAL_INFO } from '@/data/profile';

export function ContactSection() {
  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}`;

  return (
    <section id="contact" className="pb-8 text-center w-full">
      <h2 className="mb-4 font-display text-3xl uppercase tracking-wide text-foreground sm:text-4xl lg:text-5xl">
        Let&#x27;s work together
      </h2>
      <p className="text-muted text-sm sm:text-base max-w-md mx-auto">
        Available for engineering roles, freelance software systems, and technical collaborations.
      </p>

      {/* Contact Badge Pills */}
      <div className="flex flex-wrap gap-2 mt-6 justify-center">
        <a
          href={`mailto:${PERSONAL_INFO.email}`}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[13px] text-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Mail className="size-4 text-muted" />
          Email
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[13px] text-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent"
        >
          <WhatsAppIcon className="size-4 text-muted" />
          WhatsApp
        </a>

        <a
          href={PERSONAL_INFO.telegram}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[13px] text-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent"
        >
          <TelegramIcon className="size-4 text-muted" />
          Telegram
        </a>

        <a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[13px] text-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent"
        >
          <GithubIcon className="size-4 text-muted" />
          GitHub
        </a>

        <a
          href={PERSONAL_INFO.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[13px] text-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent"
        >
          <LinkedinIcon className="size-4 text-muted" />
          LinkedIn
        </a>

        <a
          href={PERSONAL_INFO.cvUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[13px] text-foreground transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FileText className="size-4 text-muted" />
          CV
        </a>
      </div>

      {/* Main Send Message Action */}
      <div className="mt-7">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-pill bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground transition-opacity duration-200 hover:opacity-90 active:scale-95 shadow-md"
        >
          Send a message <Send className="size-3.5" />
        </Link>
      </div>
    </section>
  );
}
