export type ProjectMeta = {
  id: string;
  slug: string;
  imageUrl: string;
  url: string;
  hasCaseStudy: boolean;
  /** Lower = higher priority in the grid */
  order: number;
};

export const projectsMeta: ProjectMeta[] = [
  {
    id: 'asturiano',
    slug: 'asturiano',
    imageUrl:
      'https://cdn.shopify.com/s/files/1/0719/1183/3756/files/LOGO_ASTURIANO_2023-2_1.png?v=1770309561',
    url: 'https://tiendaselasturiano.com/',
    hasCaseStudy: true,
    order: 1,
  },
  {
    id: 'voguex',
    slug: 'voguex',
    imageUrl: 'https://voguex.com/VoguexColor.svg',
    url: 'https://voguex.com/',
    hasCaseStudy: true,
    order: 2,
  },
  {
    id: 'macclipboard',
    slug: 'macclipboard',
    imageUrl: '/githubB.png',
    url: 'https://github.com/Alan250812GPR/MacClipboardMonitorByAP',
    hasCaseStudy: true,
    order: 3,
  },
  {
    id: 'mazamitla',
    slug: 'mazamitla',
    imageUrl: 'https://mazamitlasierratours.com/public/IMG/MzLogos/CompleteLogo-Green.png',
    url: 'https://mazamitlasierratours.com',
    hasCaseStudy: true,
    order: 4,
  },
  {
    id: 'helpdesk',
    slug: 'helpdesk',
    imageUrl: '/githubB.png',
    url: 'https://github.com/Alan250812GPR/HelpDesk',
    hasCaseStudy: true,
    order: 5,
  },
  {
    id: 'simplestock',
    slug: 'simplestock',
    imageUrl: '/githubB.png',
    url: 'https://github.com/Alan250812GPR/SimpleStock',
    hasCaseStudy: true,
    order: 6,
  },
  {
    id: 'pinochueco',
    slug: 'pinochueco',
    imageUrl: 'https://pinochueco.com/assets/img/logo.png',
    url: 'https://pinochueco.com/',
    hasCaseStudy: false,
    order: 7,
  },
];

export function getProjectBySlug(slug: string): ProjectMeta | undefined {
  return projectsMeta.find((p) => p.slug === slug);
}

export function getProjectById(id: string): ProjectMeta | undefined {
  return projectsMeta.find((p) => p.id === id);
}
