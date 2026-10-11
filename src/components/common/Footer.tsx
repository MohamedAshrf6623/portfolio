import React from 'react';
import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/Icons';
import { PERSONAL_INFO } from '@/data/profile';

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-zinc-800/80 bg-[#07090d] py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Info */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-200 tracking-tight">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-zinc-600">·</span>
            <span className="text-xs font-mono text-zinc-400">Software Engineer</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono">
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </div>

        {/* Center: Quick navigation links */}
        <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
          <Link href="/#about" className="hover:text-zinc-200 transition-colors">
            About
          </Link>
          <Link href="/#projects" className="hover:text-zinc-200 transition-colors">
            Projects
          </Link>
          <Link href="/#skills" className="hover:text-zinc-200 transition-colors">
            Skills
          </Link>
          <Link href="/#education" className="hover:text-zinc-200 transition-colors">
            Education
          </Link>
          <Link href="/#contact" className="hover:text-zinc-200 transition-colors">
            Contact
          </Link>
        </div>

        {/* Right: Social & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
          <p className="text-[11px] text-zinc-500 font-mono">
            © {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
