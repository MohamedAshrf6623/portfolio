import React from 'react';
import { Hero } from '@/components/home/Hero';
import { SkillsSection } from '@/components/home/SkillsSection';
import { ExperienceSection } from '@/components/home/ExperienceSection';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { ContactSection } from '@/components/home/ContactSection';

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-24 px-6 md:pt-28">
      <Hero />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
