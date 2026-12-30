import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CaseStudy from '@/components/CaseStudy'
import GalleryCaseStudy from '@/components/GalleryCaseStudy'
import CollegeErpStory from '@/components/college/CollegeErpStory'
import SshClientStory from '@/components/ssh/SshClientStory'
import AlzyonStory from '@/components/alzyon/AlzyonStory'
import PulsefitStory from '@/components/pulsefit/PulsefitStory'
import ZyncStory from '@/components/zync/ZyncStory'
import { CASE_STUDIES } from '@/data/caseStudies'
import { GALLERIES } from '@/data/galleries'
import { PROJECTS, projectBySlug } from '@/data/projects'
import { slidesFor } from '@/lib/slides'

// One static page per project, built at deploy time.
export const dynamicParams = false

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const project = projectBySlug(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    openGraph: { title: project.title, description: project.description, images: [{ url: project.card }] },
  }
}

export default async function Page({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params
  const project = projectBySlug(slug)
  if (!project) notFound()
  // College ERP has the long-form case study; its gallery config still supplies the colours.
  if (slug === 'college-erp') return <CollegeErpStory project={project} brand={GALLERIES['college-erp'].brand} />
  if (slug === 'alzyon') return <AlzyonStory project={project} brand={GALLERIES['alzyon'].brand} />
  if (slug === 'ssh-client') return <SshClientStory project={project} brand={GALLERIES['ssh-client'].brand} />
  // Pulsefit has the same long-form layout.
  if (slug === 'gym-crm') return <PulsefitStory project={project} brand={GALLERIES['gym-crm'].brand} />
  if (slug === 'zync') return <ZyncStory project={project} brand={GALLERIES.zync.brand} />
  // Projects with a mockup gallery use the visual-first layout; the rest keep the slide carousel.
  const gallery = GALLERIES[slug]
  const study = gallery && CASE_STUDIES.find((s) => s.key === gallery.studyKey)
  if (gallery && study) return <GalleryCaseStudy project={project} study={study} brand={gallery.brand} note={gallery.note} images={gallery.images} sections={gallery.sections} />
  return <CaseStudy project={project} slides={slidesFor(slug)} />
}
