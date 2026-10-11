'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, FileText, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon, TelegramIcon } from '@/components/common/Icons';
import { PERSONAL_INFO } from '@/data/profile';
import { Reveal } from '@/components/common/Reveal';

export function ContactSection() {
  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}`;

  return (
    <section id="contact" className="pb-8 text-center w-full overflow-hidden">
      <Reveal direction="up" delay={0}>
        <h2 className="mb-4 font-display text-3xl uppercase tracking-wide text-foreground sm:text-4xl lg:text-5xl">
          Let&#x27;s work <span className="gradient-text">together</span>
        </h2>
      </Reveal>

      <Reveal direction="up" delay={100}>
        <p className="text-muted text-sm sm:text-base max-w-md mx-auto">
          Available for engineering roles, freelance software systems, and technical collaborations.
        </p>
      </Reveal>

      {/* Contact Badge Pills */}
      <Reveal direction="up" delay={200}>
        <div className="flex flex-wrap gap-2 mt-6 justify-center">
          {[
            { href: `mailto:${PERSONAL_INFO.email}`, icon: <Mail className="size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'Email' },
            { href: whatsappUrl, icon: <WhatsAppIcon className="size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'WhatsApp', external: true },
            { href: PERSONAL_INFO.telegram, icon: <TelegramIcon className="size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'Telegram', external: true },
            { href: PERSONAL_INFO.github, icon: <GithubIcon className="size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'GitHub', external: true },
            { href: PERSONAL_INFO.linkedin, icon: <LinkedinIcon className="size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'LinkedIn', external: true },
            { href: PERSONAL_INFO.cvUrl, icon: <FileText className="size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'CV', external: true },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="group/chip inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-[13px] text-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </div>
      </Reveal>

      {/* Main Send Message Action */}
      <Reveal direction="up" delay={300}>
        <div className="mt-7">
          <Link
            href="/contact"
            className="glow-btn inline-flex items-center justify-center gap-2 rounded-pill px-7 py-3 text-sm font-semibold shadow-md"
          >
            Send a message <Send className="size-3.5" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
