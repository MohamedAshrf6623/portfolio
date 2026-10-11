'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FolderGit2, Mail, FileDown, Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { PERSONAL_INFO } from '@/data/profile';

export function MobileDock() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const isHome = pathname === '/';
  const isProjects = pathname.startsWith('/projects');
  const isContact = pathname.startsWith('/contact');

  return (
    <nav className="dock-outer md:hidden" aria-label="Mobile Navigation">
      <div className="dock-panel" role="toolbar" aria-label="Mobile Navigation Dock">
        <Link
          href="/"
          className={`dock-item dock-static--logo ${isHome ? 'is-active' : ''}`}
          aria-label="Home"
        >
          MA
        </Link>

        <Link
          href="/"
          className={`dock-item ${isHome ? 'is-active' : ''}`}
          aria-label="Home"
        >
          <Home className="size-4 sm:size-4.5" />
        </Link>

        <Link
          href="/projects"
          className={`dock-item ${isProjects ? 'is-active' : ''}`}
          aria-label="Projects"
        >
          <FolderGit2 className="size-4 sm:size-4.5" />
        </Link>

        <Link
          href="/contact"
          className={`dock-item ${isContact ? 'is-active' : ''}`}
          aria-label="Contact"
        >
          <Mail className="size-4 sm:size-4.5" />
        </Link>

        <a
          href={PERSONAL_INFO.cvUrl}
          target="_blank"
          rel="noreferrer"
          className="dock-item"
          aria-label="CV"
        >
          <FileDown className="size-4 sm:size-4.5" />
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          className="dock-item"
          aria-label="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="size-4 sm:size-4.5" /> : <Moon className="size-4 sm:size-4.5" />}
        </button>
      </div>
    </nav>
  );
}
