import React from 'react';
import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL } from '@/config/site';

const socialLinks = [
  {
    href: LINKEDIN_URL,
    icon: Linkedin,
    label: 'socials.linkedin',
  },
  {
    href: GITHUB_URL,
    icon: Github,
    label: 'socials.github',
  },
  {
    href: `mailto:${CONTACT_EMAIL}`,
    icon: Mail,
    label: 'socials.email',
  },
  {
    href: WHATSAPP_URL,
    icon: MessageCircle,
    label: 'socials.whatsapp',
  },
] as const;

const SocialLinks: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-4">
      {socialLinks.map(({ href, icon: Icon, label }) => (
        <a
          key={href}
          href={href}
          target={href.startsWith('mailto:') ? undefined : '_blank'}
          rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          aria-label={t(label)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-dark-text-secondary transition-[color,background-color,transform] duration-150 ease-out hover:bg-dark-card hover:text-accent-primary motion-safe:active:scale-[0.98]"
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
