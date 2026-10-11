'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, FileText, ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon, TelegramIcon } from '@/components/common/Icons';
import { PERSONAL_INFO } from '@/data/profile';

export function Hero() {
  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}`;

  return (
    <section className="grid items-center gap-10 py-10 md:grid-cols-[1.2fr_1fr]" id="home">
      <div className="order-2 md:order-1">
        {/* Available Badge */}
        <span className="mb-5 inline-flex items-center rounded-pill border border-border bg-surface px-4 py-1.5 text-xs text-muted shadow-xs">
          <span className="me-2 inline-block size-[7px] rounded-full bg-success animate-pulse" />
          Available for work &amp; freelance
        </span>

        {/* H1 Name in Bebas Neue */}
        <h1 className="font-display text-center text-4xl tracking-tight text-foreground uppercase md:text-start md:text-6xl lg:text-7xl">
          {PERSONAL_INFO.name}
        </h1>

        {/* H2 Title in Bebas Neue */}
        <h2 className="mt-3 text-center font-display text-2xl tracking-wide text-muted md:text-start md:text-4xl">
          Software &amp; Full-Stack Engineer
        </h2>

        {/* Bio paragraph */}
        <p className="mt-6 max-w-lg text-center leading-7 text-muted md:text-start text-sm sm:text-base">
          Computer Engineering candidate and Software Engineer building distributed real-time platforms, search engines, and low-level UNIX systems. I love coding, learning, building real things that work, and coffee.
        </p>

        {/* Action Buttons Row */}
        <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 rounded-pill bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-95 shadow-md"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-pill border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 shadow-xs"
          >
            Hire Me
          </Link>
          <a
            href={PERSONAL_INFO.cvUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-pill border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 shadow-xs"
          >
            <ArrowDown className="size-4" /> Download CV
          </a>
        </div>

        {/* Contact Chips Row */}
        <div className="flex flex-wrap gap-2 mt-6 justify-center md:justify-start">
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
      </div>

      {/* Right Column: Profile Picture Card */}
      <div className="relative order-1 mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-[32px] border border-border bg-surface shadow-2xl md:order-2 md:max-w-[380px]">
        <Image
          src="/me.jpg"
          alt={PERSONAL_INFO.name}
          fill
          priority
          sizes="(max-width: 768px) 300px, 380px"
          className="object-cover object-[center_15%] transition-transform duration-700 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
