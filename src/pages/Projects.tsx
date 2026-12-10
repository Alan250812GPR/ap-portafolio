import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { usePostHog } from '@posthog/react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import Seo from '@/components/atoms/Seo';
import { fadeUp, stagger, viewport } from '@/motion';
import { projectsMeta } from '@/config/projects';

const ProjectImage: React.FC<{ src: string; title: string }> = ({ src, title }) => {
  const [imageError, setImageError] = useState(false);
  const [imageReady, setImageReady] = useState(false);

  if (imageError) {
    return (
      <div className="flex h-32 w-32 items-center justify-center rounded-full border-2 border-dark-border bg-dark-bg">
        <span className="select-none text-5xl font-extrabold text-dark-text-secondary">
          {title.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    <>
      {!imageReady && <div aria-hidden className="skeleton absolute inset-6 rounded-md" />}
      <img
        src={src}
        alt=""
        loading="lazy"
        onLoad={() => setImageReady(true)}
        className={`max-h-full max-w-full object-contain motion-safe:transition motion-safe:duration-300 motion-safe:group-hover:scale-105 ${imageReady ? 'opacity-100' : 'opacity-0'}`}
        onError={() => setImageError(true)}
      />
    </>
  );
};

const Projects: React.FC = () => {
  const { t } = useTranslation();
  const posthog = usePostHog();
  const sorted = [...projectsMeta].sort((a, b) => a.order - b.order);

  const trackProject = (projectId: string, hasCaseStudy: boolean) => {
    posthog?.capture('project_opened', {
      project_id: projectId,
      has_case_study: hasCaseStudy,
    });
  };

  return (
    <div className="container mx-auto min-w-0">
      <Seo title={t('seo.projects.title')} description={t('seo.projects.description')} path="/projects" />
      <h1 className="text-3xl font-bold tracking-tight text-dark-text-primary sm:text-4xl">
        {t('projects.title')}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-dark-text-secondary">{t('projects.description')}</p>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {sorted.map(({ id, slug, imageUrl, hasCaseStudy, url }) => {
          const title = t(`projects.items.${id}.title`);
          const CardInner = (
            <>
              <div className="relative flex h-40 items-center justify-center overflow-hidden bg-white/5 p-4">
                <ProjectImage src={imageUrl} title={title} />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="break-words text-lg font-bold text-dark-text-primary">{title}</h3>
                <p className="mt-2 flex-1 text-sm text-dark-text-secondary">
                  {t(`projects.items.${id}.desc`)}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 self-start text-sm font-semibold text-accent-primary transition-colors group-hover:text-accent-hover">
                  {hasCaseStudy ? t('projects.button') : t('projects.external')}
                  <ArrowUpRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1" />
                </span>
              </div>
            </>
          );

          const className =
            'group relative flex flex-col overflow-hidden rounded-lg bg-dark-card shadow-lg';

          if (hasCaseStudy) {
            return (
              <motion.div
                key={id}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              >
                <Link
                  to={`/projects/${slug}`}
                  className={className}
                  onClick={() => trackProject(id, true)}
                >
                  {CardInner}
                </Link>
              </motion.div>
            );
          }

          return (
            <motion.a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className={className}
              onClick={() => trackProject(id, false)}
            >
              {CardInner}
            </motion.a>
          );
        })}
      </motion.div>
      <p className="mt-10 text-center text-sm text-dark-text-secondary">{t('projects.built_with')}</p>
    </div>
  );
};

export default Projects;
