import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { PROJECTS } from '@/data/projects';
import { PERSONAL_INFO } from '@/data/profile';
import { ScreenshotMockup } from '@/components/projects/ScreenshotMockup';
import { SearchEngineVisualizer } from '@/components/projects/SearchEngineVisualizer';
import { WebSocketInspector } from '@/components/projects/WebSocketInspector';
import { InteractiveShell } from '@/components/projects/InteractiveShell';
import {
  ArrowLeft,
  ExternalLink,
  Calendar,
  CheckCircle2,
  Server,
  Terminal,
} from 'lucide-react';
import { GithubIcon } from '@/components/common/Icons';
import { ProjectDetailContent } from '@/components/projects/ProjectDetailContent';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: `Project Not Found | ${PERSONAL_INFO.shortName}`,
    };
  }

  return {
    title: `${project.title} — ${PERSONAL_INFO.shortName}`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — ${project.subtitle || 'Software Project'}`,
      description: project.shortDescription,
      type: 'article',
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent project={project} />;
}
