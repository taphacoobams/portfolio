import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProjectGallery } from '@/components/project/ProjectGallery';
import { alternates } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return { title: t('projectsTitle'), description: t('projectsDescription'), alternates: alternates(locale, '/projects') };
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('projects');
  return (
    <section className="container-x pt-36 pb-32">
      <div className="mb-14 grid gap-6 md:grid-cols-12 md:items-end">
        <h1 className="text-[length:var(--step-5)] leading-[0.9] md:col-span-7">{t('title')}</h1>
        <p className="text-dim md:col-span-5">{t('intro')}</p>
      </div>
      <ProjectGallery />
    </section>
  );
}
