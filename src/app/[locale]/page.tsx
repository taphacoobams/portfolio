import { getTranslations, setRequestLocale } from 'next-intl/server';
import { About } from '@/components/home/About';
import { Beyond } from '@/components/home/Beyond';
import { Contact } from '@/components/home/Contact';
import { Education } from '@/components/home/Education';
import { GitHubSection } from '@/components/home/GitHubSection';
import { Hero } from '@/components/home/Hero';
import { Intro, introBootScript } from '@/components/home/Intro';
import { GameSection } from '@/components/home/GameSection';
import { Passions } from '@/components/home/Passions';
import { Timeline } from '@/components/home/Timeline';
import { ProjectGallery } from '@/components/project/ProjectGallery';
import { Link } from '@/i18n/navigation';

export const revalidate = 21600;

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('projects');

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
      <Intro />
      <Hero />
      <About />

      <section id="projects" aria-labelledby="projects-title" className="section border-t border-line">
        <div className="container-x">
          <div className="mb-12 grid gap-6 md:grid-cols-12 md:items-end">
            <h2 id="projects-title" className="text-[length:var(--step-4)] md:col-span-7">
              {t('title')}
            </h2>
            <p className="text-dim md:col-span-5">{t('intro')}</p>
          </div>
          <ProjectGallery limit={12} />
          <div className="mt-16">
            <Link href="/projects" className="btn btn-ghost">
              {t('seeAll')}
            </Link>
          </div>
        </div>
      </section>

      <section id="journey" aria-labelledby="journey-title" className="section border-t border-line">
        <div className="container-x">
          <Timeline />
          <Education />
        </div>
      </section>

      <Beyond />

      <Passions />

      <GitHubSection />

      <section id="games" aria-labelledby="games-title" className="section border-t border-line">
        <div className="container-x">
          <GameSection />
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-title" className="section border-t border-line">
        <div className="container-x">
          <Contact />
        </div>
      </section>
    </>
  );
}
