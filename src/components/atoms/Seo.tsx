import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, SITE_NAME, SITE_URL } from '@/config/site';

type SeoProps = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: string;
};

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, attrs?: Record<string, string>) {
  const selector = attrs
    ? `link[rel="${rel}"]${Object.entries(attrs)
        .map(([k, v]) => `[${k}="${v}"]`)
        .join('')}`
    : `link[rel="${rel}"]`;
  let el = document.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.id = id;
    el.type = 'application/ld+json';
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

const Seo: React.FC<SeoProps> = ({
  title,
  description,
  path,
  image = '/AlanParraProfile.jpg',
  type = 'website',
}) => {
  const { i18n } = useTranslation();

  useEffect(() => {
    const fullTitle = `${title} | Alan Parra`;
    const url = `${SITE_URL}${path}`;
    const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
    const lang = i18n.language?.startsWith('en') ? 'en' : 'es';

    document.title = fullTitle;
    document.documentElement.lang = lang;
    upsertMeta('name', 'description', description);
    upsertLink('canonical', url);

    upsertLink('alternate', url, { hreflang: 'en' });
    upsertLink('alternate', url, { hreflang: 'es' });
    upsertLink('alternate', url, { hreflang: 'x-default' });

    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:image:alt', title);
    upsertMeta('property', 'og:locale', lang === 'en' ? 'en_GB' : 'es_MX');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:url', url);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImage);

    upsertJsonLd('ld-person', {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Alan Parra',
      alternateName: 'Alan Gilberto Parra Robledo',
      url: SITE_URL,
      image: `${SITE_URL}/AlanParraProfile.jpg`,
      email: CONTACT_EMAIL,
      jobTitle: 'Software Architect & Full-Stack Developer',
      description,
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'MX',
      },
      knowsAbout: [
        'Software Architecture',
        'Clean Architecture',
        'Microservices',
        'RESTful APIs',
        '.NET',
        'C#',
        'Azure',
        'React',
        'TypeScript',
        'DevSecOps',
      ],
      knowsLanguage: ['en', 'es'],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'TOGAF Enterprise Architecture Certification',
          credentialCategory: 'certification',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Azure Solutions Architect Expert',
          credentialCategory: 'certification',
        },
      ],
      sameAs: [LINKEDIN_URL, GITHUB_URL],
    });

    upsertJsonLd('ld-website', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#person` },
      inLanguage: ['en', 'es'],
    });
  }, [title, description, path, image, type, i18n.language]);

  return null;
};

export default Seo;
