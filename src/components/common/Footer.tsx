'use client';

import React from 'react';
import { PERSONAL_INFO } from '@/data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border px-6 py-10 text-center text-[13px] text-muted">
      © {currentYear} {PERSONAL_INFO.shortName} · Crafted with lots of coffee
    </footer>
  );
}
