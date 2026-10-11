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
    <section className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] items-center gap-8 sm:gap-10 py-4 sm:py-8 md:py-10 w-full overflow-hidden" id="home">
      {/* Column 1 on Desktop, Row 2 on Mobile: Bio & Actions */}
      <div className="order-2 md:order-1 flex flex-col items-center md:items-start text-center md:text-start w-full">
        {/* Available Badge */}
        <div className="animate-slide-up stagger-1">
          <span className="mb-3 sm:mb-4 inline-flex items-center rounded-pill border border-border bg-surface px-3.5 sm:px-4 py-1.5 text-xs text-muted shadow-xs animate-shimmer">
            <span className="relative me-2 flex size-2 items-center justify-center">
              <span className="inline-block size-2 rounded-full bg-success" />
              <span className="absolute inset-0 inline-block size-2 rounded-full bg-success animate-ping opacity-75" />
            </span>
            Available for work &amp; freelance
          </span>
        </div>

        {/* H1 Name in Bebas Neue */}
        <div className="animate-slide-up stagger-2 w-full">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-foreground uppercase">
            {PERSONAL_INFO.name.split(' ').map((word, i) => (
              <span key={i} className={i === 0 ? '' : 'gradient-text'}>
                {i > 0 ? ' ' : ''}{word}
              </span>
            ))}
          </h1>
        </div>

        {/* H2 Title */}
        <div className="animate-slide-up stagger-3 w-full">
          <h2 className="mt-1.5 sm:mt-2.5 font-display text-lg sm:text-2xl md:text-3xl lg:text-4xl tracking-wide text-muted">
            Software &amp; Full-Stack Engineer
          </h2>
        </div>

        {/* Bio paragraph */}
        <div className="animate-slide-up stagger-4 w-full flex justify-center md:justify-start">
          <p className="mt-3 sm:mt-5 max-w-lg leading-relaxed text-muted text-xs sm:text-sm md:text-base px-1 sm:px-0">
            Computer Engineering candidate and Software Engineer building distributed real-time platforms, search engines, and low-level UNIX systems. I love coding, learning, building real things that work, and coffee.
          </p>
        </div>

        {/* Action Buttons Row */}
        <div className="animate-slide-up stagger-5 mt-5 sm:mt-7 flex flex-wrap justify-center md:justify-start gap-2.5 sm:gap-3 w-full">
          <Link
            href="/projects"
            className="glow-btn inline-flex items-center justify-center gap-2 rounded-pill px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold shadow-md active:scale-95 transition-transform"
          >
            View Projects
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-pill border border-border bg-surface px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95 shadow-xs"
          >
            Hire Me
          </Link>
          <a
            href={PERSONAL_INFO.cvUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-pill border border-border bg-surface px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95 shadow-xs"
          >
            <ArrowDown className="size-3.5 sm:size-4" /> Download CV
          </a>
        </div>

        {/* Contact Chips Row */}
        <div className="animate-slide-up stagger-6 flex flex-wrap gap-2 mt-4 sm:mt-6 justify-center md:justify-start w-full">
          {[
            { href: `mailto:${PERSONAL_INFO.email}`, icon: <Mail className="size-3.5 sm:size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'Email' },
            { href: whatsappUrl, icon: <WhatsAppIcon className="size-3.5 sm:size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'WhatsApp', external: true },
            { href: PERSONAL_INFO.telegram, icon: <TelegramIcon className="size-3.5 sm:size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'Telegram', external: true },
            { href: PERSONAL_INFO.github, icon: <GithubIcon className="size-3.5 sm:size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'GitHub', external: true },
            { href: PERSONAL_INFO.linkedin, icon: <LinkedinIcon className="size-3.5 sm:size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'LinkedIn', external: true },
            { href: PERSONAL_INFO.cvUrl, icon: <FileText className="size-3.5 sm:size-4 text-muted group-hover/chip:text-foreground transition-colors" />, label: 'CV', external: true },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="group/chip inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-[13px] text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:scale-95 focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* Column 2 on Desktop, Row 1 on Mobile: Profile Picture Card */}
      <div className="order-1 md:order-2 flex justify-center w-full animate-scale-in">
        <div className="relative mx-auto aspect-square w-full max-w-[200px] sm:max-w-[240px] md:max-w-[340px] lg:max-w-[380px]">
          {/* Subtle gradient ring */}
          <div className="absolute -inset-2 sm:-inset-3 rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] opacity-30 blur-xl animate-pulse" />
          
          <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-border bg-surface shadow-2xl w-full h-full">
            <Image
              src="/me.jpg"
              alt={PERSONAL_INFO.name}
              fill
              priority
              sizes="(max-width: 640px) 200px, (max-width: 768px) 240px, (max-width: 1024px) 340px, 380px"
              className="object-cover object-[center_15%] transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            
            {/* Floating badge on image */}
            <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4">
              <div className="rounded-xl bg-black/60 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 border border-white/15 text-center">
                <p className="text-[10px] sm:text-xs text-white/95 font-medium truncate">
                  🎓 Computer Engineering · Suez Canal University
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
