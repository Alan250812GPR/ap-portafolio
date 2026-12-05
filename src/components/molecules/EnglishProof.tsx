import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Languages } from 'lucide-react';
import { LOOM_URL } from '@/config/site';
import { fadeUp, viewport } from '@/motion';

const EnglishProof: React.FC = () => {
  const { t } = useTranslation();
  const hasVideo = Boolean(LOOM_URL);

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      aria-labelledby="english-proof-heading"
      className="rounded-lg bg-dark-card p-6 ring-1 ring-dark-border sm:p-8"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-primary/10 text-accent-primary">
          <Languages className="h-5 w-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <h2 id="english-proof-heading" className="text-xl font-bold tracking-tight text-dark-text-primary">
            {t('home.english_proof.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-dark-text-secondary sm:text-base">
            {t('home.english_proof.text')}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-accent-primary hover:text-accent-hover"
            >
              {t('home.english_proof.cta_cases')}
              <ArrowRight className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Link>
            {hasVideo ? (
              <a
                href={LOOM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-dark-text-primary underline-offset-4 hover:underline"
              >
                {t('home.english_proof.cta_video')}
              </a>
            ) : (
              <span className="text-sm text-dark-text-secondary">{t('home.english_proof.video_pending')}</span>
            )}
          </div>
        </div>
      </div>

      {hasVideo && (
        <div className="mt-6 overflow-hidden rounded-lg ring-1 ring-dark-border">
          <div className="relative aspect-video w-full bg-dark-bg">
            <iframe
              src={LOOM_URL.includes('embed') ? LOOM_URL : LOOM_URL.replace('/share/', '/embed/')}
              title={t('home.english_proof.cta_video')}
              className="absolute inset-0 h-full w-full"
              allow="fullscreen; accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      )}
    </motion.section>
  );
};

export default EnglishProof;
