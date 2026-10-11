'use client';

import React from 'react';
import { PERSONAL_INFO } from '@/data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border px-4 sm:px-6 pt-8 pb-24 md:pb-8 text-center text-xs sm:text-[13px] text-muted">
      © {currentYear} {PERSONAL_INFO.shortName} · Crafted with lots of coffee
    </footer>
  );
}
