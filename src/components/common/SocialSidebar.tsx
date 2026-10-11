'use client';

import React, { useState } from 'react';
import { Mail, Phone, X } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsAppIcon, TelegramIcon } from '@/components/common/Icons';
import { PERSONAL_INFO } from '@/data/profile';

export function SocialSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const socialLinks = [
    {
      name: 'GitHub',
      url: PERSONAL_INFO.github,
      icon: <GithubIcon className="size-4" />,
    },
    {
      name: 'LinkedIn',
      url: PERSONAL_INFO.linkedin,
      icon: <LinkedinIcon className="size-4" />,
    },
    {
      name: 'WhatsApp',
      url: `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}`,
      icon: <WhatsAppIcon className="size-4" />,
    },
    {
      name: 'Email',
      url: `mailto:${PERSONAL_INFO.email}`,
      icon: <Mail className="size-4" />,
    },
    {
      name: 'Telegram',
      url: PERSONAL_INFO.telegram,
      icon: <TelegramIcon className="size-4" />,
    },
  ];

  return (
    <>
      {/* Desktop Fixed Left Social Sidebar - Only on >= xl (1280px) to prevent overlapping laptop content */}
      <aside
        className="fixed start-4 2xl:start-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center"
        aria-label="Social links"
      >
        <span className="mb-3 h-14 w-px bg-border" aria-hidden="true" />
        <ul className="flex flex-col items-center gap-3 list-none p-0 m-0">
          {socialLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                aria-label={link.name}
                className="group relative flex size-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {link.icon}
                <span className="pointer-events-none absolute start-full ms-3 whitespace-nowrap rounded-pill border border-border bg-surface px-3 py-1 text-[11px] font-medium text-foreground opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                  {link.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <span className="mt-3 h-14 w-px bg-border" aria-hidden="true" />
      </aside>

      {/* Mobile & Small Laptop Floating Social Button */}
      <div className="fixed end-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] md:bottom-6 z-40 xl:hidden">
        <div className="relative">
          {mobileOpen && (
            <div className="absolute bottom-14 end-0 flex flex-col gap-2 p-2 rounded-2xl border border-border bg-surface shadow-2xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-2">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-border/40">
                    {link.icon}
                  </span>
                  <span>{link.name}</span>
                </a>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle contact links"
            className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-gradient-to-tr from-[var(--gradient-start)] to-[var(--gradient-end)] text-white shadow-lg shadow-[rgba(102,126,234,0.35)] transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {mobileOpen ? <X className="size-5" /> : <Phone className="size-5" />}
          </button>
        </div>
      </div>
    </>
  );
}
