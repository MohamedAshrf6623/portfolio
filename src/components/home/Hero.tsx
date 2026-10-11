'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, FileText, ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon, TelegramIcon } from '@/components/common/Icons';
import { PERSONAL_INFO } from '@/data/profile';
import { Reveal } from '@/components/common/Reveal';

export function Hero() {
  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}`;

  return (
    <section className="grid items-center gap-8 sm:gap-10 py-4 sm:py-10 md:grid-cols-[1.2fr_1fr]" id="home">
      <div className="order-2 md:order-1 flex flex-col items-center md:items-start text-center md:text-start">
        {/* Available Badge */}
        <Reveal delay={100} direction="up">
          <span className="mb-4 sm:mb-5 inline-flex items-center rounded-pill border border-border bg-surface px-3.5 sm:px-4 py-1.5 text-xs text-muted shadow-xs animate-shimmer">
            <span className="relative me-2">
              <span className="inline-block size-[7px] rounded-full bg-success" />
              <span className="absolute inset-0 inline-block size-[7px] rounded-full bg-success animate-ping opacity-75" />
            </span>
            Available for work &amp; freelance
          </span>
        </Reveal>

        {/* H1 Name */}
        <Reveal delay={200} direction="up">
          <h1 className="font-display text-[2.5rem] leading-none sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-foreground uppercase">
            {PERSONAL_INFO.name.split(' ').map((word, i) => (
              <span key={i} className={i === 0 ? '' : 'gradient-text'}>
                {i > 0 ? ' ' : ''}{word}
              </span>
            ))}
          </h1>
        </Reveal>

        {/* H2 Title */}
        <Reveal delay={350} direction="up">
          <h2 className="mt-2 sm:mt-3 font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl tracking-wide text-muted">
            Software &amp; Full-Stack Engineer
          </h2>
        </Reveal>

        {/* Bio paragraph */}
        <Reveal delay={450} direction="up">
          <p className="mt-4 sm:mt-6 max-w-lg leading-6 sm:leading-7 text-muted text-sm sm:text-base">
            Computer Engineering candidate and Software Engineer building distributed real-time platforms, search engines, and low-level UNIX systems. I love coding, learning, building real things that work, and coffee.
          </p>
        </Reveal>

        {/* Action Buttons Row */}
        <Reveal delay={550} direction="up">
          <div className="mt-6 sm:mt-7 flex flex-wrap justify-center md:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto">
            <Link
              href="/projects"
              className="glow-btn inline-flex items-center justify-center gap-2 rounded-pill px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold shadow-md"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-pill border border-border bg-surface px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95 shadow-xs"
            >
              Hire Me
            </Link>
            <a
              href={PERSONAL_INFO.cvUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-pill border border-border bg-surface px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95 shadow-xs"
            >
              <ArrowDown className="size-3.5 sm:size-4" /> Download CV
            </a>
          </div>
        </Reveal>

        {/* Contact Chips Row */}
        <Reveal delay={650} direction="up">
          <div className="flex flex-wrap gap-2 mt-5 sm:mt-6 justify-center md:justify-start">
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
                className="group/chip inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-[13px] text-foreground transition-all duration-300 hover:-translate-y-1 hover:border-border hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent"
              >
                {item.icon}
                {item.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Right Column: Profile Picture Card */}
      <Reveal delay={300} direction="scale" className="order-1 md:order-2 flex justify-center">
        <div className="relative mx-auto aspect-square w-full max-w-[220px] sm:max-w-[260px] md:max-w-[340px] lg:max-w-[380px]">
          {/* Gradient Ring Behind */}
          <div className="absolute -inset-2 sm:-inset-3 rounded-[28px] sm:rounded-[36px] bg-gradient-to-br from-[var(--gradient-start)] to-[var(--gradient-end)] opacity-20 blur-xl animate-pulse" />
          
          <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-border bg-surface shadow-2xl w-full h-full">
            <Image
              src="/me.jpg"
              alt={PERSONAL_INFO.name}
              fill
              priority
              sizes="(max-width: 640px) 220px, (max-width: 768px) 260px, (max-width: 1024px) 340px, 380px"
              className="object-cover object-[center_15%] transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            
            {/* Floating badge on image */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
              <div className="rounded-xl bg-black/50 backdrop-blur-md px-3 py-2 sm:px-4 sm:py-2.5 border border-white/10">
                <p className="text-[11px] sm:text-xs text-white/90 font-medium truncate">
                  🎓 Computer Engineering · Suez Canal University
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
