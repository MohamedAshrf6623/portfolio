'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { PERSONAL_INFO } from '@/data/profile';

export function PillNav() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const isHome = pathname === '/';
  const isProjects = pathname.startsWith('/projects');
  const isContact = pathname.startsWith('/contact');

  return (
    <div className="pill-nav-container hidden md:flex">
      <nav className="pill-nav" aria-label="Primary navigation">
        <Link href="/" className="pill-logo" aria-label="Home">
          <span>MA</span>
        </Link>

        <div className="pill-nav-items">
          <ul className="flex items-center gap-1 m-0 p-0 list-none h-full" role="menubar">
            <li role="none">
              <Link
                href="/"
                role="menuitem"
                className={`pill-item ${isHome ? 'is-active' : ''}`}
                aria-label="Home"
              >
                Home
              </Link>
            </li>
            <li role="none">
              <Link
                href="/projects"
                role="menuitem"
                className={`pill-item ${isProjects ? 'is-active' : ''}`}
                aria-label="Projects"
              >
                Projects
              </Link>
            </li>
            <li role="none">
              <Link
                href="/contact"
                role="menuitem"
                className={`pill-item ${isContact ? 'is-active' : ''}`}
                aria-label="Contact"
              >
                Contact
              </Link>
            </li>
            <li role="none">
              <a
                href={PERSONAL_INFO.cvUrl}
                target="_blank"
                rel="noreferrer"
                role="menuitem"
                className="pill-item"
                aria-label="CV Download"
              >
                CV ↓
              </a>
            </li>
          </ul>
        </div>

        <div className="pill-nav-slot">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="focus-visible:ring-2 focus-visible:ring-accent outline-none"
          >
            {theme === 'dark' ? (
              <Sun className="size-4 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="size-4 transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}
