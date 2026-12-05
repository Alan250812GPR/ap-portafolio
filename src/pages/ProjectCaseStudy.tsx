import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Seo from '@/components/atoms/Seo';
import { getProjectBySlug } from '@/config/projects';
import { fadeUp, stagger } from '@/motion';

type Metric = { label: string; value: string };

const narrativeSections = ['problem', 'role', 'architecture', 'outcome'] as const;

const ProjectCaseStudy: React.FC = () => {
  const { slug = '' } = useParams();
  const { t, i18n } = useTranslation();
  const project = getProjectBySlug(slug);

  if (!project || !project.hasCaseStudy) {
    return <Navigate to="/projects" replace />;
  }

  const base = `projects.caseStudies.${project.id}`;
  const title = t(`projects.items.${project.id}.title`);
  const subtitle = t(`${base}.subtitle`);
  const stack = t(`${base}.stack`, { returnObjects: true }) as unknown as string[];
  const metrics = t(`${base}.metrics`, { returnObjects: true }) as unknown as Metric[];
  const components = t(`${base}.components`, { returnObjects: true }) as unknown as string[];

  return (
    <div className="container mx-auto min-w-0 max-w-3xl">
      <Seo
        title={`${title} · ${t('seo.caseStudy.titleSuffix')}`}
        description={subtitle}
        path={`/projects/${project.slug}`}
      />

      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-semibold text-accent-primary hover:text-accent-hover"
      >
        <ArrowLeft className="h-4 w-4" />
        {t('projects.back')}
      </Link>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mt-6"
        key={`${project.id}-${i18n.language}`}
      >
        <motion.div
          variants={fadeUp}
          className="flex h-40 items-center justify-center overflow-hidden rounded-lg bg-white/5 p-6 ring-1 ring-dark-border"
        >
          <img src={project.imageUrl} alt="" className="max-h-full max-w-full object-contain" />
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="mt-8 text-3xl font-bold tracking-tight text-dark-text-primary sm:text-4xl"
        >
          {title}
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-3 text-lg text-dark-text-secondary">
          {subtitle}
        </motion.p>

        {Array.isArray(metrics) && metrics.length > 0 && (
          <motion.ul variants={fadeUp} className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {metrics.map((metric) => (
              <li key={metric.label} className="rounded-lg bg-dark-card p-4 ring-1 ring-dark-border">
                <p className="text-2xl font-bold text-accent-primary">{metric.value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-dark-text-secondary">
                  {metric.label}
                </p>
              </li>
            ))}
          </motion.ul>
        )}

        <div className="mt-10 space-y-8">
          {narrativeSections.map((section) => (
            <motion.section key={section} variants={fadeUp}>
              <h2 className="text-xl font-semibold text-dark-text-primary">
                {t(`projects.sections.${section}`)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-dark-text-secondary">
                {t(`${base}.${section}`)}
              </p>
            </motion.section>
          ))}
        </div>

        {Array.isArray(components) && components.length > 0 && (
          <motion.section variants={fadeUp} className="mt-10">
            <h2 className="text-xl font-semibold text-dark-text-primary">
              {t('projects.sections.components')}
            </h2>
            <ul className="mt-4 space-y-2">
              {components.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-dark-text-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.section>
        )}

        {Array.isArray(stack) && stack.length > 0 && (
          <motion.section variants={fadeUp} className="mt-10">
            <h2 className="text-xl font-semibold text-dark-text-primary">
              {t('projects.sections.stack')}
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-dark-card px-3 py-1 text-xs font-medium text-dark-text-secondary ring-1 ring-dark-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.section>
        )}

        {project.url && (
          <motion.div variants={fadeUp} className="mt-10">
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {t('projects.external')}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default ProjectCaseStudy;
