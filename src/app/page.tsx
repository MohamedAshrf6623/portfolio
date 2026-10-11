import React from 'react';
import { Hero } from '@/components/home/Hero';
import { AboutSection } from '@/components/home/AboutSection';
import { TechnicalFocus } from '@/components/home/TechnicalFocus';
import { ProjectsSection } from '@/components/home/ProjectsSection';
import { SkillsSection } from '@/components/home/SkillsSection';
import { ExperienceSection } from '@/components/home/ExperienceSection';
import { EducationSection } from '@/components/home/EducationSection';
import { ContactSection } from '@/components/home/ContactSection';

export default function Home() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <Hero />
      <AboutSection />
      <TechnicalFocus />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
