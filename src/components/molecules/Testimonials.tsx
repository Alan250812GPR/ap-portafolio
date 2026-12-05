import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { fadeUp, stagger, viewport } from '@/motion';

type TestimonialItem = {
  quote: string;
  attribution: string;
};

const Testimonials: React.FC = () => {
  const { t } = useTranslation();
  const items = t('testimonials.items', { returnObjects: true }) as unknown as TestimonialItem[];

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading" className="text-2xl font-bold tracking-tight text-dark-text-primary">
        {t('testimonials.title')}
      </h2>
      <p className="mt-3 max-w-2xl text-dark-text-secondary">{t('testimonials.description')}</p>
      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-8 grid gap-4 sm:grid-cols-3"
      >
        {items.map((item) => (
          <motion.li
            key={item.attribution}
            variants={fadeUp}
            className="flex flex-col rounded-lg bg-dark-card p-5 ring-1 ring-dark-border"
          >
            <blockquote className="flex-1 text-sm leading-relaxed text-dark-text-secondary">
              “{item.quote}”
            </blockquote>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent-primary">
              {item.attribution}
            </p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
};

export default Testimonials;
