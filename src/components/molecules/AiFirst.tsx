import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Bot, Brain, Plug, Workflow } from 'lucide-react';
import { fadeUp, stagger, viewport } from '@/motion';

const icons = [Bot, Workflow, Brain, Plug] as const;

type AiFirstItem = {
  title: string;
  text: string;
};

const AiFirst: React.FC = () => {
  const { t } = useTranslation();
  const items = t('home.ai_first.items', { returnObjects: true }) as unknown as AiFirstItem[];

  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <section aria-labelledby="ai-first-heading">
      <h2 id="ai-first-heading" className="text-2xl font-bold tracking-tight text-dark-text-primary">
        {t('home.ai_first.title')}
      </h2>
      <p className="mt-3 max-w-2xl text-dark-text-secondary">{t('home.ai_first.description')}</p>
      <motion.ul
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-8 grid gap-4 sm:grid-cols-2"
      >
        {items.map((item, index) => {
          const Icon = icons[index % icons.length];
          return (
            <motion.li
              key={item.title}
              variants={fadeUp}
              className="flex items-start gap-3 rounded-lg bg-dark-card p-5 ring-1 ring-dark-border"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-primary/10 text-accent-primary">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-dark-text-primary">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-dark-text-secondary">{item.text}</p>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </section>
  );
};

export default AiFirst;
