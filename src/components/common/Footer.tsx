'use client';

import React from 'react';
import { PERSONAL_INFO } from '@/data/profile';
import { Reveal } from '@/components/common/Reveal';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Reveal direction="up" delay={0}>
      <footer className="mt-auto border-t border-border px-4 sm:px-6 pt-8 pb-24 md:pb-8 text-center text-xs sm:text-[13px] text-muted">
        <span className="gradient-text font-semibold">©</span> {currentYear} {PERSONAL_INFO.shortName} · Crafted with lots of coffee ☕
      </footer>
    </Reveal>
  );
}
