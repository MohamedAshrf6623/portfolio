import React from 'react';
import { Hero } from '@/components/home/Hero';
import { SkillsSection } from '@/components/home/SkillsSection';
import { ExperienceSection } from '@/components/home/ExperienceSection';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { ContactSection } from '@/components/home/ContactSection';

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl w-full flex-col gap-14 sm:gap-20 md:gap-24 px-4 sm:px-6 pt-4 sm:pt-10 md:pt-28 pb-24 md:pb-12 overflow-x-hidden">
      <Hero />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
