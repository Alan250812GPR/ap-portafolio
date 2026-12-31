import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import Seo from '@/components/atoms/Seo';
import { fadeUp, stagger, viewport } from '@/motion';

type Tech = { name: string; icon: string };

const primaryStack: Tech[] = [
  { name: '.NET', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg' },
  { name: 'C#', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
  { name: 'Azure', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'SQL Server', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'Azure DevOps', icon: 'https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png' },
  { name: 'GitHub Actions', icon: 'https://cdn.simpleicons.org/githubactions/2088FF' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
];

const aiStack: Tech[] = [
  { name: 'OpenCode', icon: 'https://cdn.simpleicons.org/opencode/FFFFFF' },
  { name: 'Cursor', icon: 'https://cdn.simpleicons.org/cursor/FFFFFF' },
  { name: 'Claude', icon: 'https://cdn.simpleicons.org/claude/D97757' },
  { name: 'Gemini', icon: 'https://cdn.simpleicons.org/googlegemini/8E75B2' },
  { name: 'n8n', icon: 'https://cdn.simpleicons.org/n8n/EA4335' },
  { name: 'MCP', icon: 'https://cdn.simpleicons.org/modelcontextprotocol/FFFFFF' },
  { name: 'Semantic Kernel', icon: 'https://uhf.microsoft.com/images/microsoft/RE1Mu3b.png' },
  { name: 'Hugging Face', icon: 'https://cdn.simpleicons.org/huggingface/FFD21E' },
];

const secondaryGroups: { id: string; items: Tech[] }[] = [
  {
    id: 'backend',
    items: [
      { name: 'NestJS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg' },
      { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
      { name: 'Kotlin', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
      { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
      { name: 'Symfony', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/symfony/symfony-original.svg' },
    ],
  },
  {
    id: 'frontend',
    items: [
      { name: 'React Native', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'Angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
      { name: 'Analog', icon: 'https://analogjs.org/img/logos/analog-logo.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'TailwindCSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
    ],
  },
  {
    id: 'desktop',
    items: [
      { name: '.NET MAUI', icon: 'https://ui-avatars.com/api/?name=MAUI&background=512BD4&color=fff&font-size=0.35' },
      { name: 'Avalonia UI', icon: 'https://ui-avatars.com/api/?name=Avalonia&background=8F00FF&color=fff&font-size=0.3' },
    ],
  },
  {
    id: 'ecommerce',
    items: [
      { name: 'Magento', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/magento/magento-original.svg' },
      { name: 'Shopify', icon: 'https://cdn.simpleicons.org/shopify/95BF47' },
    ],
  },
  {
    id: 'data',
    items: [
      { name: 'MariaDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mariadb/mariadb-original.svg' },
      { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    ],
  },
  {
    id: 'infra',
    items: [
      { name: 'RabbitMQ', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg' },
      { name: 'Ocelot', icon: 'https://raw.githubusercontent.com/ThreeMammals/Ocelot/refs/heads/assets/images/ocelot_logo.png' },
      { name: 'Terraform', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg' },
    ],
  },
  {
    id: 'devops',
    items: [
      { name: 'Datadog', icon: 'https://cdn.simpleicons.org/datadog/632CA6' },
      { name: 'PostHog', icon: 'https://cdn.simpleicons.org/posthog/F54E00' },
      { name: 'TeamCity JetBrains', icon: 'https://cdn.simpleicons.org/teamcity/000000' },
    ],
  },
];

const TechIcon: React.FC<{ src: string }> = ({ src }) => {
  const [ready, setReady] = React.useState(false);

  return (
    <span className="relative h-12 w-12">
      {!ready && <span aria-hidden className="skeleton absolute inset-0 rounded-md" />}
      <img
        src={src}
        alt=""
        loading="lazy"
        width={48}
        height={48}
        onLoad={() => setReady(true)}
        onError={() => setReady(true)}
        className={`h-12 w-12 rounded-md object-contain ${ready ? 'opacity-100' : 'opacity-0'}`}
      />
    </span>
  );
};

const TechGrid: React.FC<{ items: Tech[] }> = ({ items }) => (
  <motion.div
    variants={stagger}
    className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
  >
    {items.map((tech) => (
      <motion.div
        key={tech.name}
        variants={fadeUp}
        whileHover={{ y: -4 }}
        className="flex flex-col items-center justify-center gap-3 rounded-lg border border-transparent bg-dark-card p-6 transition-colors hover:border-dark-border"
      >
        <TechIcon src={tech.icon} />
        <span className="break-words text-center text-sm font-medium text-dark-text-primary">{tech.name}</span>
      </motion.div>
    ))}
  </motion.div>
);

const Experience: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto min-w-0">
      <Seo title={t('seo.experience.title')} description={t('seo.experience.description')} path="/experience" />
      <h1 className="text-3xl font-bold tracking-tight text-dark-text-primary sm:text-4xl">
        {t('experience.title')}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-dark-text-secondary">{t('experience.description')}</p>

      <motion.section
        className="mt-12"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        <motion.h2 variants={fadeUp} className="text-xl font-semibold text-dark-text-primary">
          {t('experience.primary_title')}
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-2 max-w-3xl text-sm text-dark-text-secondary">
          {t('experience.primary_description')}
        </motion.p>
        <TechGrid items={primaryStack} />
      </motion.section>

      <motion.section
        className="mt-12"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
      >
        <motion.h2 variants={fadeUp} className="text-xl font-semibold text-dark-text-primary">
          {t('experience.ai_title')}
        </motion.h2>
        <motion.p variants={fadeUp} className="mt-2 max-w-3xl text-sm text-dark-text-secondary">
          {t('experience.ai_description')}
        </motion.p>
        <TechGrid items={aiStack} />
      </motion.section>

      <details className="group mt-12 rounded-lg ring-1 ring-dark-border open:bg-dark-card/40">
        <summary className="cursor-pointer list-none px-4 py-4 marker:content-none sm:px-6">
          <span className="flex items-center justify-between gap-4">
            <span>
              <span className="block text-xl font-semibold text-dark-text-primary">
                {t('experience.secondary_title')}
              </span>
              <span className="mt-1 block text-sm text-dark-text-secondary">
                {t('experience.secondary_description')}
              </span>
            </span>
            <span
              aria-hidden
              className="text-accent-primary transition-transform duration-150 group-open:rotate-45"
            >
              +
            </span>
          </span>
        </summary>
        <div className="space-y-10 px-4 pb-6 sm:px-6">
          {secondaryGroups.map((group) => (
            <motion.section
              key={group.id}
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <motion.h3 variants={fadeUp} className="text-lg font-semibold text-dark-text-primary">
                {t(`experience.groups.${group.id}`)}
              </motion.h3>
              <TechGrid items={group.items} />
            </motion.section>
          ))}
        </div>
      </details>
    </div>
  );
};

export default Experience;
