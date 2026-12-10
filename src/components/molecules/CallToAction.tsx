import React from 'react';
import { useTranslation } from 'react-i18next';
import { usePostHog } from '@posthog/react';
import { motion } from 'motion/react';
import { Calendar, Linkedin, Mail } from 'lucide-react';
import { CALENDAR_LINK, CONTACT_EMAIL, LINKEDIN_URL } from '@/config/site';
import { fadeUp, viewport } from '@/motion';

const CallToAction: React.FC = () => {
  const { t } = useTranslation();
  const posthog = usePostHog();

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className="mt-8 rounded-lg border-t-4 border-accent-primary bg-dark-card p-8 shadow-lg"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold tracking-tight text-dark-text-primary sm:text-3xl">
          {t('cta.title')}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-dark-text-secondary">{t('cta.subtitle')}</p>
      </div>

      <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
        <div className="flex flex-col rounded-lg bg-dark-bg/50 p-5 ring-1 ring-dark-border">
          <h3 className="text-lg font-semibold text-dark-text-primary">{t('cta.hire_title')}</h3>
          <p className="mt-2 flex-1 text-sm text-dark-text-secondary">{t('cta.hire_subtitle')}</p>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-5 w-full"
            onClick={() => posthog?.capture('cta_hire_clicked')}
          >
            <Linkedin className="h-5 w-5" />
            {t('cta.hire_button')}
          </a>
        </div>
        <div className="flex flex-col rounded-lg bg-dark-bg/50 p-5 ring-1 ring-dark-border">
          <h3 className="text-lg font-semibold text-dark-text-primary">{t('cta.build_title')}</h3>
          <p className="mt-2 flex-1 text-sm text-dark-text-secondary">{t('cta.build_subtitle')}</p>
          <a
            href={CALENDAR_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary mt-5 w-full"
            onClick={() => posthog?.capture('cta_build_clicked')}
          >
            <Calendar className="h-5 w-5" />
            {t('cta.build_button')}
          </a>
        </div>
      </div>

      <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-dark-text-secondary">
        {t('cta.trust')}
      </p>

      <p className="mt-4 text-center text-sm">
        <span className="text-dark-text-secondary">{t('cta.email_label')}: </span>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="inline-flex items-center gap-1.5 font-semibold text-accent-primary hover:text-accent-hover"
          onClick={() => posthog?.capture('cta_email_clicked')}
        >
          <Mail className="h-4 w-4" aria-hidden />
          {CONTACT_EMAIL}
        </a>
      </p>
    </motion.section>
  );
};

export default CallToAction;
